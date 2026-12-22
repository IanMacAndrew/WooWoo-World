import { Helmet } from "react-helmet-async";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import PortalCard from "@/components/PortalCard";
import ServiceCard from "@/components/ServiceCard";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingSacredGeometry from "@/components/FloatingSacredGeometry";
import SacredDivider from "@/components/SacredDivider";
import ScrollReveal from "@/components/ScrollReveal";
import heroImage from "@/assets/hero-sacred-geometry.jpg";

const portals = [
  {
    id: "portal.ancient-wisdom",
    title: "Ancient Wisdom & HiTech Healing",
    description: "Non-Invasive Community-Based Happiness Hub combining Ancient Wisdom, Modern HiTech Equipment and an unconditional loving environment where advanced techniques, teaching and services combine to create miracles & wellbeing.",
    aboutHref: "/about/ancient-wisdom",
    actionHref: "https://ancientwisdom.asia",
    active: true,
    accentColor: "turquoise" as const,
  },
  {
    id: "portal.enterprise-wide-performance",
    title: "Buy A WooWoo Machine",
    description: "Join the Bio-Scalar Energy, Phase-Conjugated, Photonic Light Energetic Therapeutic revolution. Check out the testimonials to see some of the revolutionary results",
    aboutHref: "https://www.eesystem.com/eesystem-checkout?am_id=ianmacandrew3938",
    actionHref: "https://www.eesystem.com/eesystem-checkout?am_id=ianmacandrew3938",
    active: true,
    accentColor: "yellow" as const,
    badge: "",
    featured: true,
  },
  {
    id: "portal.woowoo-pbs",
    title: "WooWoo PBS",
    description: "We use exceptional, experienced business professionals with 20 to 45 years of experience in their individual fields to deliver tailored solutions for your business's transformation.",
    aboutHref: "/about/woowoo-services",
    actionHref: "https://woowooworld.co",
    active: true,
    accentColor: "green" as const,
    badge: "",
  },
];

const services = [
  {
    title: "Consulting",
    description: "Your Life. Your Rules. Serious Fun. Nobody need be mediocre — everyone has the capacity for extra-ordinary. This is what we bring to your business' & life.",
    aboutHref: "/services/consulting",
    actionHref: "/enquiry/consulting",
    active: true,
    accentColor: "turquoise" as const,
  },
  {
    title: "Training",
    description: 'Corporate Training on the WooWoo Way, including "Optimized Life Experience", "Determining Outcomes", "Radical Cohesion" and "Not Giving a Flying #$?! Sausage".',
    aboutHref: "/services/training",
    actionHref: "/enquiry/training",
    active: true,
    accentColor: "purple" as const,
  },
  {
    title: "Investors",
    description: "As a start-up we are looking for investors that are aligned with our purpose.",
    aboutHref: "/services/investors",
    actionHref: "/investors",
    active: true,
    accentColor: "blue" as const,
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const serviceContainerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const Index = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [0.2, 0]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const textScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);

  return (
    <div className="min-h-screen bg-background relative">
      <Helmet>
        <title>WooWoo World — Love Living Life? Ancient Wisdom & Modern Healing</title>
        <meta name="description" content="WooWoo World connects you with ancient wisdom, hi-tech healing, conscious wealth, and extraordinary living. Explore portals for consulting and training." />
        <link rel="canonical" href="https://www.woowoo.world" />
      </Helmet>
      <FloatingSacredGeometry />
      <Header />

      {/* Hero with parallax */}
      <section ref={heroRef} className="relative min-h-[85svh] sm:min-h-[80svh] grid place-content-center text-center pt-20 sm:pt-16 pb-12 overflow-hidden">
        <motion.div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${heroImage})`,
            y: heroY,
            opacity: heroOpacity,
            scale: 1.1,
          }}
        />
        {/* Sacred geometry overlay */}
        <div className="absolute inset-0 sacred-geometry-bg opacity-60" />
        
        <motion.div className="relative z-10 px-4 sm:px-6 w-full max-w-5xl mx-auto" style={{ y: textY, scale: textScale }}>
          <motion.h1
            className="text-[clamp(2.25rem,10vw,5.5rem)] font-bold text-olive leading-[1.05] mb-4 drop-shadow-[0_2px_12px_hsl(var(--gold)/0.35)] break-words"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          >
            WooWoo<span className="text-gold"> World</span>
          </motion.h1>
          <motion.p
            className="text-[clamp(1.5rem,7vw,3.5rem)] text-sapphire font-light mx-auto uppercase tracking-wide leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
          >
            LOVE LIVING LIFE?
          </motion.p>
          <motion.p
            className="text-[clamp(1rem,3vw,1.5rem)] text-brown font-light mx-auto mt-4 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
          >
            Get Busy Doing<br />
            Or Waste Time Trying
          </motion.p>
          <motion.div
            className="mt-8 sm:mt-10 flex justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <a
              href="#portals"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-olive text-primary-foreground px-6 sm:px-8 py-3 min-h-11 text-sm sm:text-base font-semibold shadow-[0_8px_24px_-8px_hsl(var(--olive)/0.55)] ring-1 ring-gold/40 hover:bg-olive/90 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_-8px_hsl(var(--gold)/0.6)] focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-background transition-all duration-200"
            >
              Explore the Portals
            </a>
          </motion.div>
        </motion.div>
      </section>

      <SacredDivider />

      {/* Transformation Portals */}
      <section id="portals" className="container mx-auto px-4 sm:px-6 pb-16 relative z-10 scroll-mt-24">
        <ScrollReveal>
          <h2 className="text-[clamp(1.75rem,6vw,3rem)] text-center text-foreground mb-8 sm:mb-12">
            Transformation Portals
          </h2>
        </ScrollReveal>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {portals.map((p) => (
            <PortalCard key={p.title} {...p} />
          ))}
        </motion.div>
      </section>

      <SacredDivider />

      {/* More WooWoo Services */}
      <section className="container mx-auto px-4 sm:px-6 pb-20 relative z-10">
        <ScrollReveal>
          <h2 className="text-[clamp(1.5rem,5vw,2.25rem)] text-center text-foreground mb-8 sm:mb-10">
            More Wonderful WooWoo Services
          </h2>
        </ScrollReveal>
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5"
          variants={serviceContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {services.map((s) => (
            <ServiceCard key={s.title} {...s} />
          ))}
        </motion.div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
