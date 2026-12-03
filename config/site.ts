
type SiteContact = {
  email: string;
  phone: string;
  whatsapp: string;
  address: string;
};

type SiteSocial = {
  facebook: string;
  linkedin: string;
  instagram: string;
};

const contactDetails: SiteContact = {
  email: "",
  phone: "",
  whatsapp: "",
  address: "",
};

const socialLinks: SiteSocial = {
  facebook: "",
  linkedin: "",
  instagram: "",
};

export const siteConfig = {
  name: "MOVEERA Limited",
  shortName: "MOVEERA",
  tagline: "Moving Business Beyond Borders.",
  description:
    "Logistics and transportation solutions connecting China and Bangladesh.",

  // Replace with the client's actual domain before launch.
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://moveera.com",

  brand: {
    navy: "#153B56",
    gold: "#B99559",
    charcoal: "#263746",
    light: "#F4F6F8",
  },

  contact: contactDetails,

  social: socialLinks,
} as const;

export const navigationLinks = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "About Us",
    href: "/about",
  },
  {
    label: "Services",
    href: "/services",
  },
  {
    label: "How It Works",
    href: "/how-it-works",
  },
  {
    label: "Gallery",
    href: "/gallery",
  },
  {
    label: "Contact",
    href: "/contact",
  },
] as const;

export const primaryCTA = {
  label: "Request a Quote",
  href: "/request-a-quote",
} as const;
