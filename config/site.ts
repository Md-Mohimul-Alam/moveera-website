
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
  email: "info@moveerabd.com",
  phone: "01864-210111",
  whatsapp: "",
  address:
    "House 04, Road 12, Nijunja 2, Dhaka, Dhaka, Bangladesh",
};

const socialLinks: SiteSocial = {
  facebook:
    "https://www.facebook.com/share/1MbmuWYLz2/?mibextid=wwXIfr",
  linkedin: "",
  instagram: "",
};

export const siteConfig = {
  name: "MOVEERA Limited",
  shortName: "MOVEERA",
  tagline: "Moving Business Beyond Borders.",
  description:
    "Logistics and transportation solutions connecting China and Bangladesh.",

  url: process.env.NEXT_PUBLIC_SITE_URL || "https://moveerabd.com",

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
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
] as const;

export const trackingLink = {
  label: "Track Shipment",
  href: "/track-shipment",
} as const;

export const primaryCTA = {
  label: "Request a Quote",
  href: "/request-a-quote",
} as const;
