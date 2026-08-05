/**
 * Portal "Coming soon" badge config.
 *
 * Toggle `show: true/false` to display or hide the badge on the matching
 * portal card (homepage + /about/:portal page). `label` controls the
 * text shown inside the neon-sign badge.
 *
 * Keys match the portal slug used in `aboutHref` / `useParams().portal`.
 */
export type PortalBadgeConfig = {
  show: boolean;
  label: string;
};

export const portalBadges: Record<string, PortalBadgeConfig> = {
  "woowoo-wealth": {
    show: false,
    label: "Coming Q3 2026",
  },
  "woowoo-living": {
    show: true,
    label: "Coming Soon",
  },
};

/**
 * Returns the badge label to display, or an empty string to explicitly hide
 * the badge (PortalCard treats an empty string as "no badge", whereas
 * `undefined` would fall back to the default "Coming Soon" text).
 */
export const getPortalBadge = (slug: string): string => {
  const cfg = portalBadges[slug];
  return cfg?.show ? cfg.label : "";
};