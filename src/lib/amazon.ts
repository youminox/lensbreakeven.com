export const AMAZON_TAG_US = "lensbreakeven-20";
export const AMAZON_TAG_ES = "lensbreakeven-21";

export type AmazonStoreRegion = "US" | "ES";

export type LensProductCategory =
  | "wedding"
  | "portrait"
  | "macro"
  | "sony"
  | "canon"
  | "nikon"
  | "fuji"
  | "wide"
  | "telephoto"
  | "accessory";

export interface AmazonProductRecommendation {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  specs: string[];
  priceEstimateUS: string;
  categoryType: LensProductCategory;
  asinUS?: string;
  asinES?: string;
  queryUS: string;
  queryES: string;
  ctaLabel: string;
}

/**
 * Generates an official Amazon Affiliate URL with regional store routing:
 * - USA & Americas (default SSR): amazon.com with tag=lensbreakeven-20
 * - Spain & Europe: amazon.es with tag=lensbreakeven-21
 */
export function buildAmazonUrl(
  product: Pick<AmazonProductRecommendation, "asinUS" | "asinES" | "queryUS" | "queryES">,
  region: AmazonStoreRegion
): string {
  if (region === "ES") {
    if (product.asinES) {
      return `https://www.amazon.es/dp/${product.asinES}?tag=${AMAZON_TAG_ES}`;
    }
    return `https://www.amazon.es/s?k=${encodeURIComponent(product.queryES)}&tag=${AMAZON_TAG_ES}`;
  }
  if (product.asinUS) {
    return `https://www.amazon.com/dp/${product.asinUS}?tag=${AMAZON_TAG_US}`;
  }
  return `https://www.amazon.com/s?k=${encodeURIComponent(product.queryUS)}&tag=${AMAZON_TAG_US}`;
}

export function buildDynamicAmazonSearchUrl(
  queryUS: string,
  queryES: string | undefined,
  region: AmazonStoreRegion
): string {
  if (region === "ES") {
    return `https://www.amazon.es/s?k=${encodeURIComponent(queryES || queryUS)}&tag=${AMAZON_TAG_ES}`;
  }
  return `https://www.amazon.com/s?k=${encodeURIComponent(queryUS)}&tag=${AMAZON_TAG_US}`;
}

export function detectUserAmazonRegion(): AmazonStoreRegion {
  if (typeof window === "undefined") {
    return "US";
  }
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const lang = (navigator.language || "").toLowerCase();
    if (
      tz === "Europe/Madrid" ||
      tz === "Atlantic/Canary" ||
      tz === "Europe/Ceuta" ||
      lang === "es-es" ||
      tz.startsWith("Europe/")
    ) {
      return "ES";
    }
    return "US";
  } catch {
    return "US";
  }
}

export const LENS_CATALOG: Record<string, AmazonProductRecommendation> = {
  SONY_24_70_GM2: {
    id: "sony-24-70-gm2",
    badge: "Wedding & Event Workhorse",
    title: "Sony FE 24-70mm f/2.8 GM II Standard Zoom Lens",
    subtitle: "Lightweight 695g flagship standard zoom with 4 XD Linear motors and high US resale retention (~76% after 3 years).",
    specs: ["24-70mm f/2.8 constant aperture", "82mm filter thread, 24.5 oz (695g)", "Typical break-even: 14–18 shoots vs. renting"],
    priceEstimateUS: "$2,198–$2,298",
    categoryType: "sony",
    queryUS: "Sony FE 24-70mm f2.8 GM II lens",
    queryES: "Sony FE 24-70mm f2.8 GM II objetivo",
    ctaLabel: "Check Price on Amazon",
  },
  SIGMA_85_14_DG_DN: {
    id: "sigma-85-14-dg-dn",
    badge: "Best Value Portrait Prime",
    title: "Sigma 85mm f/1.4 DG DN Art Lens (Sony E / L-Mount)",
    subtitle: "Razor-sharp portrait rendering at half the price of OEM 85mm f/1.2 glass, breaking even in under 10 paid sessions.",
    specs: ["85mm f/1.4 Art optics, 11-blade diaphragm", "77mm filter thread, 22.2 oz (630g)", "Typical break-even: 8–11 portrait shoots"],
    priceEstimateUS: "$1,099–$1,199",
    categoryType: "portrait",
    queryUS: "Sigma 85mm f1.4 DG DN Art lens",
    queryES: "Sigma 85mm f1.4 DG DN Art objetivo",
    ctaLabel: "Check Portrait Lens Price",
  },
  CANON_RF_70_200_28L: {
    id: "canon-rf-70-200-28l",
    badge: "Compact Telephoto Favorite",
    title: "Canon RF 70-200mm f/2.8L IS USM Telephoto Zoom",
    subtitle: "Retractable barrel design with 5-stop IS for weddings, indoor sports, and compressed outdoor portraits.",
    specs: ["70-200mm f/2.8L, Dual Nano USM", "77mm filter thread, 37.7 oz (1070g)", "Typical break-even: 15–19 weekend rentals"],
    priceEstimateUS: "$2,599–$2,799",
    categoryType: "canon",
    queryUS: "Canon RF 70-200mm f2.8L IS USM lens",
    queryES: "Canon RF 70-200mm f2.8L IS USM objetivo",
    ctaLabel: "View Canon RF Price",
  },
  NIKON_Z_50_18S: {
    id: "nikon-z-50-18s",
    badge: "Highest ROI Prime",
    title: "Nikon NIKKOR Z 50mm f/1.8 S Standard Prime",
    subtitle: "Edge-to-edge sharpness wide open at f/1.8; breaks even after just 4–6 weekend rentals compared to shipping + insurance.",
    specs: ["50mm f/1.8 S-Line weather-sealed", "62mm filter thread, 14.7 oz (415g)", "Typical break-even: 4–6 shoots"],
    priceEstimateUS: "$526–$626",
    categoryType: "nikon",
    queryUS: "Nikon NIKKOR Z 50mm f1.8 S lens",
    queryES: "Nikon NIKKOR Z 50mm f1.8 S objetivo",
    ctaLabel: "Check Nikon Z Price",
  },
  TAMRON_28_75_G2: {
    id: "tamron-28-75-g2",
    badge: "Budget Wedding & Event Pick",
    title: "Tamron 28-75mm f/2.8 Di III VXD G2 Lens",
    subtitle: "Delivers 90% of flagship f/2.8 zoom sharpness at under $900, slashing break-even time for growing wedding photographers.",
    specs: ["28-75mm f/2.8 VXD linear autofocus", "67mm filter thread, 19.0 oz (540g)", "Typical break-even: 7–9 shoots"],
    priceEstimateUS: "$799–$899",
    categoryType: "wedding",
    queryUS: "Tamron 28-75mm f2.8 Di III VXD G2 lens",
    queryES: "Tamron 28-75mm f2.8 Di III VXD G2 objetivo",
    ctaLabel: "Compare G2 Pricing",
  },
  SONY_90_MACRO: {
    id: "sony-90-macro",
    badge: "Commercial Product & Ring Shot",
    title: "Sony FE 90mm f/2.8 Macro G OSS Lens",
    subtitle: "True 1:1 magnification with push-pull manual focus clutch for jewelry, cosmetics, food, and wedding detail shots.",
    specs: ["1:1 magnification, 11-inch min focus", "62mm filter thread, Optical SteadyShot", "Typical break-even: 9–12 commercial shoots"],
    priceEstimateUS: "$998–$1,098",
    categoryType: "macro",
    queryUS: "Sony FE 90mm f2.8 Macro G OSS lens",
    queryES: "Sony FE 90mm f2.8 Macro G OSS objetivo",
    ctaLabel: "Check Macro Lens Price",
  },
  SIGMA_14_24_28: {
    id: "sigma-14-24-28",
    badge: "Real Estate & Astro Standard",
    title: "Sigma 14-24mm f/2.8 DG DN Art Ultra-Wide Zoom",
    subtitle: "Low-distortion ultra-wide zoom built for architectural interiors, real estate retainers, and night-sky photography.",
    specs: ["14-24mm f/2.8 rectilinear optics", "Rear filter holder, 28.0 oz (795g)", "Typical break-even: 10–13 shoots"],
    priceEstimateUS: "$1,299–$1,399",
    categoryType: "wide",
    queryUS: "Sigma 14-24mm f2.8 DG DN Art lens",
    queryES: "Sigma 14-24mm f2.8 DG DN Art objetivo",
    ctaLabel: "View Ultra-Wide Price",
  },
  SONY_200_600_G: {
    id: "sony-200-600-g",
    badge: "Sports & Wildlife Rental vs. Buy",
    title: "Sony FE 200-600mm f/5.6-6.3 G OSS Super-Telephoto",
    subtitle: "Internal-zoom wildlife and field-sports workhorse—rent for occasional trips, buy if you shoot 12+ weekends a year.",
    specs: ["200-600mm internal zoom, OSS", "95mm filter thread, 74.6 oz (2115g)", "Typical break-even: 11–14 weekend rentals"],
    priceEstimateUS: "$1,898–$1,998",
    categoryType: "telephoto",
    queryUS: "Sony FE 200-600mm f5.6-6.3 G OSS lens",
    queryES: "Sony FE 200-600mm f5.6-6.3 G OSS objetivo",
    ctaLabel: "Check Telephoto Price",
  },
  FUJI_16_55_28: {
    id: "fuji-16-55-28",
    badge: "Fujifilm X-Mount Pro Zoom",
    title: "Fujifilm XF 16-55mm f/2.8 R LM WR II Lens",
    subtitle: "24-84mm full-frame equivalent workhorse zoom for Fujifilm X-T5 and X-H2 hybrid event shooters.",
    specs: ["16-55mm f/2.8 weather-resistant", "72mm filter thread, linear AF motor", "Typical break-even: 9–12 shoots"],
    priceEstimateUS: "$1,199",
    categoryType: "fuji",
    queryUS: "Fujifilm XF 16-55mm f2.8 R LM WR lens",
    queryES: "Fujifilm XF 16-55mm f2.8 R LM WR objetivo",
    ctaLabel: "Check Fujifilm Price",
  },
  LENS_PROTECTION_KIT: {
    id: "lens-protection-kit",
    badge: "Protect Resale Value",
    title: "B+W 77mm Master Clear MRC Nano Filter + Giottos Rocket Blower",
    subtitle: "Keeping front elements scratch-free and dust-free preserves an extra 10%–15% on used resale value.",
    specs: ["Schott glass, multi-resistant coating", "Zero-contact dust blower + lens pen", "Pays for itself on first lens resale"],
    priceEstimateUS: "$58–$79",
    categoryType: "accessory",
    queryUS: "B+W 77mm clear MRC nano filter Giottos rocket air blaster",
    queryES: "filtro protector B+W 77mm MRC nano pera aire",
    ctaLabel: "View Protection Gear",
  },
};

export function getClusterDefaultProduct(cluster: string): AmazonProductRecommendation {
  switch (cluster) {
    case "wedding-lenses":
      return LENS_CATALOG.TAMRON_28_75_G2;
    case "portrait-lenses":
      return LENS_CATALOG.SIGMA_85_14_DG_DN;
    case "product-macro-lenses":
      return LENS_CATALOG.SONY_90_MACRO;
    case "sony-e-mount":
      return LENS_CATALOG.SONY_24_70_GM2;
    case "canon-rf-mount":
      return LENS_CATALOG.CANON_RF_70_200_28L;
    case "nikon-z-mount":
      return LENS_CATALOG.NIKON_Z_50_18S;
    case "fuji-mft-l-mount":
      return LENS_CATALOG.FUJI_16_55_28;
    case "wide-architecture-real-estate":
      return LENS_CATALOG.SIGMA_14_24_28;
    case "telephoto-sports-wildlife":
      return LENS_CATALOG.SONY_200_600_G;
    case "rent-vs-buy-used-guides":
    default:
      return LENS_CATALOG.LENS_PROTECTION_KIT;
  }
}
