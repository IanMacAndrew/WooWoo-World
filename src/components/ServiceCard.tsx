import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

interface ServiceCardProps {
  title: string;
  description: string;
  aboutHref: string;
  actionHref?: string;
  active: boolean;
  accentColor: "turquoise" | "yellow" | "green" | "purple" | "blue" | "orange";
  badge?: string;
  singleCtaLabel?: string;
}

const accentMap = {
  turquoise: "border-t-primary",
  yellow: "border-t-accent",
  green: "border-t-green",
  purple: "border-t-purple",
  blue: "border-t-blue-500",
  orange: "border-t-orange-500",
};

const cardVariant = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3, ease: "easeOut" as const } },
};

const ServiceCard = ({ title, description, aboutHref, actionHref, active, accentColor, badge, singleCtaLabel }: ServiceCardProps) => {
  return (
    <motion.div
      variants={cardVariant}
      className={`relative bg-card rounded-2xl p-5 flex flex-col gap-3 border border-border border-t-2 ${accentMap[accentColor]} shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-1px_rgba(0,0,0,0.06)] hover:shadow-[0_0_0_1px_hsl(175_80%_40%/0.5),0_10px_15px_-3px_rgba(0,0,0,0.1)] hover:-translate-y-1 transition-all duration-200`}
    >
      {badge && (
        <div className="absolute top-3 right-3">
          <span className="neon-sign text-xs font-semibold">{badge}</span>
        </div>
      )}
      <h3 className="text-base font-semibold text-foreground">{title}</h3>
      <p className="text-muted-foreground text-xs flex-1 line-clamp-3">{description}</p>
      {singleCtaLabel ? (
        <div className="mt-1">
          <Link
            to={actionHref || aboutHref}
            className="inline-flex w-full items-center justify-center rounded-md bg-olive text-primary-foreground px-3 py-2 h-9 text-sm font-semibold ring-1 ring-gold/40 shadow-[0_6px_18px_-6px_hsl(var(--olive)/0.55)] hover:bg-olive/90 hover:-translate-y-0.5 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            {singleCtaLabel}
          </Link>
        </div>
      ) : (
      <div className="flex gap-2 mt-1">
        <Button variant="portalOutline" size="sm" asChild>
          <Link to={aboutHref}>About</Link>
        </Button>
        {active ? (
          <Button variant="portal" size="sm" asChild>
            {actionHref?.startsWith("http") ? (
              <a href={actionHref} target="_blank" rel="noopener noreferrer">Get cracking</a>
            ) : (
              <Link to={actionHref || "#"}>Get cracking</Link>
            )}
          </Button>
        ) : (
          <Button variant="disabled" size="sm" disabled>
            Get cracking
          </Button>
        )}
      </div>
      )}
    </motion.div>
  );
};

export default ServiceCard;
