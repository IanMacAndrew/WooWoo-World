import { Helmet } from "react-helmet-async";
import { useParams, Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingSacredGeometry from "@/components/FloatingSacredGeometry";
import ScrollReveal from "@/components/ScrollReveal";
import SacredDivider from "@/components/SacredDivider";
import { Button } from "@/components/ui/button";
import { getPortalBadge } from "@/config/portalBadges";

const portalData: Record<string, { title: string; description: string; active: boolean; href?: string; badge?: string }> = {
  "ancient-wisdom": {
    title: "Ancient Wisdom & HiTech Healing",
    description: "Ancient Wisdom & HiTech Healing (UK) Ltd. bridges the gap between time-honoured healing traditions and cutting-edge technology. Our programs combine traditional practices — meditation, energy work, herbal medicine, and sacred rituals — with modern innovations in biofeedback, frequency therapy, and AI-driven wellness protocols.\n\nWhether you're seeking deep personal healing or professional practitioner training, our portal offers transformative experiences designed to unlock your fullest potential.",
    active: true,
    href: "https://ancientwisdom.asia",
  },
  "woowoo-wealth": {
    title: "Buy A WooWoo Machine",
    description: "Join the Bio-Scalar Energy, Phase-Conjugated, Photonic Light Energetic Therapeutic revolution. Check out the testimonials to see some of the revolutionary results",
    active: true,
    href: "https://www.eesystem.com/eesystem-checkout?am_id=ianmacandrew3938",
    badge: "",
  },
  "woowoo-services": {
    title: "WooWoo PBS",
    description: "We use exceptional, experienced business professionals with 20 to 45 years of experience in their individual fields to deliver tailored solutions for your business's transformation.\n\nWith deep expertise including driving revenue growth, building high-impact marketing strategies, and corporate HR — and specialising in navigating complex Asian and regional markets — our team has the capability to deliver unparalleled business results.\n\nWe maintain strong C-level relationships and executive networks across a wide range of industries, including financial services, consulting, IT, and Telco, as well as other key sectors.\n\nThis extensive network, combined with our proven track record in corporate sales, our executive leaders' strategic partnerships, and market expansion, enables us to open doors, accelerate deal cycles, and create breakthrough, outstanding results for our clients and partners throughout Asia-Pacific.",
    active: true,
    href: "https://woowooworld.co",
    badge: "",
  },
};

const AboutPortalPage = () => {
  const { portal } = useParams<{ portal: string }>();
  const data = portalData[portal || ""];

  if (!data) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto pt-24 text-center">
          <h1 className="text-2xl text-foreground">Portal not found</h1>
          <Link to="/" className="text-primary text-sm hover:underline mt-4 inline-block">← Back to Home</Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background relative">
      <Helmet>
        <title>{data.title} — WooWoo World</title>
        <meta name="description" content={data.description.slice(0, 155).replace(/\n/g, ' ')} />
        <link rel="canonical" href={`https://www.woowoo.world/about/${portal}`} />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          "name": data.title,
          "description": data.description.replace(/\n/g, ' ').slice(0, 200),
          "url": data.href || `https://www.woowoo.world/about/${portal}`,
          "parentOrganization": {
            "@type": "Organization",
            "name": "WooWoo World",
            "url": "https://www.woowoo.world"
          }
        })}</script>
      </Helmet>
      <FloatingSacredGeometry />
      <Header />
      <div className="container mx-auto pt-24 pb-20 max-w-3xl relative z-10">
        <ScrollReveal>
          <Link to="/" className="text-primary text-sm hover:underline mb-6 inline-block">← Back to Home</Link>
          <h1 className="text-[clamp(2rem,7vw,3rem)] text-foreground mb-6">{data.title}</h1>
          {(() => {
            const configured = getPortalBadge(portal || "");
            const label = configured || data.badge || (!data.active ? "Coming Q2 2027" : "");
            return label ? (
              <span className="neon-sign text-lg font-semibold mb-6 inline-block">{label}</span>
            ) : null;
          })()}
        </ScrollReveal>

        <SacredDivider />

        {data.description.split("\n\n").map((p, i) => (
          <ScrollReveal key={i} delay={i * 0.1}>
            <p className="text-muted-foreground text-left mb-4">{p}</p>
          </ScrollReveal>
        ))}
        {data.active && data.href && (
          <ScrollReveal delay={0.3}>
            <Button variant="portal" className="mt-6" asChild>
              <a href={data.href} target="_blank" rel="noopener noreferrer">Get cracking</a>
            </Button>
          </ScrollReveal>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default AboutPortalPage;
