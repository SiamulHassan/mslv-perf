export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterSection {
  title: string;
  links: FooterLink[];
}

export const footerSections: FooterSection[] = [
  {
    title: "OUR COMPANY",
    links: [
      { label: "FAQs", href: "/faqs" },
      { label: "Portfolio", href: "/portfolio" },
      { label: "About Us", href: "/about" },
      { label: "Contact Us", href: "/contact" },
      { label: "Our Sitemap", href: "/sitemap" },
      { label: "Store Location", href: "/store" },
    ],
  },
  {
    title: "OUR POLICY",
    links: [
      { label: "How To Order", href: "/how-to-order" },
      { label: "Buying Policy", href: "/buying-policy" },
      { label: "Security Policy", href: "/security-policy" },
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms" },
      { label: "Refund & Returns Policy", href: "/refund-returns" },
    ],
  },
  {
    title: "SOCIAL LINKS",
    links: [
      { label: "Facebook", href: "https://facebook.com" },
      { label: "Youtube", href: "https://youtube.com" },
      { label: "Tiktok", href: "https://tiktok.com" },
      { label: "LinkedIn", href: "https://linkedin.com" },
      { label: "Instagram", href: "https://instagram.com" },
      { label: "Threads", href: "https://threads.net" },
    ],
  },
  {
    title: "USEFUL LINKS",
    links: [
      { label: "Bulk Order", href: "/bulk-order" },
      { label: "Business With Us", href: "/business" },
      { label: "Be a Wholeseller", href: "/wholeseller" },
      { label: "Latest News", href: "/news" },
      { label: "Share Your Idea", href: "/share-idea" },
      { label: "Career", href: "/career" },
    ],
  },
];

export const footerApps = [
  { label: "App Store", img: "/appstore.png", href: "#" },
  { label: "Google Play", img: "/googleplay.png", href: "#" },
];

export const footerPayments = [
  "/bkash.png",
  "/nagad.png",
  "/rocket.png",
  "/visa.png",
  "/mastercard.png",
];

export const footerShippings = [
  "/pathao.png",
  "/redx.png",
  "/steadfast.png",
  "/sundarban.png",
];