export type NavLink = { href: string; label: string };

/** The five links in the header, as drawn in the wireframes. */
export const primaryNav: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/pilot", label: "Pilot" },
  { href: "/green-school", label: "Green School" },
  { href: "/vision-2047", label: "Vision 2047" },
];

/** Shown in the phone menu and the footer. */
export const moreNav: NavLink[] = [
  { href: "/impact", label: "Impact" },
  { href: "/green-gang", label: "The Green Gang" },
  { href: "/contact", label: "Contact and FAQs" },
];

/** Shown as a button in the header. */
export const joinLink: NavLink = { href: "/join", label: "Join us" };

export const legalNav: NavLink[] = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/cookies", label: "Cookies" },
];

/** Every page, in sitemap order. */
export const allPages: NavLink[] = [...primaryNav, ...moreNav, joinLink, ...legalNav];
