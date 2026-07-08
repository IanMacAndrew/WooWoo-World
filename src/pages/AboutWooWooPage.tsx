import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingSacredGeometry from "@/components/FloatingSacredGeometry";
import ScrollReveal from "@/components/ScrollReveal";
import SacredDivider from "@/components/SacredDivider";

const AboutWooWooPage = () => {
  return (
    <div className="min-h-screen bg-background relative">
      <Helmet>
        <title>About WooWoo World — Love Living Life</title>
        <meta name="description" content="WooWoo World is a holding company for the WooWoo Group of companies. Providing consulting, training and more." />
        <link rel="canonical" href="https://www.woowoo.world/about" />
      </Helmet>
      <FloatingSacredGeometry />
      <Header />
      <div className="container mx-auto pt-24 pb-20 max-w-3xl relative z-10">
        <ScrollReveal>
          <Link to="/" className="text-primary text-sm hover:underline mb-6 inline-block">← Back to Home</Link>
          <h1 className="text-[clamp(2rem,7vw,3rem)] text-foreground mb-6">About WooWoo World</h1>
        </ScrollReveal>

        <SacredDivider />

        <ScrollReveal>
          <p className="text-muted-foreground text-left mb-4">
            WooWoo World acts as a Holding company to the WooWoo Group of companies and associated partner companies. Providing consulting and training, and seeks investors.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <p className="text-muted-foreground text-left mb-4">
            The overriding theme of WooWoo World is "Loving Living Life". Our founder, Ian Stuart MacAndrew, aka "Omar" IS MacAndrew, has been doing this for over 50 years, almost irrespective of circumstance, happenstance or any stance.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <p className="text-muted-foreground text-left mb-4">
            He is famous for boring people with the phrase "either love it or despise it, the choice is entirely yours". And is an advocate of free & critical thinking, has a life long passion for ancient wisdom, knowledge and so called mythology.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.3}>
          <p className="text-muted-foreground text-left mb-4">
            WooWoo World encourages all employees, business partners, associate companies to Love Living Life and provides training & consulting to assist in this wonderful way of being.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.4}>
          <p className="text-muted-foreground text-left mb-4">
            WooWoo World also provides alternative health, healing and services, via its UK company "Ancient Wisdom & HiTech Healing (UK) Ltd." whose registered offices sit within Battersea Park Clinic on Battersea Park Road, London.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.5}>
          <p className="text-muted-foreground text-left mb-4">
            WooWoo World also helps people become their dream employer with WooWoo Wealth: a start-up accelerator company that will begin full operation Q3 2026.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.6}>
          <p className="text-muted-foreground text-left mb-4">
            The third stream of the WooWoo Business is WooWoo Services, which is a Collective of Professional Services & Business Services Excellence.
          </p>
        </ScrollReveal>
      </div>
      <Footer />
    </div>
  );
};

export default AboutWooWooPage;
