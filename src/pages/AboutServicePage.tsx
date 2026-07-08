import { Helmet } from "react-helmet-async";
import { useParams, Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingSacredGeometry from "@/components/FloatingSacredGeometry";
import ScrollReveal from "@/components/ScrollReveal";
import SacredDivider from "@/components/SacredDivider";
import { Button } from "@/components/ui/button";

const serviceData: Record<string, { title: string; sections: string[]; active: boolean; badge?: string }> = {
  consulting: {
    title: "Consulting",
    sections: [
      "We Are Committed to You. ONLY You & Your Vision. Our conscious expert co-creators refine outcomes with you to ensure unparalleled success.",
      "Our Approach:",
      "Detailed Requirement Study: We listen deeply, map and determine your outcomes aligned with your personal or corporate vision, before a single thought creates.",
      "Create: Our conscious co-creators craft bold, original master works with you — designed to deliver exceptional results.",
      "Agree Final Solution: We collaborate with you to align every detail, ensuring the solution exceeds expectations before we proceed.",
      "Refine: Precision polish. Every element is stress-tested and elevated until excellence is the only outcome.",
      "Launch: Confident deployment backed by rigorous QA — now we can loop back to make it even better.",
      "All monitored via a continuous collaborative feedback loop to check actual outcome vs planned outcomes. Corrective actions if necessary.",
    ],
    active: true,
  },
  training: {
    title: "Training",
    sections: [
      "Optimized Life Experience\nForget settling. We help you engineer a life so dialled-in that Monday mornings feel like Saturday nights — minus the hangover and questionable decisions.\n\n\"Drama-free since whenever we showed up\"",
      "Determining Outcomes\nStop hoping things turn out and start knowing they've already happened. Our \"re-framing-works\" turn wishful thinking into concrete creations — reliably, repeatedly, and without any wooly woo-woo fluff.\n\n\"Luck is for amateurs\"",
      "Radical Cohesion\nAlignment isn't just a buzzword we throw around at retreats. It's the operating system for people who actually want their relationships, teams, and life to function without drama.\n\n\"Because 'fine' is not a life strategy\"",
      "Not Giving a Flying #$?! Sausage\nThe ultimate \"loving living life\" advantage. When you start thinking only in terms of what you actually want — no don'ts, only you doing the do's. You'll begin to understand just how powerful you are.\n\n\"Sausages: zero. Results: infinite.\"",
    ],
    active: true,
  },
  investors: {
    title: "Investors",
    sections: ["As a start-up we are looking for investors that are aligned with our purpose."],
    active: true,
  },
};

const AboutServicePage = () => {
  const { service } = useParams<{ service: string }>();
  const data = serviceData[service || ""];

  if (!data) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto pt-24 text-center">
          <h1 className="text-2xl text-foreground">Service not found</h1>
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
        <meta name="description" content={data.sections[0].slice(0, 155)} />
        <link rel="canonical" href={`https://www.woowoo.world/services/${service}`} />
      </Helmet>
      <FloatingSacredGeometry />
      <Header />
      <div className="container mx-auto pt-24 pb-20 max-w-3xl relative z-10">
        <ScrollReveal>
          <Link to="/" className="text-primary text-sm hover:underline mb-6 inline-block">← Back to Home</Link>
          <h1 className="text-[clamp(2rem,7vw,3rem)] text-foreground mb-6">{data.title}</h1>
          {data.badge && <span className="neon-sign text-lg font-semibold mb-6 inline-block">{data.badge}</span>}
        </ScrollReveal>

        <SacredDivider />

        {data.sections.map((section, i) => (
          <ScrollReveal key={i} delay={i * 0.1}>
            {section.split("\n\n").map((p, j) => (
              <p key={j} className="text-muted-foreground text-left mb-4 whitespace-pre-line">{p}</p>
            ))}
          </ScrollReveal>
        ))}

        {data.active && (
          <ScrollReveal delay={0.3}>
            <Button variant="portal" className="mt-6" asChild>
              <Link to={`/enquiry/${service}`}>Get cracking</Link>
            </Button>
          </ScrollReveal>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default AboutServicePage;
