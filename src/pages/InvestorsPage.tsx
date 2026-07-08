import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { useRef, useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingSacredGeometry from "@/components/FloatingSacredGeometry";
import ScrollReveal from "@/components/ScrollReveal";
import SacredDivider from "@/components/SacredDivider";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { z } from "zod";

const investorSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name.").max(100),
  email: z.string().trim().email("Please enter a valid email address.").max(255),
  phone: z.string().trim().max(30).optional().or(z.literal("")),
  message: z.string().trim().min(20, "Please provide at least 20 characters.").max(2000),
});

const InvestorsPage = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    companyName: "",
    message: "",
    honeypot: "",
  });
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const inputClass =
    "w-full bg-background border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background disabled:opacity-60 disabled:cursor-not-allowed";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting || submitted) return;

    const result = investorSchema.safeParse({
      name: form.name,
      email: form.email,
      phone: form.phone,
      message: form.message,
    });
    if (!result.success) {
      const fe: { name?: string; email?: string; message?: string } = {};
      for (const i of result.error.issues) {
        const k = i.path[0] as "name" | "email" | "message";
        if (k && !fe[k]) fe[k] = i.message;
      }
      setErrors(fe);
      toast.error(result.error.issues[0]?.message || "Please check the form.");
      return;
    }
    setErrors({});

    setSubmitting(true);
    try {
      const { data, error } = await supabase.functions.invoke("submit-enquiry", {
        body: {
          category: "funding",
          name: form.name,
          email: form.email,
          phone: form.phone,
          message: `[Investor enquiry]\n\n${form.message}`,
          contactMethod: "email",
          honeypot: form.honeypot,
          budgetRange: "",
          companyName: form.companyName,
          isMultinational: false,
        },
      });
      if (error) throw error;
      if (data && !data.success) throw new Error(data.error || "Submission failed");
      setSubmitted(true);
      toast.success("Thank you — your enquiry has been received.");
    } catch (err) {
      console.error("Investor enquiry error:", err);
      toast.error("Something went wrong. Please try again later.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background relative">
      <Helmet>
        <title>Invest in WooWoo World — Investment Opportunity</title>
        <meta name="description" content="Explore investment opportunities with WooWoo World. A global ecosystem spanning wellness, wealth creation, and conscious living across Asia, UK, Middle East, Africa, Europe, and the US." />
        <link rel="canonical" href="https://www.woowoo.world/investors" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "InvestmentOrDeposit",
          "name": "WooWoo World Investment Opportunity",
           "description": "Investment opportunity in a global ecosystem of transformation portals spanning wellness, wealth creation, and business services.",
          "provider": {
            "@type": "Organization",
            "name": "WooWoo World",
            "url": "https://www.woowoo.world"
          },
          "url": "https://www.woowoo.world/investors"
        })}</script>
      </Helmet>
      <FloatingSacredGeometry />
      <Header />
      <div className="container mx-auto pt-24 pb-20 max-w-3xl relative z-10">
        <ScrollReveal>
          <Link to="/" className="text-primary text-sm hover:underline mb-6 inline-block">← Back to Home</Link>
          <h1 className="text-[clamp(2rem,7vw,3rem)] text-foreground mb-4">Invest in WooWoo World</h1>
           <div className="text-muted-foreground text-left mb-6 whitespace-pre-line">
             WooWoo World is building a global ecosystem of transformation portals spanning wellness, wealth creation, and business services. We invite aligned, sophisticated investors to share in our first two years' profit or loss via the Temporary Shareholder option below.
           </div>
           <div className="flex flex-wrap gap-3 mb-2">
             <Button asChild variant="outline">
               <a
                 href="https://donate.stripe.com/4gMaEY9C74VcgHdgg1cbC02"
                 target="_blank"
                 rel="noopener noreferrer"
                 aria-label="Micro Donations — opens Stripe in a new tab"
               >
                 Micro Donations
                 <span className="sr-only"> (opens in a new tab)</span>
               </a>
             </Button>
             <Button asChild>
               <a
                 href="https://buy.stripe.com/6oU28seWr87ogHd9RDcbC06"
                 target="_blank"
                 rel="noopener noreferrer"
                 aria-label="Temporary Shareholder — opens Stripe in a new tab"
               >
                 Temporary Shareholder
                 <span className="sr-only"> (opens in a new tab)</span>
               </a>
             </Button>
           </div>
        </ScrollReveal>

        <SacredDivider />

        <ScrollReveal delay={0.1}>
          <div className="bg-card border border-border rounded-2xl p-8 mb-8">
            <h2 className="text-xl text-foreground font-semibold mb-4">Investment Opportunity</h2>
            <ul className="space-y-3 text-muted-foreground text-left text-sm">
              <li>• Global reach spanning Asia, the United Kingdom, the Middle East, Africa, Europe, and the United States.</li>
              <li>• Multiple revenue streams across wellness, wealth creation, training, consulting, professional and other business services, plus offshore online platform services to expand reach beyond your current business territories.</li>
              <li>• Proven business model with Ancient Wisdom &amp; HiTech Healing already operational, and a conditional joint venture signed for direct marketing through influencer-led distribution.</li>
              <li>• Scalable digital platform with growing demand for all business services.</li>
            </ul>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <div className="bg-card border border-border rounded-2xl p-8">
            <h2 className="text-xl text-foreground font-semibold mb-4">Payment Methods</h2>
            <p className="text-muted-foreground text-sm text-left mb-4">
              We accept investments via all major credit and debit cards, and international bank transfers, from banks in:
            </p>
            <div className="flex flex-wrap gap-2 mb-6">
              {["Asia", "United Kingdom", "Middle East", "Africa", "Europe", "United States"].map((r) => (
                <span key={r} className="px-3 py-1 bg-secondary text-secondary-foreground text-xs rounded-full">{r}</span>
              ))}
            </div>
            <p className="text-muted-foreground text-sm text-left mb-4">
              Card payments are processed instantly via our secure Stripe gateway using the buttons at the top of this page. International bank transfer (SWIFT / SEPA / Faster Payments) is available on request — please use the enquiry form below and we will send full beneficiary details.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild variant="outline">
                <a
                  href="https://donate.stripe.com/4gMaEY9C74VcgHdgg1cbC02"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Micro Donations — opens Stripe in a new tab"
                >
                  Micro Donations
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </Button>
              <Button asChild>
                <a
                  href="https://buy.stripe.com/6oU28seWr87ogHd9RDcbC06"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Temporary Shareholder — opens Stripe in a new tab"
                >
                  Temporary Shareholder
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </Button>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.3}>
          <div className="bg-card border border-border rounded-2xl p-8 mt-8">
            <h2 className="text-xl text-foreground font-semibold mb-4">Service Deployment & Supported Territories</h2>
            <div className="space-y-4 text-muted-foreground text-sm text-left">
              <p>
                We can deploy consulting, services, and training within Asia via our Asian Business Service Companies, coming soon and scheduled for Q3 2026. This will also allow us to serve international clients throughout Asia.
              </p>
              <p>
                Furthermore, we can deploy services to the UK via our sister company Ancient Wisdom &amp; HiTech Healing (UK) Ltd., and expect to be able to serve South East Asia by the end of Q3 2026.
              </p>
              <p>
                Ancient Wisdom &amp; HiTech Healing provides free courses on Ancient Wisdom (though we operate an <em>*Honor / Honour Payment System</em>), as well as remote healing services (available anywhere in the world, with an initial focus on the UK, Asia, and South East Asia). Services are currently limited to the English language only.
              </p>
              <p>
                That said, we will be able to provide training to therapists in Asia, and these services can expand to South East Asia and other territories in the near future.
              </p>
              <p className="text-xs italic border-l-2 border-primary/40 pl-4 mt-6">
                *The honor / honour payment system means that when you benefit from a course, you pay what you can afford. Only you know what you can afford — this is not designed to put you in debt; quite the opposite. That said, if you have vast sums of money, you ought to pay more than an unemployed person on benefits in the United Kingdom, or someone with no benefits at all in most of South East Asia.
              </p>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.4}>
          <div className="bg-card border border-border rounded-2xl p-8 mt-8" id="investor-enquiry">
            <h2 className="text-xl text-foreground font-semibold mb-2">Investor Enquiry</h2>
            <p className="text-muted-foreground text-sm text-left mb-6">
              Send us your details and a brief message. We'll respond by email — typically within 72 hours — with bank transfer instructions or answers to your questions.
            </p>

            {submitted ? (
              <div role="status" aria-live="polite" className="text-center py-6">
                <div aria-hidden="true" className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary text-2xl">✓</div>
                <h3 className="text-lg text-foreground font-semibold mb-2">Thank you — your enquiry has been received</h3>
                <p className="text-muted-foreground text-sm">A member of the team will be in touch by email in due course.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
                <fieldset disabled={submitting} className="flex flex-col gap-4 border-0 p-0 m-0">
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
                    <label htmlFor="inv-name" className="block text-sm text-muted-foreground mb-1">Name *</label>
                    <input id="inv-name" type="text" autoComplete="name" value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className={inputClass} maxLength={100} required aria-invalid={!!errors.name} />
                    {errors.name && <p role="alert" className="text-destructive text-xs mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="inv-email" className="block text-sm text-muted-foreground mb-1">Email *</label>
                    <input id="inv-email" type="email" autoComplete="email" value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className={inputClass} maxLength={255} required aria-invalid={!!errors.email} />
                    {errors.email && <p role="alert" className="text-destructive text-xs mt-1">{errors.email}</p>}
                  </div>
                  <div>
                    <label htmlFor="inv-company" className="block text-sm text-muted-foreground mb-1">Company (optional)</label>
                    <input id="inv-company" type="text" autoComplete="organization" value={form.companyName}
                      onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                      className={inputClass} maxLength={200} />
                  </div>
                  <div>
                    <label htmlFor="inv-phone" className="block text-sm text-muted-foreground mb-1">Phone (optional)</label>
                    <input id="inv-phone" type="tel" autoComplete="tel" value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className={inputClass} maxLength={30} />
                  </div>
                  <div>
                    <label htmlFor="inv-message" className="block text-sm text-muted-foreground mb-1">Message *</label>
                    <textarea id="inv-message" rows={5} value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className={`${inputClass} resize-none`} maxLength={2000} minLength={20} required
                      aria-invalid={!!errors.message}
                      placeholder="Tell us about your interest — investment size, preferred method (card / SWIFT / SEPA), and any questions." />
                    {errors.message
                      ? <p role="alert" className="text-destructive text-xs mt-1">{errors.message}</p>
                      : <p className="text-muted-foreground text-xs mt-1">Minimum 20 characters.</p>}
                  </div>
                  <Button type="submit" className="self-start mt-2" disabled={submitting}>
                    {submitting ? "Submitting…" : "Send Enquiry"}
                  </Button>
                </fieldset>
              </form>
            )}
          </div>
        </ScrollReveal>
      </div>
      <Footer />
    </div>
  );
};

export default InvestorsPage;
