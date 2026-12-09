#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");

fs.mkdirSync(ARTICLES_DIR, { recursive: true });

const TODAY = "2026-12-08";

const CLUSTER_LENS_POOLS = {
  "wedding-lenses": [
    { name: "Sony FE 24-70mm f/2.8 GM II", mount: "Sony E", retail: 2298, used: 1840, rental: 115, resalePct: 76, filter: "82mm", weight: "695g", queryUS: "Sony FE 24-70mm f2.8 GM II lens", queryES: "Sony FE 24-70mm f2.8 GM II objetivo" },
    { name: "Tamron 28-75mm f/2.8 Di III VXD G2", mount: "Sony E / Nikon Z", retail: 899, used: 680, rental: 58, resalePct: 68, filter: "67mm", weight: "540g", queryUS: "Tamron 28-75mm f2.8 Di III VXD G2 lens", queryES: "Tamron 28-75mm f2.8 G2 objetivo" },
    { name: "Canon RF 70-200mm f/2.8L IS USM", mount: "Canon RF", retail: 2799, used: 2220, rental: 135, resalePct: 78, filter: "77mm", weight: "1070g", queryUS: "Canon RF 70-200mm f2.8L IS USM lens", queryES: "Canon RF 70-200mm f2.8L objetivo" },
    { name: "Sigma 35mm f/1.4 DG DN Art", mount: "Sony E / L-Mount", retail: 899, used: 670, rental: 55, resalePct: 69, filter: "67mm", weight: "645g", queryUS: "Sigma 35mm f1.4 DG DN Art lens", queryES: "Sigma 35mm f1.4 DG DN Art objetivo" },
    { name: "Nikon NIKKOR Z 50mm f/1.2 S", mount: "Nikon Z", retail: 2096, used: 1620, rental: 110, resalePct: 74, filter: "82mm", weight: "1090g", queryUS: "Nikon NIKKOR Z 50mm f1.2 S lens", queryES: "Nikon Z 50mm f1.2 S objetivo" },
  ],
  "portrait-lenses": [
    { name: "Sigma 85mm f/1.4 DG DN Art", mount: "Sony E / L-Mount", retail: 1199, used: 890, rental: 68, resalePct: 71, filter: "77mm", weight: "630g", queryUS: "Sigma 85mm f1.4 DG DN Art lens", queryES: "Sigma 85mm f1.4 DG DN Art objetivo" },
    { name: "Sony FE 85mm f/1.4 GM II", mount: "Sony E", retail: 1798, used: 1450, rental: 98, resalePct: 76, filter: "77mm", weight: "642g", queryUS: "Sony FE 85mm f1.4 GM II lens", queryES: "Sony FE 85mm f1.4 GM II objetivo" },
    { name: "Canon RF 85mm f/1.2L USM", mount: "Canon RF", retail: 2799, used: 2190, rental: 142, resalePct: 77, filter: "82mm", weight: "1195g", queryUS: "Canon RF 85mm f1.2L USM lens", queryES: "Canon RF 85mm f1.2L USM objetivo" },
    { name: "Nikon NIKKOR Z 85mm f/1.8 S", mount: "Nikon Z", retail: 796, used: 590, rental: 52, resalePct: 70, filter: "67mm", weight: "470g", queryUS: "Nikon NIKKOR Z 85mm f1.8 S lens", queryES: "Nikon Z 85mm f1.8 S objetivo" },
    { name: "Sony FE 135mm f/1.8 GM", mount: "Sony E", retail: 2098, used: 1580, rental: 108, resalePct: 74, filter: "82mm", weight: "950g", queryUS: "Sony FE 135mm f1.8 GM lens", queryES: "Sony FE 135mm f1.8 GM objetivo" },
  ],
  "product-macro-lenses": [
    { name: "Sony FE 90mm f/2.8 Macro G OSS", mount: "Sony E", retail: 1098, used: 810, rental: 64, resalePct: 72, filter: "62mm", weight: "602g", queryUS: "Sony FE 90mm f2.8 Macro G OSS lens", queryES: "Sony FE 90mm f2.8 Macro G objetivo" },
    { name: "Canon RF 100mm f/2.8L Macro IS USM", mount: "Canon RF", retail: 1399, used: 1040, rental: 78, resalePct: 74, filter: "67mm", weight: "730g", queryUS: "Canon RF 100mm f2.8L Macro IS USM lens", queryES: "Canon RF 100mm f2.8L Macro objetivo" },
    { name: "Nikon NIKKOR Z MC 105mm f/2.8 VR S", mount: "Nikon Z", retail: 1046, used: 790, rental: 62, resalePct: 73, filter: "62mm", weight: "630g", queryUS: "Nikon NIKKOR Z MC 105mm f2.8 VR S lens", queryES: "Nikon Z MC 105mm f2.8 VR S objetivo" },
    { name: "Sigma 105mm f/2.8 DG DN Macro Art", mount: "Sony E / L-Mount", retail: 799, used: 580, rental: 50, resalePct: 68, filter: "62mm", weight: "715g", queryUS: "Sigma 105mm f2.8 DG DN Macro Art lens", queryES: "Sigma 105mm f2.8 Macro Art objetivo" },
    { name: "Laowa 90mm f/2.8 2x Ultra Macro APO", mount: "Multi-Mount", retail: 499, used: 370, rental: 42, resalePct: 66, filter: "67mm", weight: "619g", queryUS: "Laowa 90mm f2.8 2x Ultra Macro APO lens", queryES: "Laowa 90mm f2.8 2x Macro objetivo" },
  ],
  "sony-e-mount": [
    { name: "Sony FE 24-70mm f/2.8 GM II", mount: "Sony E", retail: 2298, used: 1840, rental: 115, resalePct: 76, filter: "82mm", weight: "695g", queryUS: "Sony FE 24-70mm f2.8 GM II lens", queryES: "Sony FE 24-70mm f2.8 GM II objetivo" },
    { name: "Sigma 24-70mm f/2.8 DG DN II Art", mount: "Sony E", retail: 1199, used: 950, rental: 68, resalePct: 71, filter: "82mm", weight: "745g", queryUS: "Sigma 24-70mm f2.8 DG DN II Art Sony E", queryES: "Sigma 24-70mm f2.8 DG DN II Sony E" },
    { name: "Tamron 35-150mm f/2-2.8 Di III VXD", mount: "Sony E", retail: 1899, used: 1480, rental: 96, resalePct: 73, filter: "82mm", weight: "1165g", queryUS: "Tamron 35-150mm f2-2.8 Di III VXD Sony E", queryES: "Tamron 35-150mm f2-2.8 Sony E" },
    { name: "Sony FE 50mm f/1.4 GM", mount: "Sony E", retail: 1298, used: 1020, rental: 72, resalePct: 75, filter: "67mm", weight: "516g", queryUS: "Sony FE 50mm f1.4 GM lens", queryES: "Sony FE 50mm f1.4 GM objetivo" },
    { name: "Sigma 18-50mm f/2.8 DC DN Contemporary", mount: "Sony E APS-C", retail: 549, used: 420, rental: 40, resalePct: 69, filter: "55mm", weight: "290g", queryUS: "Sigma 18-50mm f2.8 DC DN Sony E", queryES: "Sigma 18-50mm f2.8 Sony E" },
  ],
  "canon-rf-mount": [
    { name: "Canon RF 24-70mm f/2.8L IS USM", mount: "Canon RF", retail: 2399, used: 1890, rental: 120, resalePct: 76, filter: "82mm", weight: "900g", queryUS: "Canon RF 24-70mm f2.8L IS USM lens", queryES: "Canon RF 24-70mm f2.8L objetivo" },
    { name: "Canon RF 28-70mm f/2L USM", mount: "Canon RF", retail: 3099, used: 2450, rental: 155, resalePct: 77, filter: "95mm", weight: "1430g", queryUS: "Canon RF 28-70mm f2L USM lens", queryES: "Canon RF 28-70mm f2L objetivo" },
    { name: "Canon RF 70-200mm f/2.8L IS USM", mount: "Canon RF", retail: 2799, used: 2220, rental: 135, resalePct: 78, filter: "77mm", weight: "1070g", queryUS: "Canon RF 70-200mm f2.8L IS USM lens", queryES: "Canon RF 70-200mm f2.8L objetivo" },
    { name: "Canon RF 50mm f/1.2L USM", mount: "Canon RF", retail: 2299, used: 1790, rental: 118, resalePct: 75, filter: "77mm", weight: "950g", queryUS: "Canon RF 50mm f1.2L USM lens", queryES: "Canon RF 50mm f1.2L objetivo" },
    { name: "Canon RF 35mm f/1.8 Macro IS STM", mount: "Canon RF", retail: 499, used: 370, rental: 38, resalePct: 68, filter: "52mm", weight: "305g", queryUS: "Canon RF 35mm f1.8 Macro IS STM lens", queryES: "Canon RF 35mm f1.8 Macro objetivo" },
  ],
  "nikon-z-mount": [
    { name: "Nikon NIKKOR Z 24-70mm f/2.8 S", mount: "Nikon Z", retail: 2396, used: 1820, rental: 118, resalePct: 74, filter: "82mm", weight: "805g", queryUS: "Nikon NIKKOR Z 24-70mm f2.8 S lens", queryES: "Nikon Z 24-70mm f2.8 S objetivo" },
    { name: "Nikon NIKKOR Z 70-200mm f/2.8 VR S", mount: "Nikon Z", retail: 2696, used: 2050, rental: 130, resalePct: 75, filter: "77mm", weight: "1360g", queryUS: "Nikon NIKKOR Z 70-200mm f2.8 VR S lens", queryES: "Nikon Z 70-200mm f2.8 VR S objetivo" },
    { name: "Nikon NIKKOR Z 50mm f/1.8 S", mount: "Nikon Z", retail: 626, used: 460, rental: 44, resalePct: 70, filter: "62mm", weight: "415g", queryUS: "Nikon NIKKOR Z 50mm f1.8 S lens", queryES: "Nikon Z 50mm f1.8 S objetivo" },
    { name: "Nikon NIKKOR Z 24-120mm f/4 S", mount: "Nikon Z", retail: 1096, used: 840, rental: 62, resalePct: 73, filter: "77mm", weight: "630g", queryUS: "Nikon NIKKOR Z 24-120mm f4 S lens", queryES: "Nikon Z 24-120mm f4 S objetivo" },
    { name: "Tamron 28-75mm f/2.8 Di III VXD G2 (Nikon Z)", mount: "Nikon Z", retail: 999, used: 770, rental: 60, resalePct: 69, filter: "67mm", weight: "550g", queryUS: "Tamron 28-75mm f2.8 G2 Nikon Z", queryES: "Tamron 28-75mm f2.8 G2 Nikon Z" },
  ],
  "fuji-mft-l-mount": [
    { name: "Fujifilm XF 16-55mm f/2.8 R LM WR II", mount: "Fujifilm X", retail: 1199, used: 920, rental: 66, resalePct: 72, filter: "72mm", weight: "410g", queryUS: "Fujifilm XF 16-55mm f2.8 R LM WR II lens", queryES: "Fujifilm XF 16-55mm f2.8 objetivo" },
    { name: "Fujifilm XF 56mm f/1.2 R WR", mount: "Fujifilm X", retail: 999, used: 760, rental: 58, resalePct: 71, filter: "67mm", weight: "445g", queryUS: "Fujifilm XF 56mm f1.2 R WR lens", queryES: "Fujifilm XF 56mm f1.2 R WR objetivo" },
    { name: "Fujifilm GF 110mm f/2 R LM WR", mount: "Fujifilm GFX", retail: 2799, used: 2150, rental: 145, resalePct: 75, filter: "77mm", weight: "1010g", queryUS: "Fujifilm GF 110mm f2 R LM WR lens", queryES: "Fujifilm GF 110mm f2 objetivo" },
    { name: "OM System M.Zuiko 40-150mm f/2.8 PRO", mount: "Micro Four Thirds", retail: 1499, used: 1090, rental: 78, resalePct: 70, filter: "72mm", weight: "760g", queryUS: "OM System 40-150mm f2.8 PRO lens", queryES: "OM System 40-150mm f2.8 PRO objetivo" },
    { name: "Panasonic Lumix S Pro 24-70mm f/2.8", mount: "L-Mount", retail: 2197, used: 1590, rental: 110, resalePct: 68, filter: "82mm", weight: "935g", queryUS: "Panasonic Lumix S Pro 24-70mm f2.8 lens", queryES: "Panasonic Lumix S Pro 24-70mm f2.8" },
  ],
  "wide-architecture-real-estate": [
    { name: "Sigma 14-24mm f/2.8 DG DN Art", mount: "Sony E / L-Mount", retail: 1399, used: 1040, rental: 76, resalePct: 71, filter: "Rear", weight: "795g", queryUS: "Sigma 14-24mm f2.8 DG DN Art lens", queryES: "Sigma 14-24mm f2.8 DG DN Art objetivo" },
    { name: "Sony FE 16-35mm f/2.8 GM II", mount: "Sony E", retail: 2298, used: 1850, rental: 118, resalePct: 76, filter: "82mm", weight: "547g", queryUS: "Sony FE 16-35mm f2.8 GM II lens", queryES: "Sony FE 16-35mm f2.8 GM II objetivo" },
    { name: "Canon RF 15-35mm f/2.8L IS USM", mount: "Canon RF", retail: 2399, used: 1860, rental: 120, resalePct: 75, filter: "82mm", weight: "840g", queryUS: "Canon RF 15-35mm f2.8L IS USM lens", queryES: "Canon RF 15-35mm f2.8L objetivo" },
    { name: "Nikon NIKKOR Z 14-30mm f/4 S", mount: "Nikon Z", retail: 1346, used: 990, rental: 70, resalePct: 72, filter: "82mm", weight: "485g", queryUS: "Nikon NIKKOR Z 14-30mm f4 S lens", queryES: "Nikon Z 14-30mm f4 S objetivo" },
    { name: "Sony FE 14mm f/1.8 GM", mount: "Sony E", retail: 1598, used: 1220, rental: 88, resalePct: 74, filter: "Rear", weight: "460g", queryUS: "Sony FE 14mm f1.8 GM lens", queryES: "Sony FE 14mm f1.8 GM objetivo" },
  ],
  "telephoto-sports-wildlife": [
    { name: "Sony FE 200-600mm f/5.6-6.3 G OSS", mount: "Sony E", retail: 1998, used: 1540, rental: 105, resalePct: 76, filter: "95mm", weight: "2115g", queryUS: "Sony FE 200-600mm f5.6-6.3 G OSS lens", queryES: "Sony FE 200-600mm G OSS objetivo" },
    { name: "Canon RF 100-500mm f/4.5-7.1L IS USM", mount: "Canon RF", retail: 2899, used: 2290, rental: 140, resalePct: 77, filter: "77mm", weight: "1370g", queryUS: "Canon RF 100-500mm f4.5-7.1L lens", queryES: "Canon RF 100-500mm L objetivo" },
    { name: "Nikon NIKKOR Z 180-600mm f/5.6-6.3 VR", mount: "Nikon Z", retail: 1896, used: 1560, rental: 102, resalePct: 77, filter: "95mm", weight: "1955g", queryUS: "Nikon NIKKOR Z 180-600mm VR lens", queryES: "Nikon Z 180-600mm VR objetivo" },
    { name: "Sigma 150-600mm f/5-6.3 DG DN OS Sports", mount: "Sony E / L-Mount", retail: 1499, used: 1120, rental: 82, resalePct: 70, filter: "95mm", weight: "2100g", queryUS: "Sigma 150-600mm DG DN OS Sports lens", queryES: "Sigma 150-600mm DG DN Sports objetivo" },
    { name: "Sony FE 70-200mm f/2.8 GM OSS II", mount: "Sony E", retail: 2798, used: 2260, rental: 138, resalePct: 78, filter: "77mm", weight: "1045g", queryUS: "Sony FE 70-200mm f2.8 GM OSS II lens", queryES: "Sony FE 70-200mm f2.8 GM II objetivo" },
  ],
  "rent-vs-buy-used-guides": [
    { name: "B+W 77mm Master Clear MRC Nano Filter", mount: "Universal 77mm", retail: 64, used: 42, rental: 12, resalePct: 60, filter: "77mm", weight: "38g", queryUS: "B+W 77mm Master Clear MRC Nano filter", queryES: "filtro B+W 77mm Clear MRC Nano" },
    { name: "PolarPro Peter McKinnon 82mm VND Filter", mount: "Universal 82mm", retail: 249, used: 175, rental: 28, resalePct: 65, filter: "82mm", weight: "65g", queryUS: "PolarPro Peter McKinnon 82mm VND filter", queryES: "filtro PolarPro 82mm VND" },
    { name: "Ruggard Electronic Dry Cabinet 30L", mount: "Studio Storage", retail: 169, used: 115, rental: 25, resalePct: 65, filter: "N/A", weight: "6800g", queryUS: "Ruggard electronic dry cabinet 30L camera", queryES: "armario deshumidificador camara 30L" },
    { name: "Pelican 1510 Carry-On Case with Dividers", mount: "Travel Case", retail: 279, used: 195, rental: 32, resalePct: 72, filter: "N/A", weight: "6170g", queryUS: "Pelican 1510 carry on case padded dividers", queryES: "maleta Pelican 1510 divisores" },
    { name: "Datacolor Spyder Checkr & LensCal Kit", mount: "Calibration", retail: 119, used: 80, rental: 18, resalePct: 62, filter: "N/A", weight: "240g", queryUS: "Datacolor Spyder LensCal autofocus calibration", queryES: "Datacolor Spyder LensCal calibracion" },
  ],
};

function wordCount(str) {
  return str.trim().split(/\s+/).filter(Boolean).length;
}

function rotatePool(pool, seed) {
  const arr = [...pool];
  const shift = seed % arr.length;
  return [...arr.slice(shift), ...arr.slice(0, shift)];
}

function buildInformationalArticle(item, clusterPeers, idx) {
  const pool = rotatePool(CLUSTER_LENS_POOLS[item.cluster] || CLUSTER_LENS_POOLS["rent-vs-buy-used-guides"], idx);
  const topLens = pool[0];
  const secondLens = pool[1];
  const shipIns = 48; // typical $30 round-trip shipping + $18 damage waiver
  const allInRent = topLens.rental + shipIns;
  const netBuy = Math.round(topLens.retail * (1 - topLens.resalePct / 100));
  const beShoots = Math.max(3, Math.ceil(netBuy / allInRent));

  const directAnswer = `To make the right call on ${item.primaryKeyword}, compare net ownership cost (purchase price plus sales tax minus 3-year resale value) against all-in rental cost per shoot (base rate plus roughly $48 in round-trip shipping and damage waiver). For benchmark glass like the ${topLens.name}, net ownership breaks even around ${beShoots} paid shoots.`;

  const h2Variants = [
    [
      `Understanding the Core Numbers Behind ${item.title}`,
      "How Shipping, Insurance, and Buffer Days Inflate Real Rental Costs",
      "Why 3-Year Resale Retention Changes the Break-Even Threshold",
      "Step-by-Step Inspection & Testing Protocol Before You Commit",
      "When Renting Still Beats Ownership Even for Full-Time Pros",
    ],
    [
      `Breaking Down the Economics of ${item.primaryKeyword}`,
      "Hidden Per-Shoot Rental Fees Most Photographers Overlook",
      "New vs. Used Mint Purchase Math and Depreciation Curves",
      "Field-Testing Optics, Mount Tolerances, and Autofocus Consistency",
      "Decision Framework Based on Annual Paid Shoot Volume",
    ],
  ];
  const headings = h2Variants[idx % h2Variants.length];

  const sections = [
    {
      heading: headings[0],
      paragraphs: [
        `US photographers frequently evaluate ${item.primaryKeyword} using only the sticker price of a new lens versus a 3-day weekend rental quote. That shortcut consistently misprices both options. A realistic comparison starts with out-of-pocket acquisition cost—including state sales tax of 6% to 9.5%—and subtracts what the lens reliably sells for on the US secondary market after 24 to 36 months of normal commercial use.`,
        `Consider a representative benchmark in this category such as the ${topLens.name} (${topLens.mount}), which retails near $${topLens.retail.toLocaleString()} new or roughly $${topLens.used.toLocaleString()} in clean used condition. Because pro-grade optics in this class retain approximately ${topLens.resalePct}% of their retail value over three years, your true capital depreciation is closer to $${netBuy.toLocaleString()} rather than the full $${topLens.retail.toLocaleString()} purchase price. Dividing that net cost by your annual shoot schedule reveals whether capital tied up in owned glass is working efficiently.`,
      ],
      bullets: [
        `Benchmark retail price: ~$${topLens.retail.toLocaleString()} new / ~$${topLens.used.toLocaleString()} used mint`,
        `Estimated 3-year US resale retention: ${topLens.resalePct}% (~$${Math.round((topLens.retail * topLens.resalePct) / 100).toLocaleString()} recovered)`,
        `All-in weekend rental benchmark: ~$${topLens.rental} base + $30 shipping + $18 damage waiver = $${allInRent}/shoot`,
      ],
    },
    {
      heading: headings[1],
      paragraphs: [
        `Online rental houses advertise attractive daily or 4-day base rates, yet the checkout total for US photographers tells a different story. Round-trip FedEx or UPS insured shipping typically adds $25 to $40 per order unless you subscribe to an annual shipping pass, and a damage waiver adds 10% to 15% of the rental fee. On a $${topLens.rental} base rental, those two line items alone push your effective per-shoot expense to $${allInRent}.`,
        `Schedule friction matters just as much as freight fees. When a client moves an outdoor session because of rain or an agency adds a last-minute pickup day, extending a rental by 48 hours often costs another 25% to 35% of the weekly rate. If you rent the ${secondLens.name} (${secondLens.mount}) six times a year at $${secondLens.rental + 44} all-in per booking, you spend $${(secondLens.rental + 44) * 6} annually with zero equity left at the end of December.`,
      ],
    },
    {
      heading: headings[2],
      paragraphs: [
        `Resale retention is the single biggest lever in lens economics. Well-kept native mirrorless lenses from Sony, Canon, Nikon, and Fujifilm routinely sell within 10 to 14 days on US peer-to-peer marketplaces or camera-store trade-in desks, whereas third-party zooms like the ${secondLens.name} start at a lower upfront price ($${secondLens.retail.toLocaleString()}) so your cash-flow break-even happens even faster—often in ${Math.ceil(secondLens.retail / (secondLens.rental + 44))} shoots even before counting resale.`,
        `Buying used in Mint or Like-New-Minus condition accelerates that payoff further. Because the first owner already absorbed the initial 18% to 22% retail-to-used drop, purchasing a clean used copy at $${topLens.used.toLocaleString()} means you can shoot it for 18 months and resell it for nearly what you paid, reducing your effective cost per shoot to under $${Math.round((topLens.used * 0.12) / 10)} when you book 10 or more sessions a year.`,
      ],
    },
    {
      heading: headings[3],
      paragraphs: [
        `Whether you are inspecting a used purchase before the return window closes or verifying a rental unit 48 hours before a paid client call time, a disciplined five-minute optical check prevents ruined deliverables. Start with a bright LED flashlight angled through both the front and rear elements to spot internal haze, fungus filaments, or micro-scratches on the rear element—rear-element flaws affect contrast far more severely than tiny front-element dust specks.`,
        `Next, mount the lens on your primary body and shoot a flat brick wall or printed test chart wide open at ${topLens.filter !== "N/A" ? `its fastest aperture with ${topLens.filter} filter threads unobstructed` : "its widest aperture"}. Compare all four corners at 100% magnification to confirm there is no decentering tilt, then test continuous Eye-AF tracking across near-to-far subjects and listen for smooth, silent autofocus actuation without grinding or aperture-blade chatter.`,
      ],
      bullets: [
        "Verify serial number alignment with original box or reputable US dealer invoice",
        "Check zoom and focus rings for uniform damping without dry spots or barrel wobble",
        "Inspect electronic mount contacts and rubber weather-sealing gasket for tears",
        "Confirm firmware version matches current camera body autofocus protocols",
      ],
    },
    {
      heading: headings[4],
      paragraphs: [
        `Ownership is not automatically superior. If your data shows fewer than ${Math.max(3, beShoots - 2)} paid uses per year—common for specialty focal lengths, destination trips, or one-off commercial retainers—renting keeps your working capital liquid and eliminates storage, calibration, and depreciation risk. Renting is also the smartest way to run a paid weekend field test on a $${topLens.retail.toLocaleString()} flagship before committing your studio budget.`,
        `Conversely, once your calendar crosses ${beShoots} paid sessions within an 18-to-24-month window, buying (especially clean used or high-retention native glass) turns a recurring rental expense into a recoverable studio asset. Plug your exact rental quote, shipping fee, and annual shoot count into the LensBreakeven calculator to lock in your personal threshold before your next booking.`,
      ],
    },
  ];

  const dataTable = {
    caption: `Sample US Cost-Per-Shoot Benchmark: ${topLens.name} vs. ${secondLens.name}`,
    headers: ["Metric", topLens.name, secondLens.name],
    rows: [
      ["New Retail Price (US)", `$${topLens.retail.toLocaleString()}`, `$${secondLens.retail.toLocaleString()}`],
      ["Used Mint Street Price", `$${topLens.used.toLocaleString()}`, `$${secondLens.used.toLocaleString()}`],
      ["Est. 3-Year Resale Value", `$${Math.round((topLens.retail * topLens.resalePct) / 100).toLocaleString()} (${topLens.resalePct}%)`, `$${Math.round((secondLens.retail * secondLens.resalePct) / 100).toLocaleString()} (${secondLens.resalePct}%)`],
      ["All-In Weekend Rental (w/ Ship & Waiver)", `$${allInRent}`, `$${secondLens.rental + 44}`],
      ["Net Break-Even Shoot Count", `${beShoots} shoots`, `${Math.max(3, Math.ceil((secondLens.retail * (1 - secondLens.resalePct / 100)) / (secondLens.rental + 44)))} shoots`],
    ],
  };

  const faqs = [
    {
      question: `How many shoots does it take to break even on ${topLens.name}?`,
      answer: `Factoring in ${topLens.resalePct}% 3-year resale retention and an all-in US rental cost of roughly $${allInRent} per shoot (base rate plus shipping and insurance), net break-even occurs around ${beShoots} paid shoots.`,
    },
    {
      question: "Should I include sales tax and insurance in my rent-vs-buy calculation?",
      answer: "Yes. State sales tax adds 6% to 9.5% to a new purchase, while rental shipping and damage waivers typically add $40 to $55 per rental order. Leaving either out skews your break-even count by 2 to 4 shoots.",
    },
    {
      question: "Is buying used better than renting for occasional shoots?",
      answer: `If you shoot at least 4 to 5 times a year and buy a clean used copy (around $${topLens.used.toLocaleString()} for the ${topLens.name}), your net depreciation after reselling is often lower than paying multiple shipping and waiver fees.`,
    },
  ];

  const relatedSlugs = clusterPeers.filter((p) => p.slug !== item.slug).slice(0, 3).map((p) => p.slug);

  const article = {
    id: item.id,
    type: "informational",
    cluster: item.cluster,
    slug: item.slug,
    title: item.title,
    metaDescription: `Practical US photographer guide on ${item.primaryKeyword}. Compare purchase price, 3-year resale value, rental shipping, and exact break-even shoots.`,
    primaryKeyword: item.primaryKeyword,
    directAnswer,
    publishedAt: TODAY,
    updatedAt: TODAY,
    wordCount: 0,
    targetTransactionalSlug: item.targetTransactionalSlug,
    relatedSlugs,
    amazonFocus: {
      badge: "Recommended Gear & Protection",
      title: topLens.name,
      subtitle: `Compare live US pricing, used listings, and protection accessories for ${item.cluster.replace(/-/g, " ")}.`,
      queryUS: topLens.queryUS,
      queryES: topLens.queryES,
      priceEstimateUS: `$${topLens.used.toLocaleString()}–$${topLens.retail.toLocaleString()}`,
      specs: [`Mount: ${topLens.mount}`, `Weight: ${topLens.weight}`, `Filter: ${topLens.filter}`],
    },
    imagePath: null,
    imageAlt: null,
    sections,
    dataTable,
    faqs,
  };

  const wc = wordCount(
    [
      article.title,
      article.metaDescription,
      article.directAnswer,
      ...sections.flatMap((s) => [s.heading, ...s.paragraphs, ...(s.bullets || [])]),
      dataTable.caption,
      ...dataTable.headers,
      ...dataTable.rows.flat(),
      ...faqs.flatMap((f) => [f.question, f.answer]),
    ].join(" ")
  );
  article.wordCount = wc;
  return article;
}

function buildTransactionalArticle(item, clusterPeers, idx) {
  const pool = rotatePool(CLUSTER_LENS_POOLS[item.cluster] || CLUSTER_LENS_POOLS["wedding-lenses"], idx).slice(0, 4);
  const lead = pool[0];

  const comparisonTable = pool.map((l) => {
    const allInRent = l.rental + 48;
    const netCost = Math.round(l.retail * (1 - l.resalePct / 100));
    const be = Math.max(3, Math.ceil(netCost / allInRent));
    return {
      model: l.name,
      mount: l.mount,
      retailPrice: `$${l.retail.toLocaleString()}`,
      rentalPerShoot: `$${allInRent} all-in`,
      breakevenShoots: `${be} shoots`,
      bestFor: item.amazonProductFocus.split(" ").slice(0, 4).join(" "),
      amazonQueryUS: l.queryUS,
      amazonQueryES: l.queryES,
    };
  });

  const reviewedProducts = pool.map((l, pIdx) => {
    const allInRent = l.rental + 48;
    const netCost = Math.round(l.retail * (1 - l.resalePct / 100));
    const be = Math.max(3, Math.ceil(netCost / allInRent));
    const badges = ["Best Overall ROI", "Best Value Alternative", "Pro Flagship Pick", "Lightweight Travel Pick"];
    return {
      name: l.name,
      badge: badges[pIdx % badges.length],
      retailPrice: `$${l.retail.toLocaleString()}`,
      rentalEstimate: `$${l.rental} base (~$${allInRent} w/ ship & waiver)`,
      resaleRetention: `~${l.resalePct}% after 3 yrs`,
      specs: [`Mount: ${l.mount}`, `Weight: ${l.weight}`, `Filter Thread: ${l.filter}`, `Used Est: ~$${l.used.toLocaleString()}`],
      summary: `For US photographers targeting ${item.primaryKeyword}, the ${l.name} balances optical micro-contrast, reliable autofocus tracking, and predictable secondary-market liquidity. At a street price of $${l.retail.toLocaleString()} new (or ~$${l.used.toLocaleString()} used mint), its ${l.resalePct}% three-year resale retention puts net ownership depreciation near $${netCost.toLocaleString()}. Compared against an all-in weekend rental of $${allInRent} (base $${l.rental} plus round-trip insured shipping and damage waiver), you cross the financial break-even line at ${be} paid shoots. If your annual calendar includes ${Math.max(4, Math.round(be * 0.7))}+ bookings in this category, buying beats recurring rental fees while keeping a high-demand asset in your kit.`,
      bestFor: `Photographers booking ${be}+ annual shoots who prioritize ${l.weight} handling and ${l.resalePct}% resale protection.`,
      pros: [
        `Strong ${l.resalePct}% US resale value keeps net cost per shoot low`,
        `Consistent edge-to-edge sharpness and fast autofocus acquisition`,
        `Weather-sealed ${l.mount} construction suited for paid client work`,
      ],
      cons: [
        `Higher upfront capital ($${l.retail.toLocaleString()}) if used under ${Math.max(3, be - 3)} times/year`,
        `Requires ${l.filter} protective filter or careful front-element maintenance`,
      ],
      amazonQueryUS: l.queryUS,
      amazonQueryES: l.queryES,
    };
  });

  const sections = [
    {
      heading: `Rent vs. Buy Break-Even Math for ${item.title}`,
      paragraphs: [
        `Before ordering any lens for ${item.primaryKeyword}, run the full US ownership equation rather than looking solely at retail price. When you factor in roughly $30 for round-trip insured carrier shipping and $18 for a rental damage waiver, a weekend rental on a pro lens quickly climbs to $105–$185 per shoot. Over just 10 to 14 paid sessions, those sunk rental fees often exceed the 3-year depreciation of owning the ${lead.name} outright.`,
        `Used market liquidity is equally important for working photographers. Lenses with standardized ${lead.filter} filter threads and native ${lead.mount} autofocus protocols sell fast on US resale channels, allowing you to recover ${lead.resalePct}% of your initial outlay when upgrading to a Mark II generation.`,
      ],
    },
  ];

  const buyingGuide = {
    heading: `How to Choose the Right Lens for ${item.primaryKeyword}`,
    paragraphs: [
      `Start by auditing your past 12 months of paid invoices. Any focal length you rented more than four times—or wish you had available for last-minute client add-ons—is a prime candidate to buy new or clean used. Look closely at weight (${lead.weight} on our top pick) if you shoot 8-hour event days, because fatigue directly impacts keeper rates in the final two hours of a job.`,
      `Second, verify mount compatibility and filter standardization across your existing bag. Sharing ${lead.filter} filters (circular polarizers, variable NDs, and clear protection glass) across two or three lenses saves another $150 to $300 in duplicate accessories. Finally, if you are still below 5 shoots per year for this specific focal length, rent the top-ranked model for your next paid gig first and apply our break-even calculator afterward.`,
    ],
  };

  const faqs = [
    {
      question: `Is it better to rent or buy for ${item.primaryKeyword}?`,
      answer: `If you book ${Math.max(5, Math.ceil((lead.retail * (1 - lead.resalePct / 100)) / (lead.rental + 48)))} or more shoots within 18–24 months, buying the ${lead.name} (new or used mint) beats renting once shipping and damage waivers are included. Below 4 shoots per year, renting remains cheaper.`,
    },
    {
      question: "Are third-party lenses worth it compared to OEM glass for resale?",
      answer: "Third-party lenses like Sigma Art and Tamron G2 cost 35% to 55% less upfront, which lowers your cash break-even to roughly 6–9 shoots even though their percentage resale retention is slightly lower than OEM flagships.",
    },
    {
      question: "What should I check immediately when my lens arrives from Amazon?",
      answer: "Test autofocus accuracy at wide-open aperture on a static target, inspect all four corners for decentering, verify smooth zoom/focus ring travel, and keep the original box and serial card to maximize future US resale value.",
    },
  ];

  const relatedSlugs = clusterPeers.filter((p) => p.slug !== item.slug).slice(0, 3).map((p) => p.slug);

  const article = {
    id: item.id,
    type: "transactional",
    cluster: item.cluster,
    slug: item.slug,
    title: item.title,
    metaDescription: `Compare the top lenses for ${item.primaryKeyword} by retail price, all-in rental cost, break-even shoots, and 3-year US resale value.`,
    primaryKeyword: item.primaryKeyword,
    directAnswer: `Our top ROI pick for ${item.primaryKeyword} is the ${lead.name} ($${lead.retail.toLocaleString()} retail, ~${lead.resalePct}% 3-year resale), breaking even against all-in US rentals around ${Math.max(4, Math.ceil((lead.retail * (1 - lead.resalePct / 100)) / (lead.rental + 48)))} shoots.`,
    publishedAt: TODAY,
    updatedAt: TODAY,
    wordCount: 0,
    targetTransactionalSlug: item.slug,
    relatedSlugs,
    amazonFocus: {
      badge: "Top ROI Pick",
      title: lead.name,
      subtitle: `Compare live Amazon US/ES pricing, customer reviews, and bundle deals for ${item.primaryKeyword}.`,
      queryUS: lead.queryUS,
      queryES: lead.queryES,
      priceEstimateUS: `$${lead.used.toLocaleString()}–$${lead.retail.toLocaleString()}`,
      specs: [`Mount: ${lead.mount}`, `Weight: ${lead.weight}`, `3-Yr Resale: ~${lead.resalePct}%`],
    },
    imagePath: `/images/transactional/${item.slug}.webp`,
    imageAlt: `${lead.name} camera lens setup for ${item.primaryKeyword}`,
    imageWidth: 800,
    imageHeight: 533,
    comparisonTable,
    reviewedProducts,
    sections,
    buyingGuide,
    faqs,
  };

  const wc = wordCount(
    [
      article.title,
      article.metaDescription,
      article.directAnswer,
      ...comparisonTable.flatMap((r) => [r.model, r.mount, r.retailPrice, r.rentalPerShoot, r.breakevenShoots, r.bestFor]),
      ...reviewedProducts.flatMap((p) => [p.name, p.badge, ...p.specs, p.summary, p.bestFor, ...p.pros, ...p.cons]),
      ...sections.flatMap((s) => [s.heading, ...s.paragraphs]),
      buyingGuide.heading,
      ...buyingGuide.paragraphs,
      ...faqs.flatMap((f) => [f.question, f.answer]),
    ].join(" ")
  );
  article.wordCount = wc;
  return article;
}

function savePlan(plan) {
  const lines = ["["];
  plan.forEach((item, idx) => {
    lines.push(`  ${JSON.stringify(item)}${idx < plan.length - 1 ? "," : ""}`);
  });
  lines.push("]");
  fs.writeFileSync(PLAN_PATH, lines.join("\n") + "\n");
}

function main() {
  const args = process.argv.slice(2);
  const isPilot = args.includes("--pilot");
  const markCompleted = args.includes("--mark-completed");
  const batchSize = Number(args.find((a) => a.startsWith("--batch="))?.split("=")[1] || 25);

  const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
  const byCluster = new Map();
  for (const p of plan) {
    if (!byCluster.has(p.cluster)) byCluster.set(p.cluster, []);
    byCluster.get(p.cluster).push(p);
  }

  let selected = [];
  if (isPilot) {
    const firstTrans = plan.find((p) => p.type === "transactional" && p.status === "pending");
    const firstInfo = plan.find((p) => p.type === "informational" && p.status === "pending");
    if (firstTrans) selected.push(firstTrans);
    if (firstInfo) selected.push(firstInfo);
  } else {
    selected = plan.filter((p) => p.status === "pending").slice(0, batchSize);
  }

  if (selected.length === 0) {
    console.log("All items in data/seo-plan.json are already completed.");
    return;
  }

  const generatedSlugs = [];
  selected.forEach((item, idx) => {
    const peers = byCluster.get(item.cluster) || [];
    const article =
      item.type === "transactional"
        ? buildTransactionalArticle(item, peers, idx)
        : buildInformationalArticle(item, peers, idx);

    const outPath = path.join(ARTICLES_DIR, `${item.slug}.json`);
    fs.writeFileSync(outPath, JSON.stringify(article, null, 2));
    generatedSlugs.push(item.slug);

    if (markCompleted) {
      item.status = "completed";
    }
    console.log(`[${item.type}] ${item.slug} (${article.wordCount} words)`);
  });

  if (markCompleted) {
    savePlan(plan);
  }

  console.log(`Generated ${generatedSlugs.length} articles. Slugs: ${generatedSlugs.join(",")}`);
}

main();
