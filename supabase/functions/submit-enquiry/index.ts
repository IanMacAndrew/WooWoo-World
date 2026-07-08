import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import React from "https://esm.sh/react@18.3.1";
import { renderToStaticMarkup } from "https://esm.sh/react-dom@18.3.1/server";
import { z } from "https://esm.sh/zod@3.23.8";
import { PriorityEnquiryNotification } from "../_shared/email-templates/priority-enquiry-notification.tsx";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const PRIORITY_BUDGET_THRESHOLD = 50000;
const PRIORITY_EMAIL = "sales@woowoo.world";
const SENDER_DOMAIN = "notify.woowoo.world";
const SITE_NAME = "WooWoo World";
const VALID_CATEGORIES = ["consulting", "training", "legal-services", "funding"] as const;

// Mirrors the client-side zod rules so tampered requests are rejected server-side.
const EnquirySchema = z.object({
  category: z.enum(VALID_CATEGORIES),
  name: z.string().trim().min(1, "Name is required.").max(100, "Name must be 100 characters or fewer."),
  email: z
    .string()
    .trim()
    .min(1, "Email is required.")
    .email("Please provide a valid email address.")
    .max(255, "Email must be 255 characters or fewer."),
  phone: z.string().trim().max(30).optional().nullable(),
  message: z
    .string()
    .trim()
    .min(20, "Message must be at least 20 characters.")
    .max(2000, "Message must be 2000 characters or fewer."),
  contactMethod: z.enum(["email", "phone"]).optional().default("email"),
  honeypot: z.string().optional().default(""),
  budgetRange: z.string().trim().max(50).optional().nullable(),
  companyName: z.string().trim().max(200).optional().nullable(),
  isMultinational: z.boolean().optional().default(false),
  captchaToken: z.string().optional().nullable(),
});

async function verifyTurnstile(token: string, remoteip: string | undefined): Promise<boolean> {
  const secret = Deno.env.get("TURNSTILE_SECRET_KEY");
  if (!secret) {
    console.error("TURNSTILE_SECRET_KEY is not configured");
    return false;
  }
  try {
    const body = new URLSearchParams({ secret, response: token });
    if (remoteip && remoteip !== "unknown") body.append("remoteip", remoteip);
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body,
    });
    const data = await res.json();
    if (!data.success) {
      console.warn("Turnstile verification failed:", data["error-codes"]);
    }
    return data.success === true;
  } catch (err) {
    console.error("Turnstile verification error:", err);
    return false;
  }
}

// --- Rate Limiting (in-memory, per-instance) ---
const RATE_LIMIT_WINDOW_MS = 60_000; // 1 minute
const RATE_LIMIT_MAX_REQUESTS = 5; // max 5 submissions per IP per minute
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);

  if (!entry || now >= entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  entry.count++;
  if (entry.count > RATE_LIMIT_MAX_REQUESTS) {
    return true;
  }
  return false;
}

// Periodically clean old entries (every 5 minutes)
setInterval(() => {
  const now = Date.now();
  for (const [ip, entry] of rateLimitMap) {
    if (now >= entry.resetAt) rateLimitMap.delete(ip);
  }
}, 300_000);

function parseBudgetLower(budgetRange: string | null): number {
  if (!budgetRange) return 0;
  const match = budgetRange.match(/^(\d+)/);
  return match ? parseInt(match[1], 10) : 0;
}

function calculateSpamScore(data: {
  name: string;
  email: string;
  message: string;
  phone?: string;
}): { score: number; reasons: string[] } {
  let score = 0;
  const reasons: string[] = [];
  const msg = data.message.toLowerCase();

  const linkCount = (msg.match(/https?:\/\//g) || []).length;
  if (linkCount > 2) { score += 0.3; reasons.push("excessive_links"); }

  const spamKeywords = [
    "buy now", "click here", "free money", "act now", "limited time",
    "congratulations you won", "nigerian prince", "bitcoin investment",
    "crypto profit", "guaranteed return", "make money fast",
    "work from home earn", "viagra", "casino", "lottery", "pills", "cheap meds",
  ];
  const keywordHits = spamKeywords.filter((kw) => msg.includes(kw));
  if (keywordHits.length > 0) { score += Math.min(keywordHits.length * 0.2, 0.6); reasons.push("spam_keywords"); }

  const upperRatio = data.message.replace(/[^a-zA-Z]/g, "").length > 0
    ? data.message.replace(/[^A-Z]/g, "").length / data.message.replace(/[^a-zA-Z]/g, "").length
    : 0;
  if (upperRatio > 0.6 && data.message.length > 20) { score += 0.15; reasons.push("excessive_caps"); }

  if (data.message.trim().length < 10) { score += 0.1; reasons.push("too_short"); }
  if (/[0-9@#$%^&*]/.test(data.name)) { score += 0.15; reasons.push("suspicious_name"); }

  const disposableDomains = [
    "tempmail.com", "throwaway.email", "guerrillamail.com", "mailinator.com",
    "yopmail.com", "sharklasers.com", "guerrillamailblock.com", "grr.la",
    "dispostable.com", "trashmail.com",
  ];
  const emailDomain = data.email.split("@")[1]?.toLowerCase();
  if (emailDomain && disposableDomains.includes(emailDomain)) { score += 0.3; reasons.push("disposable_email"); }

  if (/(.)\1{5,}/.test(msg)) { score += 0.15; reasons.push("repeated_chars"); }

  return { score: Math.min(score, 1), reasons };
}

async function sendEnquiryNotification(supabase: any, enquiry: {
  name: string;
  email: string;
  phone?: string;
  company_name?: string;
  budget_range?: string;
  category: string;
  message: string;
  contact_method: string;
  is_priority: boolean;
}) {
  const priorityTag = enquiry.is_priority ? "⚡ Priority " : "";
  console.log(`📧 Queuing enquiry notification email to ${PRIORITY_EMAIL} (priority: ${enquiry.is_priority})`);

  try {
    const html = renderToStaticMarkup(
      React.createElement(PriorityEnquiryNotification, {
        name: enquiry.name,
        email: enquiry.email,
        phone: enquiry.phone,
        companyName: enquiry.company_name,
        budgetRange: enquiry.budget_range,
        category: enquiry.category,
        contactMethod: enquiry.contact_method,
        message: enquiry.message,
        siteName: SITE_NAME,
      })
    );

    const categoryLabels: Record<string, string> = {
      consulting: "Consulting",
      training: "Training",
      funding: "Funding",
    };
    const categoryLabel = categoryLabels[enquiry.category] || enquiry.category;

    const messageId = `enquiry-${Date.now()}-${crypto.randomUUID()}`;
    const runId = crypto.randomUUID();

    const { error } = await supabase.rpc("enqueue_email", {
      queue_name: "transactional_emails",
      payload: {
        message_id: messageId,
        run_id: runId,
        to: PRIORITY_EMAIL,
        from: `${SITE_NAME} <notifications@${SENDER_DOMAIN}>`,
        sender_domain: SENDER_DOMAIN,
        subject: `${priorityTag}Enquiry: ${enquiry.name} — ${categoryLabel}${enquiry.budget_range ? ` (${enquiry.budget_range})` : ""}`,
        html,
        text: `${priorityTag}Enquiry from ${enquiry.name} (${enquiry.email})\n\nCompany: ${enquiry.company_name || "N/A"}\nBudget: ${enquiry.budget_range || "N/A"}\nCategory: ${categoryLabel}\nPhone: ${enquiry.phone || "N/A"}\nContact Method: ${enquiry.contact_method}\n\nMessage:\n${enquiry.message}`,
        purpose: "transactional",
        label: enquiry.is_priority ? "priority_enquiry_notification" : "enquiry_notification",
        idempotency_key: messageId,
        queued_at: new Date().toISOString(),
      },
    });

    if (error) {
      console.error("Failed to enqueue enquiry notification:", error);
    } else {
      console.log(`✅ Enquiry notification queued (message_id: ${messageId})`);
    }
  } catch (err) {
    console.error("Enquiry notification error:", err);
  }
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  // Rate limiting
  const clientIp = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() 
    || req.headers.get("cf-connecting-ip") 
    || "unknown";
  
  if (isRateLimited(clientIp)) {
    return new Response(
      JSON.stringify({ success: false, error: "Too many requests. Please try again later." }),
      { 
        status: 429, 
        headers: { 
          ...corsHeaders, 
          "Content-Type": "application/json",
          "Retry-After": "60",
        } 
      }
    );
  }

  try {
    const rawBody = await req.json();

    const parsed = EnquirySchema.safeParse(rawBody);
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      return new Response(
        JSON.stringify({
          success: false,
          error: firstIssue?.message || "Invalid submission",
          fieldErrors: parsed.error.flatten().fieldErrors,
        }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const {
      category,
      name,
      email,
      phone,
      message,
      contactMethod,
      honeypot,
      budgetRange,
      companyName,
      isMultinational,
      captchaToken,
    } = parsed.data;

    if (honeypot) {
      return new Response(
        JSON.stringify({ success: true }),
        { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // CAPTCHA disabled — relying on honeypot, spam scoring, and per-IP rate limiting.

    const { score, reasons } = calculateSpamScore({ name, email, message, phone });
    const isSpam = score >= 0.5;

    const budgetLower = parseBudgetLower(budgetRange || null);
    const isPriority = !isSpam && isMultinational === true && budgetLower >= PRIORITY_BUDGET_THRESHOLD;

    console.log(`Enquiry from ${email} | budget: ${budgetRange} | multinational: ${isMultinational} | priority: ${isPriority} | spam_score: ${score}`);

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    );

    const { error: dbError } = await supabase.from("enquiries").insert({
      category,
      name: name.trim().slice(0, 100),
      email: email.trim().slice(0, 255),
      phone: phone?.trim().slice(0, 30) || null,
      contact_method: contactMethod === "phone" ? "phone" : "email",
      message: message.trim().slice(0, 2000),
      is_spam: isSpam,
      spam_score: score,
      budget_range: budgetRange?.trim().slice(0, 50) || null,
      company_name: companyName?.trim().slice(0, 200) || null,
      is_multinational: isMultinational === true,
      is_priority: isPriority,
    });

    if (dbError) {
      console.error("Database insert error:", dbError);
      return new Response(
        JSON.stringify({ success: false, error: "Failed to save enquiry" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    if (!isSpam) {
      await sendEnquiryNotification(supabase, {
        name: name.trim(),
        email: email.trim(),
        phone: phone?.trim(),
        company_name: companyName?.trim(),
        budget_range: budgetRange,
        category,
        message: message.trim(),
        contact_method: contactMethod,
        is_priority: isPriority,
      });
    }

    return new Response(
      JSON.stringify({ success: true, isPriority }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (err) {
    console.error("Unexpected error:", err);
    return new Response(
      JSON.stringify({ success: false, error: "Internal server error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
