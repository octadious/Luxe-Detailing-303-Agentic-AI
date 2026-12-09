/**
 * Central site configuration.
 *
 * This intentionally contains no invented business content (pricing,
 * claims, contact details) — only structural values and known facts
 * (name, location, positioning) confirmed in docs/design-brief.md.
 */
export const siteConfig = {
  name: "Luxe Detailing 303",
  description:
    "Luxe Detailing 303 provides premium mobile auto detailing in Denver, Colorado.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
} as const;

export type NavItem = {
  label: string;
  href: string;
};

/**
 * Primary navigation. Service/Ceramic Coating/Gallery point to in-page
 * sections on the homepage shell; Estimate and Contact are real routes.
 */
export const primaryNav: NavItem[] = [
  { label: "Services", href: "#services" },
  { label: "Ceramic Coating", href: "#ceramic-coating" },
  { label: "Gallery", href: "#gallery" },
  { label: "Get an Estimate", href: "/estimate" },
  { label: "Contact", href: "/contact" },
];

/**
 * Decided CTA copy (docs/design-brief.md, "Decisions locked for v1").
 * Primary now routes to the real estimate configurator; "Book a Detail"
 * is CTA copy only until a real booking system exists, so it still
 * routes to the contact page.
 */
export const cta = {
  primary: { label: "Get Your Instant Estimate", href: "/estimate" },
  secondary: { label: "Book a Detail", href: "/contact" },
} as const;
