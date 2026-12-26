import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { forwardRef, type AnchorHTMLAttributes } from "react";

interface PortalCardProps {
  id: string;
  title: string;
  description: string;
  aboutHref: string;
  actionHref?: string;
  active: boolean;
  accentColor: "turquoise" | "yellow" | "green" | "purple";
  badge?: string;
  featured?: boolean;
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

const SealMark = () => (
  <div className="pointer-events-none absolute top-4 right-4 sm:top-5 sm:right-5 transition-transform duration-500 ease-out group-hover:rotate-[15deg]">
    <svg width="46" height="46" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="22" cy="22" r="20.5" fill="url(#seal-grad)" stroke="hsl(var(--gold-deep))" strokeWidth="1" />
      <circle cx="22" cy="22" r="15.5" fill="none" stroke="hsl(var(--purple))" strokeOpacity="0.3" strokeWidth="0.75" />
      <path
        d="M22 10.5 L24.3 18.4 L32.5 18.4 L25.9 23.3 L28.2 31.2 L22 26.3 L15.8 31.2 L18.1 23.3 L11.5 18.4 L19.7 18.4 Z"
        fill="hsl(var(--purple))"
        fillOpacity="0.55"
      />
      <defs>
        <linearGradient id="seal-grad" x1="0" y1="0" x2="44" y2="44" gradientUnits="userSpaceOnUse">
          <stop stopColor="hsl(var(--gold))" />
          <stop offset="1" stopColor="hsl(var(--gold-deep))" />
        </linearGradient>
      </defs>
    </svg>
  </div>
);

// A link that stays on the site for paths like "/page" and opens a new tab for full web addresses.
// It forwards className and ref so Button asChild can style it.
const PortalLink = forwardRef<HTMLAnchorElement, AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }>(
  ({ href, children, ...rest }, ref) =>
    /^https?:\/\//.test(href) ? (
      <a ref={ref} href={href} target="_blank" rel="noopener noreferrer" {...rest}>{children}</a>
    ) : (
      <Link ref={ref} to={href} {...rest}>{children}</Link>
    ),
);
PortalLink.displayName = "PortalLink";

const PortalCard = ({ id, title, description, aboutHref, actionHref, active, accentColor, badge, featured }: PortalCardProps) => {
  const badgeText = badge !== undefined ? badge : (!active ? "Coming Soon" : undefined);

  if (featured) {
    return (
      <motion.div
        variants={cardVariant}
        className="group relative rounded-2xl p-[1.5px] bg-gradient-to-br from-[hsl(var(--gold))] via-[hsl(var(--gold-deep))] to-[hsl(var(--olive))] shadow-[0_10px_30px_-8px_hsl(var(--purple)/0.5),0_0_0_1px_hsl(var(--gold)/0.2)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_45px_-10px_hsl(var(--purple)/0.6),0_0_34px_-6px_hsl(var(--gold)/0.55)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
      >
        <div className="relative overflow-hidden rounded-[15px] bg-gradient-to-b from-[hsl(var(--purple))] to-[hsl(272_58%_15%)] p-6 sm:p-8 flex flex-col gap-4 h-full">
          <div className="pointer-events-none absolute -top-12 -right-8 w-48 h-48 rounded-full bg-[radial-gradient(circle,hsl(var(--gold)/0.35),transparent_70%)] blur-2xl" />
          <SealMark />
          <span className="neon-sign relative z-10 text-[11px] sm:text-xs tracking-[0.2em] uppercase font-bold">
            Special Offer
          </span>
          <h3 className="relative z-10 text-xl sm:text-2xl font-bold text-[hsl(45_50%_97%)] pr-16 sm:pr-20">{title}</h3>
          <p className="relative z-10 text-[hsl(45_30%_88%/0.85)] text-sm flex-1">{description}</p>
          <div className="relative z-10 flex flex-wrap gap-3 mt-2">
            <Button
              variant="outline"
              asChild
              className="border-[hsl(var(--gold)/0.45)] bg-transparent text-[hsl(45_40%_94%)] hover:bg-[hsl(var(--gold)/0.12)] hover:border-[hsl(var(--gold)/0.7)] hover:-translate-y-0.5 focus-visible:ring-offset-[hsl(var(--purple))]"
            >
              <PortalLink href={aboutHref}>About</PortalLink>
            </Button>
            {active ? (
              <Button
                variant="portal"
                asChild
                className="bg-gradient-to-r from-[hsl(var(--gold))] to-[hsl(var(--gold-deep))] text-[hsl(var(--purple))] shadow-[0_8px_20px_-6px_hsl(var(--gold)/0.6)] hover:shadow-[0_12px_28px_-6px_hsl(var(--gold)/0.75)] hover:-translate-y-0.5 hover:brightness-105 focus-visible:ring-offset-[hsl(var(--purple))]"
              >
                <PortalLink href={actionHref || "#"}>
                  Get cracking
                </PortalLink>
              </Button>
            ) : (
              <Button variant="disabled" disabled>
                Get cracking
              </Button>
            )}
          </div>
          {actionHref === "/machine-checkout" && (
            <p className="relative z-10 text-xs text-[hsl(45_30%_88%/0.75)]">
              Questions?{" "}
              <a
                href="mailto:sales@woowoo.world?subject=WooWoo%20Machine%20enquiry"
                className="underline hover:text-[hsl(var(--gold))] transition-colors"
              >
                sales@woowoo.world
              </a>
            </p>
          )}
        </div>
      </motion.div>
    );
  }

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
          <PortalLink href={aboutHref}>About</PortalLink>
        </Button>
        {active ? (
          <Button variant="portal" asChild>
            <PortalLink href={actionHref || "#"}>
              Get cracking
            </PortalLink>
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
