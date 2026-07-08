import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const ALERT_TO = "sales@woowoo.world";
const SENDER_DOMAIN = "notify.woowoo.world";
const SITE_NAME = "WooWoo World";
const PRIORITY_LABEL = "priority_enquiry_notification";

// ---------------------------------------------------------------------------
// Startup configuration check
//
// EMAIL_PROVIDER_WEBHOOK_SECRET is required to authenticate inbound webhook
// requests. In production we fail-fast at module load so the function never
// accepts traffic in a misconfigured state. In non-production environments
// (e.g. local `supabase functions serve` with SUPABASE_ENV=development) we
// log a loud warning instead so developers can iterate without the secret.
// ---------------------------------------------------------------------------
const WEBHOOK_SECRET = Deno.env.get("EMAIL_PROVIDER_WEBHOOK_SECRET");
const ENVIRONMENT =
  Deno.env.get("SUPABASE_ENV") ||
  Deno.env.get("DENO_ENV") ||
  Deno.env.get("ENVIRONMENT") ||
  "production";
const IS_PRODUCTION = !["development", "dev", "local", "test"].includes(
  ENVIRONMENT.toLowerCase(),
);

if (!WEBHOOK_SECRET) {
  const msg =
    "[email-status-webhook] FATAL: EMAIL_PROVIDER_WEBHOOK_SECRET is not set. " +
    "Configure it in Supabase Edge Function secrets before deploying.";
  if (IS_PRODUCTION) {
    console.error(msg);
    throw new Error(msg);
  } else {
    console.warn(msg + " (non-production environment — continuing)");
  }
}

/**
 * Generic email-provider webhook receiver.
 *
 * Accepts events shaped roughly like Mailgun / Postmark / SES webhooks and
 * forwards an alert email to sales@woowoo.world whenever a *priority* enquiry
 * notification email is `delivered`, `bounced`, `complained`, `failed`, or `rejected`.
 *
 * Expected JSON body (flexible — we try several common shapes):
 * {
 *   event: "delivered" | "bounced" | "complained" | "failed" | "rejected" | "accepted",
 *   recipient: "sales@woowoo.world",
 *   message_id?: "priority-...",
 *   reason?: "string"
 * }
 */
Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // Require shared secret for webhook authentication (validated at startup
    // in production; this guard covers non-production fallthrough).
    const expectedSecret = WEBHOOK_SECRET;
    if (!expectedSecret) {
      console.error("EMAIL_PROVIDER_WEBHOOK_SECRET not configured");
      return new Response(JSON.stringify({ ok: false, error: "Server not configured" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    const authHeader = req.headers.get("Authorization") || "";
    const providedSecret =
      authHeader.replace(/^Bearer\s+/i, "") ||
      req.headers.get("x-webhook-secret") ||
      "";
    if (providedSecret !== expectedSecret) {
      return new Response(JSON.stringify({ ok: false, error: "Unauthorized" }), {
        status: 401,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const body = await req.json().catch(() => ({} as any));

    // Normalise across Mailgun / Postmark / generic shapes.
    const eventRaw =
      body.event ||
      body["event-data"]?.event ||
      body.RecordType ||
      body.Type ||
      "";
    const event = String(eventRaw).toLowerCase();

    const recipient =
      body.recipient ||
      body["event-data"]?.recipient ||
      body.Recipient ||
      body.mail?.destination?.[0] ||
      "";

    const messageId =
      body.message_id ||
      body["event-data"]?.message?.headers?.["message-id"] ||
      body.MessageID ||
      "";

    const reason =
      body.reason ||
      body["event-data"]?.["delivery-status"]?.description ||
      body.Description ||
      "";

    console.log(`📬 Email status webhook | event=${event} recipient=${recipient} msg=${messageId}`);

    // Only alert on priority enquiry notifications addressed to sales.
    const isPriorityMessage = typeof messageId === "string" && messageId.startsWith("priority-");
    const isSalesRecipient = String(recipient).toLowerCase() === ALERT_TO;

    const interestingEvents = ["delivered", "accepted", "bounced", "complained", "failed", "rejected", "permanent_fail", "temporary_fail"];
    if (!interestingEvents.includes(event) || (!isPriorityMessage && !isSalesRecipient)) {
      return new Response(JSON.stringify({ ok: true, ignored: true }), {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    );

    const isFailure = ["bounced", "complained", "failed", "rejected", "permanent_fail", "temporary_fail"].includes(event);
    const subject = isFailure
      ? `🚨 Priority enquiry email FAILED (${event}) — ${recipient || ALERT_TO}`
      : `✅ Priority enquiry email ${event} — ${recipient || ALERT_TO}`;

    const esc = (s: string) =>
      String(s ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");

    const safeEvent = esc(event);
    const safeRecipient = esc(recipient || "N/A");
    const safeMessageId = esc(messageId || "N/A");
    const safeReason = esc(reason || "N/A");

    const text = `Email provider reported status: ${event}\n\nRecipient: ${recipient || "N/A"}\nMessage ID: ${messageId || "N/A"}\nReason: ${reason || "N/A"}\n\nThis is an automated delivery alert from ${SITE_NAME}.`;
    const html = `<div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;padding:24px;color:#1c0333">
      <h2 style="color:${isFailure ? "#b00020" : "#0F52BA"};margin:0 0 12px">${isFailure ? "Priority email delivery problem" : "Priority email delivered"}</h2>
      <p style="margin:0 0 16px">Email provider reported status: <strong>${safeEvent}</strong></p>
      <table style="width:100%;border-collapse:collapse;font-size:14px">
        <tr><td style="padding:6px 0;color:#666">Recipient</td><td style="padding:6px 0">${safeRecipient}</td></tr>
        <tr><td style="padding:6px 0;color:#666">Message ID</td><td style="padding:6px 0"><code>${safeMessageId}</code></td></tr>
        <tr><td style="padding:6px 0;color:#666">Reason</td><td style="padding:6px 0">${safeReason}</td></tr>
      </table>
      <p style="margin:24px 0 0;color:#999;font-size:12px">Automated delivery alert — ${SITE_NAME}</p>
    </div>`;

    // Send the alert via a separate channel: post to ALERT_TO_BACKUP if set,
    // otherwise enqueue another email (note: if sales@ itself is failing, this
    // alert would also fail — set ALERT_TO_BACKUP as a separate inbox).
    const backupTo = Deno.env.get("ALERT_TO_BACKUP") || ALERT_TO;
    const alertId = `email-status-${Date.now()}-${crypto.randomUUID()}`;

    const { error } = await supabase.rpc("enqueue_email", {
      queue_name: "transactional_emails",
      payload: {
        message_id: alertId,
        to: backupTo,
        from: `${SITE_NAME} Alerts <notifications@${SENDER_DOMAIN}>`,
        sender_domain: SENDER_DOMAIN,
        subject,
        html,
        text,
        purpose: "transactional",
        label: "email_status_alert",
        idempotency_key: alertId,
        queued_at: new Date().toISOString(),
      },
    });

    if (error) {
      console.error("Failed to enqueue status alert:", error);
      return new Response(JSON.stringify({ ok: false, error: String(error.message || error) }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(JSON.stringify({ ok: true, alerted: true }), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error("email-status-webhook error:", err);
    return new Response(JSON.stringify({ ok: false, error: String((err as Error).message || err) }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});