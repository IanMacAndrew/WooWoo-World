import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingSacredGeometry from "@/components/FloatingSacredGeometry";
import ScrollReveal from "@/components/ScrollReveal";
import SacredDivider from "@/components/SacredDivider";
import { Button } from "@/components/ui/button";

// Where the partner's secure checkout lives (includes our partner id).
const CHECKOUT_URL = "https://www.eesystem.com/eesystem-checkout?am_id=ianmacandrew3938";
const TESTIMONIALS_URL = "https://www.eesystem.com/testimonials";

const steps = [
  {
    n: "1",
    title: "Continue to checkout",
    text: "Press the button below. You will be taken to our partner's secure checkout page in a new tab.",
  },
  {
    n: "2",
    title: "Choose your machine",
    text: "Select your WooWoo Machine and complete your order and payment there.",
  },
  {
    n: "3",
    title: "Ask us anything",
    text: "Questions before you buy? Email us and we will gladly help.",
  },
];

const MachineCheckoutPage = () => (
  <div className="min-h-screen bg-background relative">
    <Helmet>
      <title>WooWoo Machine Checkout — WooWoo World</title>
      <meta
        name="description"
        content="Join the Bio-Scalar Energy, Phase-Conjugated, Photonic Light Energetic Therapeutic revolution. Buy a WooWoo Machine."
      />
      <link rel="canonical" href="https://www.woowoo.world/machine-checkout" />
    </Helmet>
    <FloatingSacredGeometry />
    <Header />

    <main className="container mx-auto pt-24 pb-20 max-w-3xl px-4 sm:px-6 relative z-10">
      <ScrollReveal>
        <Link to="/" className="text-primary text-sm hover:underline mb-6 inline-block">
          ← Back to Home
        </Link>
        <p className="text-xs sm:text-sm tracking-[0.25em] uppercase font-semibold text-gold mb-3">
          WooWoo Machines
        </p>
        <h1 className="text-[clamp(2rem,7vw,3.25rem)] font-bold text-foreground leading-[1.1] mb-5">
          WooWoo Machine <span className="text-gold">Checkout</span>
        </h1>
        <p className="text-muted-foreground text-base sm:text-lg leading-relaxed">
          Join the Bio-Scalar Energy, Phase-Conjugated, Photonic Light Energetic Therapeutic revolution.
          Check out the testimonials to see some of the revolutionary results.
        </p>
      </ScrollReveal>

      <SacredDivider />

      {/* Checkout card, same treatment as the featured card on the home page */}
      <ScrollReveal>
        <div className="relative rounded-2xl p-[1.5px] bg-gradient-to-br from-[hsl(var(--gold))] via-[hsl(var(--gold-deep))] to-[hsl(var(--olive))] shadow-[0_10px_30px_-8px_hsl(var(--purple)/0.5),0_0_0_1px_hsl(var(--gold)/0.2)]">
          <div className="relative overflow-hidden rounded-[15px] bg-gradient-to-b from-[hsl(var(--purple))] to-[hsl(272_58%_15%)] p-6 sm:p-10">
            <div className="pointer-events-none absolute -top-12 -right-8 w-56 h-56 rounded-full bg-[radial-gradient(circle,hsl(var(--gold)/0.35),transparent_70%)] blur-2xl" />
            <h2 className="relative z-10 text-xl sm:text-2xl font-bold text-[hsl(45_50%_97%)] mb-6">
              How it works
            </h2>
            <ol className="relative z-10 space-y-5 mb-8">
              {steps.map((s) => (
                <li key={s.n} className="flex gap-4">
                  <span
                    aria-hidden="true"
                    className="shrink-0 grid place-content-center size-9 rounded-full bg-gradient-to-br from-[hsl(var(--gold))] to-[hsl(var(--gold-deep))] text-[hsl(var(--purple))] font-bold"
                  >
                    {s.n}
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-[hsl(45_50%_97%)]">{s.title}</h3>
                    <p className="text-sm text-[hsl(45_30%_88%/0.85)]">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="relative z-10 flex flex-wrap gap-3">
              <Button
                variant="portal"
                asChild
                className="bg-gradient-to-r from-[hsl(var(--gold))] to-[hsl(var(--gold-deep))] text-[hsl(var(--purple))] shadow-[0_8px_20px_-6px_hsl(var(--gold)/0.6)] hover:shadow-[0_12px_28px_-6px_hsl(var(--gold)/0.75)] hover:-translate-y-0.5 hover:brightness-105 focus-visible:ring-offset-[hsl(var(--purple))]"
              >
                <a href={CHECKOUT_URL} target="_blank" rel="noopener noreferrer">
                  Continue to checkout
                </a>
              </Button>
              <Button
                variant="outline"
                asChild
                className="border-[hsl(var(--gold)/0.45)] bg-transparent text-[hsl(45_40%_94%)] hover:bg-[hsl(var(--gold)/0.12)] hover:border-[hsl(var(--gold)/0.7)] hover:-translate-y-0.5 focus-visible:ring-offset-[hsl(var(--purple))]"
              >
                <a href={TESTIMONIALS_URL} target="_blank" rel="noopener noreferrer">
                  Read the testimonials
                </a>
              </Button>
            </div>
            <p className="relative z-10 mt-5 text-xs text-[hsl(45_30%_88%/0.75)]">
              Questions?{" "}
              <a
                href="mailto:sales@woowoo.world?subject=WooWoo%20Machine%20enquiry"
                className="underline hover:text-[hsl(var(--gold))] transition-colors"
              >
                sales@woowoo.world
              </a>
            </p>
          </div>
        </div>
      </ScrollReveal>

      {/* Who is selling: kept clear and close to the button */}
      <ScrollReveal delay={0.1}>
        <div className="mt-8 rounded-xl border border-gold/40 bg-gold/10 px-5 py-4 text-sm text-foreground/80">
          <p className="mb-2">
            <strong className="text-foreground">Sold and fulfilled by EESystem™, a WooWoo World partner.</strong>{" "}
            You will complete your purchase on EESystem™'s secure checkout page, so your order, payment and
            receipt will come from EESystem™.
          </p>
          <p>WooWoo World may earn a commission on purchases made through this page.</p>
        </div>
        <p className="mt-4 text-xs text-muted-foreground">
          Please note: unless otherwise stated, none of the therapies or equipment listed here are approved by
          the FDA (U.S. Food and Drug Administration) or the{" "}
          <a
            href="https://portal.mda.gov.my/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-gold transition-colors"
          >
            MDA
          </a>{" "}
          (Malaysia's Medical Device Authority).
        </p>
      </ScrollReveal>
    </main>

    <Footer />
  </div>
);

export default MachineCheckoutPage;
