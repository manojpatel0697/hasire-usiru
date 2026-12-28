// SITE_URL wins. Without it, Vercel supplies the live address, so previews and the sitemap still work.
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const url = process.env.SITE_URL || (vercel ? `https://${vercel}` : "https://hasireusiru.life");

export const site = {
  name: "Hasire Usiru",
  kannada: "ಹಸಿರೇ ಉಸಿರು",
  url: url.replace(/\/$/, ""),
  email: "ab@vanaprastha.life",
  description:
    "Hasire Usiru is the philosophy behind The Green Gang, a youth-led movement by Curly Gurly to turn schools into places that grow food, save water and recover waste.",
};

/** The five links in the header, as drawn in the wireframes. */
export const primaryNav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/pilot", label: "Pilot" },
  { href: "/green-school", label: "Green School" },
  { href: "/vision-2047", label: "Vision 2047" },
];

export const moreNav = [
  { href: "/impact", label: "Impact" },
  { href: "/green-gang", label: "The Green Gang" },
  { href: "/contact", label: "Contact and FAQs" },
];

export const legalNav = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/cookies", label: "Cookies" },
];

export const enquiryTopics = [
  "Bring the Green School to our campus",
  "Volunteer, mentor or share expertise",
  "Press or speaking",
  "Privacy or data request",
  "Something else",
] as const;
