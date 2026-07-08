import { Helmet } from "react-helmet-async";
import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingSacredGeometry from "@/components/FloatingSacredGeometry";
import ScrollReveal from "@/components/ScrollReveal";
import SacredDivider from "@/components/SacredDivider";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { z } from "zod";

const categoryLabels: Record<string, string> = {
  consulting: "Consulting",
  training: "Training",
};

const categoryDescriptions: Record<string, string> = {
  consulting: "Please leave your contact details, a brief description of your project requirement including timescales and budget and we will get back to you within 72 hours",
  training: "Please leave your contact details, a brief description of your project requirement including timescales and budget and we will get back to you within 72 hours",
};

const enquirySchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, { message: "Please enter your full name." })
      .max(100, { message: "Name must be less than 100 characters." }),
    email: z
      .string()
      .trim()
      .min(1, { message: "Please enter your email address." })
      .email({ message: "Please enter a valid email address." })
      .max(255, { message: "Email must be less than 255 characters." }),
    phone: z
      .string()
      .trim()
      .max(30, { message: "Phone must be less than 30 characters." })
      .optional()
      .or(z.literal("")),
    contactMethod: z.enum(["email", "phone"]),
    message: z
      .string()
      .trim()
      .min(20, { message: "Please provide a brief project description (at least 20 characters)." })
      .max(2000, { message: "Description must be less than 2000 characters." }),
  })
  .refine(
    (d) => d.contactMethod !== "phone" || (d.phone && d.phone.replace(/\D/g, "").length >= 7),
    { message: "Please provide a valid phone number when choosing phone contact.", path: ["phone"] }
  );

const budgetRanges = [
  { value: "", label: "Select budget range" },
  { value: "0-10000", label: "Under $10,000" },
  { value: "10000-20000", label: "$10,000 – $20,000" },
  { value: "20000-30000", label: "$20,000 – $30,000" },
  { value: "30000-40000", label: "$30,000 – $40,000" },
  { value: "40000-50000", label: "$40,000 – $50,000" },
  { value: "50000-60000", label: "$50,000 – $60,000" },
  { value: "60000-70000", label: "$60,000 – $70,000" },
  { value: "70000-80000", label: "$70,000 – $80,000" },
  { value: "80000-90000", label: "$80,000 – $90,000" },
  { value: "90000-100000", label: "$90,000 – $100,000" },
  { value: "100000+", label: "$100,000+" },
];

const EnquiryPage = () => {
  const { category } = useParams<{ category: string }>();
  const label = categoryLabels[category || ""] || "Enquiry";
  const description = categoryDescriptions[category || ""] || "";
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    contactMethod: "email",
    honeypot: "",
    budgetRange: "",
    companyName: "",
    isMultinational: false,
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<{ name?: string; email?: string; phone?: string; message?: string }>({});
  const [submitFailed, setSubmitFailed] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting || submitted) return;

    const result = enquirySchema.safeParse({
      name: form.name,
      email: form.email,
      phone: form.phone,
      contactMethod: form.contactMethod as "email" | "phone",
      message: form.message,
    });

    if (!result.success) {
      const fieldErrors: { name?: string; email?: string; phone?: string; message?: string } = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0] as "name" | "email" | "phone" | "message";
        if (key && !fieldErrors[key]) fieldErrors[key] = issue.message;
      }
      setErrors(fieldErrors);
      toast.error(result.error.issues[0]?.message || "Please check the form and try again.");
      return;
    }
    setErrors({});

    setSubmitting(true);
    try {
      const { data, error } = await supabase.functions.invoke("submit-enquiry", {
        body: {
          category,
          name: form.name,
          email: form.email,
          phone: form.phone,
          message: form.message,
          contactMethod: form.contactMethod,
          honeypot: form.honeypot,
          budgetRange: form.budgetRange,
          companyName: form.companyName,
          isMultinational: form.isMultinational,
        },
      });

      if (error) throw error;
      if (data && !data.success) throw new Error(data.error || "Submission failed");

      setSubmitted(true);
      toast.success("Your enquiry has been submitted. We'll be in touch!");
    } catch (err: any) {
      console.error("Submission error:", err);
      setSubmitFailed(true);
      toast.error("Something went wrong. Please try again later.");
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass = "w-full bg-background border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background disabled:opacity-60 disabled:cursor-not-allowed";

  const SALES_EMAIL = "sales@woowoo.world";
  const mailtoSubject = encodeURIComponent(`${label} Enquiry`);
  const mailtoBody = encodeURIComponent(
    `Name: ${form.name}\nCompany: ${form.companyName}\nEmail: ${form.email}\nPhone: ${form.phone}\nBudget: ${form.budgetRange}\n\n${form.message}`
  );
  const mailtoHref = `mailto:${SALES_EMAIL}?subject=${mailtoSubject}&body=${mailtoBody}`;

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SALES_EMAIL);
      toast.success("Email address copied to clipboard");
    } catch {
      toast.error("Couldn't copy — please copy manually");
    }
  };

  return (
    <div className="min-h-screen bg-background relative">
      <Helmet>
        <title>{label} Enquiry — WooWoo World</title>
          <meta name="description" content={`Submit a ${label.toLowerCase()} enquiry to WooWoo World. Tell us about your requirements and we'll get back to you via email in due course.`} />
        <link rel="canonical" href={`https://www.woowoo.world/enquiry/${category}`} />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          "name": `${label} — WooWoo World`,
          "description": `Professional ${label.toLowerCase()} services from WooWoo World. Bridging ancient wisdom with modern innovation.`,
          "provider": {
            "@type": "Organization",
            "name": "WooWoo World",
            "url": "https://www.woowoo.world"
          },
          "url": `https://www.woowoo.world/enquiry/${category}`,
          "serviceType": label
        })}</script>
      </Helmet>
      <FloatingSacredGeometry />
      <Header />
      <div className="container mx-auto pt-24 pb-20 max-w-2xl relative z-10">
        <ScrollReveal>
          <Link to="/" className="text-primary text-sm hover:underline mb-6 inline-block">← Back to Home</Link>
          <h1 className="text-[clamp(2rem,7vw,3rem)] text-foreground mb-2">{label} Enquiry</h1>
          <p className="text-muted-foreground mb-4 text-left whitespace-pre-line">
            {description}
          </p>
        </ScrollReveal>

        <SacredDivider />

        {submitted ? (
          <ScrollReveal>
            <div
              role="status"
              aria-live="polite"
              className="bg-card border border-border rounded-2xl p-8 text-center"
            >
              <div
                aria-hidden="true"
                className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary text-2xl"
              >
                ✓
              </div>
              <h2 className="text-xl text-foreground font-semibold mb-2">
                Thank you — your enquiry has been received
              </h2>
              <p className="text-muted-foreground mb-6">
                We've recorded your submission and a member of the team will respond by email in due course. There is no need to submit again.
              </p>
              <Button asChild variant="outline">
                <Link to="/">Return to Home</Link>
              </Button>
            </div>
          </ScrollReveal>
        ) : (
          <ScrollReveal delay={0.1}>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
              <fieldset disabled={submitting} className="flex flex-col gap-4 border-0 p-0 m-0">
              {/* Honeypot field — hidden from real users */}
              <input
                type="text"
                name="website"
                value={form.honeypot}
                onChange={(e) => setForm({ ...form, honeypot: e.target.value })}
                className="absolute opacity-0 h-0 w-0 pointer-events-none"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />
              <div>
                <label htmlFor="enq-name" className="block text-sm text-muted-foreground mb-1">Name *</label>
                <input
                  id="enq-name"
                  name="name"
                  autoComplete="name"
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className={inputClass}
                  maxLength={100}
                  required
                  aria-required="true"
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? "enq-name-error" : undefined}
                />
                {errors.name && (
                  <p id="enq-name-error" role="alert" className="text-destructive text-xs mt-1">{errors.name}</p>
                )}
              </div>
              <div>
                <label htmlFor="enq-email" className="block text-sm text-muted-foreground mb-1">Email *</label>
                <input
                  id="enq-email"
                  name="email"
                  autoComplete="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className={inputClass}
                  maxLength={255}
                  required
                  aria-required="true"
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? "enq-email-error" : undefined}
                />
                {errors.email && (
                  <p id="enq-email-error" role="alert" className="text-destructive text-xs mt-1">{errors.email}</p>
                )}
              </div>
              <div>
                <label htmlFor="enq-company" className="block text-sm text-muted-foreground mb-1">Company Name (optional)</label>
                <input
                  id="enq-company"
                  name="companyName"
                  autoComplete="organization"
                  type="text"
                  value={form.companyName}
                  onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                  className={inputClass}
                  maxLength={200}
                />
              </div>
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="multinational"
                  checked={form.isMultinational}
                  onChange={(e) => setForm({ ...form, isMultinational: e.target.checked })}
                  className="h-4 w-4 rounded border-border text-primary focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background"
                />
                <label htmlFor="multinational" className="text-sm text-muted-foreground">
                  This is a multinational company
                </label>
              </div>
              <div>
                <label htmlFor="enq-budget" className="block text-sm text-muted-foreground mb-1">Budget Range (USD)</label>
                <select
                  id="enq-budget"
                  name="budgetRange"
                  value={form.budgetRange}
                  onChange={(e) => setForm({ ...form, budgetRange: e.target.value })}
                  className={inputClass}
                >
                  {budgetRanges.map((b) => (
                    <option key={b.value} value={b.value}>{b.label}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="enq-phone" className="block text-sm text-muted-foreground mb-1">Phone (optional)</label>
                <input
                  id="enq-phone"
                  name="phone"
                  autoComplete="tel"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className={inputClass}
                  aria-invalid={!!errors.phone}
                  aria-describedby={errors.phone ? "enq-phone-error" : undefined}
                />
                {errors.phone && (
                  <p id="enq-phone-error" role="alert" className="text-destructive text-xs mt-1">{errors.phone}</p>
                )}
              </div>
              <div>
                <label htmlFor="enq-contact-method" className="block text-sm text-muted-foreground mb-1">How should we contact you?</label>
                <select
                  id="enq-contact-method"
                  name="contactMethod"
                  value={form.contactMethod}
                  onChange={(e) => setForm({ ...form, contactMethod: e.target.value })}
                  className={inputClass}
                >
                  <option value="email">Email</option>
                  <option value="phone">Phone / Message</option>
                </select>
              </div>
              <div>
                <label htmlFor="enq-message" className="block text-sm text-muted-foreground mb-1">Brief Project Description *</label>
                <textarea
                  id="enq-message"
                  name="message"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  rows={5}
                  className={`${inputClass} resize-none`}
                  maxLength={2000}
                  minLength={20}
                  required
                  aria-required="true"
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? "enq-message-error" : "enq-message-help"}
                />
                {errors.message ? (
                  <p id="enq-message-error" role="alert" className="text-destructive text-xs mt-1">{errors.message}</p>
                ) : (
                  <p id="enq-message-help" className="text-muted-foreground text-xs mt-1">Minimum 20 characters.</p>
                )}
              </div>
              <Button type="submit" className="self-start mt-2" disabled={submitting}>
                {submitting ? "Submitting…" : "Submit Enquiry"}
              </Button>
              </fieldset>
            </form>
          </ScrollReveal>
        )}

        <ScrollReveal delay={0.2}>
          <div
            className={`mt-10 rounded-2xl border p-6 ${submitFailed ? "border-destructive/60 bg-destructive/5" : "border-border bg-card"}`}
            aria-live="polite"
          >
            <h2 className="text-lg font-semibold text-foreground mb-2">
              {submitFailed ? "Form not going through? Reach us directly." : "Prefer a direct line?"}
            </h2>
            <p className="text-sm text-muted-foreground mb-4">
              You can always contact our team directly at{" "}
              <a href={`mailto:${SALES_EMAIL}`} className="text-primary underline underline-offset-2">
                {SALES_EMAIL}
              </a>
              . We aim to respond within 72 hours.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild variant="default" size="sm">
                <a href={mailtoHref}>Open in email app</a>
              </Button>
              <Button type="button" variant="outline" size="sm" onClick={copyEmail}>
                Copy email address
              </Button>
              <Button asChild variant="outline" size="sm">
                <a
                  href={`https://mail.google.com/mail/?view=cm&to=${SALES_EMAIL}&su=${mailtoSubject}&body=${mailtoBody}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open in Gmail
                </a>
              </Button>
            </div>
            {submitFailed && (
              <p className="text-xs text-muted-foreground mt-4">
                If the form keeps failing, please send us the same details via the buttons above and reference this page.
              </p>
            )}
          </div>
        </ScrollReveal>
      </div>
      <Footer />
    </div>
  );
};

export default EnquiryPage;
