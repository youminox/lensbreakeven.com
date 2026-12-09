export const SITE_NAME = "LensBreakeven";
export const SITE_DOMAIN = "lensbreakeven.com";
export const SITE_URL = "https://lensbreakeven.com";
export const SITE_EMAIL = "info@charlielingan.com";
export const SITE_OWNER = "CARLOS LINGAN BORJA";
export const SITE_LOCATION = "Lima, Peru";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";

export interface ClusterMeta {
  slug: string;
  name: string;
  shortName: string;
  eyebrow: string;
  description: string;
}

export const CLUSTERS: ClusterMeta[] = [
  {
    slug: "wedding-lenses",
    name: "Wedding & Event Photography Lenses",
    shortName: "Wedding Lenses",
    eyebrow: "Events & Low Light",
    description:
      "Fast f/1.4 primes and f/2.8 zooms for ceremonies, receptions, and low-light venues—with real US rental vs. ownership break-even math.",
  },
  {
    slug: "portrait-lenses",
    name: "Portrait, Headshot & Fashion Lenses",
    shortName: "Portrait Lenses",
    eyebrow: "Bokeh & Flattery",
    description:
      "50mm, 85mm, 105mm, and 135mm portrait glass compared by skin-tone rendering, autofocus speed, studio vs. outdoor versatility, and resale retention.",
  },
  {
    slug: "product-macro-lenses",
    name: "Product, Food & Macro Lenses",
    shortName: "Product & Macro",
    eyebrow: "Commercial Studio",
    description:
      "1:1 macro lenses, tabletop product zooms, and tilt-shift optics for e-commerce, jewelry, food photography, and commercial retainers.",
  },
  {
    slug: "sony-e-mount",
    name: "Sony E-Mount Full-Frame & APS-C Lenses",
    shortName: "Sony E-Mount",
    eyebrow: "Alpha Ecosystem",
    description:
      "Sony G Master vs. Sigma Art vs. Tamron G2 lenses for A7 IV, A7R V, A9 III, A1, and A6700—evaluated by cost per shoot and resale value.",
  },
  {
    slug: "canon-rf-mount",
    name: "Canon RF, RF-S & EF Adapted Lenses",
    shortName: "Canon RF-Mount",
    eyebrow: "EOS R Ecosystem",
    description:
      "Canon RF L-Series zooms and primes vs. EF glass on Control Ring adapters for R5, R6 Mark II, R8, and R7 photographers.",
  },
  {
    slug: "nikon-z-mount",
    name: "Nikon Z S-Line & FTZ Adapted Lenses",
    shortName: "Nikon Z-Mount",
    eyebrow: "Z System Glass",
    description:
      "Nikon Z S-Line optics, Tamron/Sigma Z-mount alternatives, and F-mount classics via FTZ II for Z8, Z6 III, Zf, and Z50 II shooters.",
  },
  {
    slug: "fuji-mft-l-mount",
    name: "Fujifilm X/GFX, Micro Four Thirds & L-Mount",
    shortName: "Fuji, MFT & L-Mount",
    eyebrow: "Hybrid & Medium Format",
    description:
      "Fujifilm XF & GFX medium-format lenses, OM System/Panasonic MFT travel glass, and Leica/Sigma/Lumix L-Mount cinema-hybrid optics.",
  },
  {
    slug: "wide-architecture-real-estate",
    name: "Wide-Angle, Real Estate & Astro Lenses",
    shortName: "Wide & Real Estate",
    eyebrow: "Interiors & Landscapes",
    description:
      "12-24mm, 14-24mm, and 16-35mm ultra-wide zooms plus rectilinear primes for architectural interiors, real estate retainers, and Milky Way shoots.",
  },
  {
    slug: "telephoto-sports-wildlife",
    name: "Telephoto, Sports & Wildlife Lenses",
    shortName: "Telephoto & Sports",
    eyebrow: "Long Reach",
    description:
      "70-200mm f/2.8, 100-400mm, 150-600mm, and 200-600mm super-telephotos where high retail prices make rent-vs-buy math critical.",
  },
  {
    slug: "rent-vs-buy-used-guides",
    name: "Rent vs. Buy Math & Used Lens Inspection",
    shortName: "Rent vs. Buy & Used",
    eyebrow: "Gear Economics",
    description:
      "How to calculate lens cost per shoot, estimate 3-year resale value, inspect used optics, and protect gear with UV/ND filters and dry cabinets.",
  },
];

export const CLUSTER_MAP = Object.fromEntries(CLUSTERS.map((c) => [c.slug, c]));

export const organizationLd = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#org`,
  name: SITE_DOMAIN,
  url: `${SITE_URL}/`,
  email: SITE_EMAIL,
  founder: { "@id": `${SITE_URL}/#owner` },
};

export const personLd = {
  "@type": "Person",
  "@id": `${SITE_URL}/#owner`,
  name: SITE_OWNER,
  homeLocation: { "@type": "Place", name: SITE_LOCATION },
  email: SITE_EMAIL,
};
