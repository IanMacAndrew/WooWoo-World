import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

interface PortalCardProps {
  title: string;
  description: string;
  aboutHref: string;
  actionHref?: string;
  active: boolean;
  accentColor: "turquoise" | "yellow" | "green" | "purple";
  badge?: string;
}

const accentMap = {
  turquoise: "border-t-primary",
  yellow: "border-t-accent",
  green: "border-t-green",
  purple: "border-t-purple",
};

const cardVariant = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3, ease: "easeOut" as const } },
};

const PortalCard = ({ title, description, aboutHref, actionHref, active, accentColor, badge }: PortalCardProps) => {
  const badgeText = badge !== undefined ? badge : (!active ? "Coming Soon" : undefined);
  return (
    <motion.div
      variants={cardVariant}
      className={`relative bg-card rounded-2xl p-6 sm:p-8 flex flex-col gap-4 border border-border border-t-2 ${accentMap[accentColor]} shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-1px_rgba(0,0,0,0.06)] hover:shadow-[0_0_0_1px_hsl(var(--gold)/0.5),0_10px_15px_-3px_rgba(0,0,0,0.1)] hover:-translate-y-1 transition-all duration-200`}
    >
      {badgeText && (
        <div className="absolute top-3 right-3 sm:top-4 sm:right-4 max-w-[55%] text-right">
          <span className="neon-sign text-xs sm:text-sm font-semibold whitespace-nowrap">{badgeText}</span>
        </div>
      )}
      <h3 className="text-lg sm:text-xl font-semibold text-foreground pr-24 sm:pr-28">{title}</h3>
      <p className="text-muted-foreground text-sm flex-1">{description}</p>
      <div className="flex flex-wrap gap-3 mt-2">
        <Button variant="portalOutline" asChild>
          <Link to={aboutHref}>About</Link>
        </Button>
        {active ? (
          <Button variant="portal" asChild>
            <a href={actionHref} target="_blank" rel="noopener noreferrer">
              Get cracking
            </a>
          </Button>
        ) : (
          <Button variant="disabled" disabled>
            Get cracking
          </Button>
        )}
      </div>
    </motion.div>
  );
};

export default PortalCard;
