#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const DATA_DIR = path.join(ROOT, "data");
const PLAN_PATH = path.join(DATA_DIR, "seo-plan.json");

fs.mkdirSync(DATA_DIR, { recursive: true });

function slugify(str) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const VISUAL_SETTINGS = [
  "wooden photographer studio desk with softbox rim light",
  "dark slate studio workbench with calibration chart",
  "wedding reception venue prep table with leather camera bag",
  "modern commercial tabletop product set with diffused scrim",
  "outdoor golden-hour portrait location bench",
  "clean white minimalist gear flatlay surface",
  "sports stadium sideline media bench",
  "architectural interior window ledge overlooking city skyline",
];
const VISUAL_LIGHTING = [
  "crisp natural morning window light",
  "warm late-afternoon golden-hour side light",
  "soft diffused studio octabox key light",
  "cool overcast daylight with subtle rim highlight",
  "dramatic high-contrast tungsten accent light",
];
const VISUAL_ANGLES = [
  "45-degree three-quarter editorial shot",
  "eye-level close-up showing lens barrel markings and glass",
  "overhead flatlay with neat spacing",
  "low-angle hero product shot with shallow depth of field",
];
const VISUAL_PALETTES = [
  "matte black metal, brass accents, warm walnut wood",
  "anodized charcoal, silver mount ring, cool slate",
  "deep obsidian, amber reflections, neutral linen",
  "crisp white, brushed aluminum, emerald lens coating",
];

function makeVisualBrief(index, focus) {
  const setting = VISUAL_SETTINGS[index % VISUAL_SETTINGS.length];
  const lighting = VISUAL_LIGHTING[(index * 3) % VISUAL_LIGHTING.length];
  const cameraAngle = VISUAL_ANGLES[(index * 5) % VISUAL_ANGLES.length];
  const palette = VISUAL_PALETTES[(index * 7) % VISUAL_PALETTES.length];
  return {
    subject: `${focus} camera lens`,
    action: "mounted or resting beside a lens hood and protective case",
    setting,
    lighting,
    palette,
    cameraAngle,
  };
}

// Each cluster has mutually exclusive dimensions so every single one of the 900 URLs
// targets a distinct photographer query with zero keyword cannibalization.
const CLUSTER_SPECS = [
  {
    cluster: "wedding-lenses",
    transCount: 100,
    infoCount: 12,
    bases: [
      { focus: "24-70mm f/2.8 standard zoom", scenarios: ["outdoor garden ceremonies", "dim church receptions", "first-look portraits", "cocktail hour candids", "destination beach weddings", "barn and rustic venues", "hotel ballroom receptions", "elopement hiking shoots", "second-shooter coverage", "hybrid photo and video weddings"] },
      { focus: "70-200mm f/2.8 telephoto zoom", scenarios: ["long-aisle cathedral ceremonies", "candid toast reactions", "sunset couple portraits", "outdoor estate weddings", "low-light reception dancing", "back-of-church vows", "bridal party group compression", "ring exchange close-ups", "destination tent receptions", "two-camera harness setups"] },
      { focus: "35mm f/1.4 documentary prime", scenarios: ["getting-ready hotel rooms", "crowded dance floors", "environmental bridal portraits", "documentary wedding storytelling", "dim candlelit dinners", "urban courthouse weddings", "sparkler exit shots", "tight bridal suite prep", "rainy-day indoor ceremonies", "editorial film-style weddings"] },
      { focus: "50mm f/1.2 vs f/1.4 prime", scenarios: ["golden-hour bride and groom", "low-light reception candids", "editorial veil portraits", "intimate backyard weddings", "solo wedding photographers", "minimalist two-lens kits", "city hall elopements", "velvet-bokeh detail shots", "evening portrait sessions", "dual-slot mirrorless bodies"] },
      { focus: "85mm f/1.4 vs f/1.8 prime", scenarios: ["ceremony compression portraits", "reception speech close-ups", "flattering bridal headshots", "outdoor park formals", "winter indoor ceremonies", "lightweight travel weddings", "budget second-body kits", "sunset silhouette portraits", "mother-of-bride candid moments", "formal family portraits"] },
    ],
    mounts: ["Sony E-Mount", "Canon RF"],
    infoTopics: [
      { kw: "how to calculate wedding lens rental vs buy break-even", title: "How to Calculate Wedding Lens Rental vs. Buy Break-Even Per Season" },
      { kw: "should wedding photographers rent or buy a 70-200mm f/2.8", title: "Should Wedding Photographers Rent or Buy a 70-200mm f/2.8?" },
      { kw: "how many weddings per year justify buying f/1.2 prime lenses", title: "How Many Weddings Per Year Justify Buying f/1.2 Prime Lenses?" },
      { kw: "wedding lens insurance vs rental damage waiver cost breakdown", title: "Wedding Lens Insurance vs. Rental Damage Waiver Cost Breakdown" },
      { kw: "two-lens vs three-lens wedding kit cost per event", title: "Two-Lens vs. Three-Lens Wedding Kit: Cost Per Event Math" },
      { kw: "when to rent backup wedding lenses instead of owning spares", title: "When to Rent Backup Wedding Lenses Instead of Owning Spares" },
      { kw: "35mm and 85mm prime combo vs 24-70mm zoom wedding roi", title: "35mm + 85mm Prime Combo vs. 24-70mm Zoom: Wedding ROI" },
      { kw: "how wedding lens depreciation affects 3-year resale value", title: "How Wedding Lens Depreciation Affects 3-Year Resale Value" },
      { kw: "shipping deadlines for weekend wedding lens rentals in the us", title: "Shipping Deadlines & Buffer Days for Weekend Wedding Lens Rentals" },
      { kw: "low-light reception aperture math f/1.4 vs f/2.8 iso noise", title: "Low-Light Reception Aperture Math: f/1.4 vs. f/2.8 ISO Trade-Offs" },
      { kw: "what to check on a rented wedding lens before ceremony day", title: "Pre-Ceremony Checklist: What to Test on a Rented Wedding Lens" },
      { kw: "tax write-off section 179 vs rental deductions for wedding lenses", title: "Buying vs. Renting Wedding Lenses: US Tax Deduction Basics" },
    ],
  },
  {
    cluster: "portrait-lenses",
    transCount: 100,
    infoCount: 12,
    bases: [
      { focus: "85mm f/1.4 vs f/1.8 portrait prime", scenarios: ["outdoor senior portraits", "corporate executive headshots", "studio beauty lighting", "maternity golden hour", "family park sessions", "editorial fashion lookbooks", "actor casting headshots", "boudoir natural window light", "engagement park walks", "high-volume school portraits"] },
      { focus: "50mm f/1.2 vs f/1.8 portrait prime", scenarios: ["environmental studio portraits", "lifestyle family in-home shoots", "editorial street fashion", "full-body lookbook sessions", "small-room natural light", "newborn lifestyle sessions", "musician promo portraits", "couple lifestyle sessions", "creative prism portraits", "travel portrait retainers"] },
      { focus: "105mm f/1.4 & f/2.8 portrait prime", scenarios: ["headshot background compression", "dramatic studio strobes", "runway and backstage fashion", "outdoor autumn foliage portraits", "tight crop beauty retouching", "equestrian and pet portraits", "dramatic bokeh city nights", "corporate conference booths", "high-fashion editorial covers", "studio gelled portraits"] },
      { focus: "135mm f/1.8 telephoto prime", scenarios: ["creamy bokeh outdoor portraits", "distant candid street portraits", "theatrical stage portraits", "sports athlete media day", "sunset beach portraits", "cherry blossom mini-sessions", "fashion runway pit", "architectural backdrop portraits", "isolated subject compression", "luxury brand campaigns"] },
      { focus: "28-70mm f/2 & 35-150mm portrait zoom", scenarios: ["fast-paced studio lookbooks", "multi-outfit senior sessions", "corporate event headshots", "location editorial shoots", "family mini-session marathons", "celebrity red-carpet arrivals", "hybrid portrait and reel shoots", "one-lens travel portrait kits", "indoor mall or loft studios", "rainy outdoor portrait pivots"] },
    ],
    mounts: ["Sony E", "Canon RF"],
    infoTopics: [
      { kw: "85mm vs 50mm vs 135mm portrait lens distortion and working distance", title: "85mm vs. 50mm vs. 135mm: Portrait Working Distance & Perspective" },
      { kw: "how many portrait sessions to break even on an 85mm f/1.2", title: "How Many Portrait Sessions to Break Even on an 85mm f/1.2 Lens?" },
      { kw: "should headshot photographers buy or rent a 70-200mm f/2.8", title: "Should Headshot Photographers Buy or Rent a 70-200mm f/2.8?" },
      { kw: "portrait lens rental cost per mini-session day in the us", title: "Calculating Portrait Lens Rental Cost Per Mini-Session Day" },
      { kw: "why third-party 85mm f/1.4 lenses beat oem f/1.2 on roi", title: "Why Third-Party 85mm f/1.4 Lenses Often Beat OEM f/1.2 on ROI" },
      { kw: "studio strobe sync and sharpness sweet spots for portrait primes", title: "Studio Strobe Aperture Sweet Spots: f/1.4 vs. f/8 Sharpness" },
      { kw: "how to price portrait packages to cover lens ownership costs", title: "How to Price Portrait Packages to Cover Gear Depreciation" },
      { kw: "used portrait prime inspection focus breathing and decentering", title: "Inspecting Used Portrait Primes for Decentering & Focus Shift" },
      { kw: "aps-c 56mm f/1.4 vs full-frame 85mm f/1.8 portrait cost math", title: "APS-C 56mm f/1.4 vs. Full-Frame 85mm f/1.8: Cost & Bokeh Math" },
      { kw: "manual focus vintage portrait lenses vs modern af break-even", title: "Vintage Manual Portrait Lenses vs. Modern AF: When Cheap Glass Costs More" },
      { kw: "eye-af tracking accuracy across third-party portrait lenses", title: "Eye-AF Tracking Reliability on Sigma & Tamron Portrait Lenses" },
      { kw: "building a 2-lens portrait studio kit under 1800 dollars", title: "How to Build a Two-Lens Portrait Studio Kit Under $1,800" },
    ],
  },
  {
    cluster: "product-macro-lenses",
    transCount: 85,
    infoCount: 10,
    bases: [
      { focus: "90mm & 100mm f/2.8 1:1 macro lens", scenarios: ["jewelry and watch e-commerce", "cosmetics and skincare bottles", "artisan food and cocktail styling", "amazon fba product white-background", "watchmaking and micro-engraving", "botanical and floral macro", "craft beer and beverage cans", "skincare texture swatches", "dental and medical documentation", "collectible coin and stamp archiving"] },
      { focus: "50mm & 60mm macro lens", scenarios: ["overhead flatlay food photography", "small tabletop studio boxes", "apparel fabric texture close-ups", "bakery and pastry menu shoots", "handmade ceramic and pottery", "candle and soap e-commerce", "board game component shoots", "coffee roaster packaging", "desk accessory flatlays", "compact light-tent setups"] },
      { focus: "tilt-shift 45mm & 90mm commercial lens", scenarios: ["luxury watch plane-of-focus", "beverage bottle label alignment", "overhead menu perspective control", "industrial hardware catalogs", "cosmetic bottle reflection control", "high-end furniture vignettes", "architectural model shoots", "studio tabletop focus stacking", "editorial still-life campaigns", "commercial food magazine spreads"] },
      { focus: "24-70mm & 24-105mm commercial zoom", scenarios: ["ecommerce lifestyle brand retainers", "restaurant menu and interior combo", "apparel lookbook studio shoots", "unpacking and how-to video", "furniture showroom catalogs", "tech gadget review B-roll", "fitness gear studio shoots", "pet product lifestyle sets", "home decor brand campaigns", "multi-angle Amazon A+ content"] },
      { focus: "85mm & 135mm tabletop studio telephoto", scenarios: ["splash and pour beverage shoots", "glassware and bottle reflections", "luxury watch studio lighting", "cosmetic bottle hero shots", "artisan ceramic studio stills"] },
    ],
    mounts: ["Full-Frame", "APS-C"],
    infoTopics: [
      { kw: "1:1 macro vs extension tubes cost and image quality comparison", title: "1:1 Macro Lens vs. Extension Tubes: Cost & Sharpness Comparison" },
      { kw: "when to rent a tilt-shift lens for commercial product shoots", title: "When to Rent a Tilt-Shift Lens for Commercial Product Shoots" },
      { kw: "how many product retainers justify buying a 100mm macro", title: "How Many Product Retainers Justify Buying a 100mm Macro Lens?" },
      { kw: "focus stacking working distance for jewelry and watch photography", title: "Focus Stacking & Working Distance for Jewelry Product Shoots" },
      { kw: "diffraction limits at f/16 vs f/11 in tabletop product photography", title: "Diffraction Limits at f/16 vs. f/11 in Tabletop Product Shoots" },
      { kw: "manual macro lenses like laowa vs autofocus macro roi", title: "Manual 2:1 Macro Lenses vs. Autofocus 1:1 Macro: ROI Analysis" },
      { kw: "lighting budget vs lens budget for amazon product photography", title: "Lighting Budget vs. Lens Budget for E-Commerce Product Shoots" },
      { kw: "calculating gear day-rate markup on commercial product invoices", title: "How to Bill Lens Rental or Gear Depreciation on Product Invoices" },
      { kw: "50mm macro vs 90mm macro for small home tabletop studios", title: "50mm Macro vs. 90mm Macro for Small Home Tabletop Studios" },
      { kw: "used macro lens inspection helicoid stiffness and dust", title: "Inspecting a Used Macro Lens: Helicoid Play & Internal Dust" },
    ],
  },
  {
    cluster: "sony-e-mount",
    transCount: 90,
    infoCount: 10,
    bases: [
      { focus: "Sony GM II vs Sigma Art vs Tamron G2", scenarios: ["Sony A7 IV wedding kits", "Sony A7R V high-resolution landscapes", "Sony A7S III low-light video", "Sony A9 III 120fps sports", "Sony A1 flagship hybrid work", "Sony A7C II compact travel", "Sony ZV-E1 creator vlogging", "Sony FX3 commercial cinema", "Sony A7 III budget pro kits", "dual-body Sony event setups"] },
      { focus: "Sony FE prime 20mm 24mm 35mm 50mm 85mm", scenarios: ["street and documentary walkaround", "astrophotography Milky Way", "portrait bokeh on A7 IV", "real estate interiors on A7R V", "gimbal run-and-gun video", "lightweight travel kits", "low-light concert pits", "studio fashion tether shoots", "environmental editorial work", "compact everyday carry"] },
      { focus: "Sony E-mount APS-C Sigma & Tamron", scenarios: ["Sony A6700 hybrid creators", "Sony ZV-E10 II YouTube studios", "Sony A6400 budget travel", "wildlife crop-factor reach", "youth sports sidelines", "lightweight hiking photography", "budget wedding second body", "indoor vlog talking-head", "product flatlay on APS-C", "compact street photography"] },
    ],
    mounts: ["Full-Frame FE", "APS-C E", "Cinema FX"],
    infoTopics: [
      { kw: "sony gm ii vs sigma art resale value after 3 years", title: "Sony GM II vs. Sigma Art: 3-Year US Resale Value Comparison" },
      { kw: "sony 15fps third-party burst limit explained for a9 and a1", title: "Sony 15fps Third-Party Lens Burst Cap Explained (A9 & A1)" },
      { kw: "best sony e-mount lens rental strategy for occasional tele shoots", title: "Sony E-Mount Rental Strategy for Occasional Telephoto Shoots" },
      { kw: "sony a7 iv kit lens upgrade path without wasting money", title: "Sony A7 IV Kit Lens Upgrade Path: Rent First or Buy Used?" },
      { kw: "tamron 67mm unified filter thread savings across sony lenses", title: "How Tamron's 67mm Filter Thread Saves Money Across Sony Kits" },
      { kw: "sony active stabilization vs lens oss for handheld video", title: "Sony Active IBIS vs. Lens OSS: Do You Need Stabilized Glass?" },
      { kw: "sony fe 24-70mm gm i vs gm ii used price drop math", title: "Sony 24-70mm GM I vs. GM II: Used Price Drop & Break-Even Math" },
      { kw: "buying grey market vs authorized us sony lenses warranty risk", title: "Grey Market vs. US Authorized Sony Lenses: Resale & Repair Risk" },
      { kw: "aps-c lenses on full-frame sony bodies crop mode trade-offs", title: "Using Sony APS-C Lenses on Full-Frame Bodies: Resolution & Cost" },
      { kw: "how to check sony e-mount firmware and weather gasket wear", title: "Used Sony E-Mount Inspection: Firmware, Contacts & Mount Gasket" },
    ],
  },
  {
    cluster: "canon-rf-mount",
    transCount: 85,
    infoCount: 10,
    bases: [
      { focus: "Canon RF L-Series zooms 24-70 28-70 70-200", scenarios: ["Canon R5 Mark II weddings", "Canon R6 Mark II event work", "Canon R8 lightweight pro kits", "Canon R3 sports journalism", "Canon R5 C hybrid cinema", "corporate conference coverage", "outdoor family portraits", "editorial studio tethering", "travel documentary shoots", "low-light concert coverage"] },
      { focus: "Canon RF primes 35mm 50mm 85mm 135mm", scenarios: ["Canon RF 50mm f/1.2L vs f/1.8", "Canon RF 85mm f/1.2L vs f/2 Macro", "Canon RF 35mm f/1.4L VCM hybrid", "Canon RF 28mm pancake travel", "Canon RF 135mm f/1.8L IS portraits", "budget RF non-L primes", "wedding ceremony dual-body", "studio beauty headshots", "street documentary walkaround", "low-light reception candids"] },
      { focus: "Canon RF-S & EF adapted via Control Ring", scenarios: ["Canon R7 wildlife and sports", "Canon R10 travel creators", "Canon R50 starter upgrade", "EF 70-200mm f/2.8L III adapted", "EF 24-70mm f/2.8L II adapted", "Sigma EF Art adapted to RF", "budget cinema EF primes on R5", "used EF L-glass savings", "Control Ring ND adapter workflow", "hybrid RF + EF transition kits"] },
    ],
    mounts: ["Canon RF", "EF-to-RF", "Canon RF-S"],
    infoTopics: [
      { kw: "canon ef l-series on rf adapter vs native rf cost comparison", title: "Canon EF L-Series on RF Adapter vs. Native RF: Real Cost Math" },
      { kw: "when to rent canon rf 28-70mm f/2l instead of buying", title: "When to Rent the Canon RF 28-70mm f/2L Instead of Buying" },
      { kw: "canon rf non-l stm primes vs l-series break-even shoots", title: "Canon RF STM Primes vs. L-Series: Break-Even Shoot Comparison" },
      { kw: "canon rf 70-200mm f/2.8l vs f/4l weight and rental roi", title: "Canon RF 70-200mm f/2.8L vs. f/4L: Weight, Price & Rental ROI" },
      { kw: "sigma and tamron rf-s lenses what canon allows on aps-c", title: "Third-Party Canon RF-S Lenses: Compatibility & Value Breakdown" },
      { kw: "canon control ring adapter vs drop-in filter adapter cost", title: "Canon Control Ring vs. Drop-In Filter EF-RF Adapter Cost Math" },
      { kw: "why canon rf L lenses hold 75 percent resale value in the us", title: "Why Canon RF L-Series Lenses Hold 75%+ US Resale Value" },
      { kw: "canon r8 kit upgrade best first prime and zoom roi", title: "Canon R8 Upgrade Path: Highest-ROI First Prime & Zoom" },
      { kw: "inspecting used canon ef and rf ultrasonic motors for squeak", title: "Inspecting Used Canon EF & RF Lenses for USM Squeak & IS Drift" },
      { kw: "canon rf 24-105mm f/4l vs f/2.8l z rental vs purchase math", title: "Canon RF 24-105mm f/4L vs. f/2.8L Z: Rent vs. Buy Analysis" },
    ],
  },
  {
    cluster: "nikon-z-mount",
    transCount: 80,
    infoCount: 10,
    bases: [
      { focus: "Nikon Z S-Line zooms 24-70 70-200 14-24", scenarios: ["Nikon Z8 wedding photography", "Nikon Z6 III hybrid events", "Nikon Z9 sports and wildlife", "Nikon Zf retro street & travel", "Nikon Z7 II high-res landscapes", "Nikon Z5 budget full-frame", "corporate event retainers", "architectural interior shoots", "concert low-light coverage", "two-lens pro travel kits"] },
      { focus: "Nikon Z primes 35mm 50mm 85mm 135mm", scenarios: ["Nikon Z 50mm f/1.8 S vs f/1.2 S", "Nikon Z 85mm f/1.8 S vs f/1.2 S", "Nikon Z 135mm f/1.8 S Plena", "Nikon Z 28mm & 40mm SE compact", "Nikon Z 35mm f/1.4 vs f/1.8 S", "Tamron 35-150mm Z-Mount", "golden-hour portraits", "studio headshot setups", "street documentary walkaround", "low-light wedding receptions"] },
      { focus: "Nikon Z DX & F-Mount FTZ II adapted", scenarios: ["Nikon Z50 II creator kits", "Nikon Zfc retro travel", "Nikon Z30 YouTube vlogging", "AF-S 70-200mm f/2.8E FL on FTZ", "Sigma F-Mount Art on FTZ II", "used F-mount primes on Z6 III", "budget wildlife telephoto", "macro F-mount on FTZ II", "transitional Nikon DSLR kits", "compact DX travel zooms"] },
    ],
    mounts: ["Nikon Z", "FTZ Adapted", "Nikon Z DX"],
    infoTopics: [
      { kw: "nikon z f/1.8 s primes vs f/1.2 s cost per shoot math", title: "Nikon Z f/1.8 S Primes vs. f/1.2 S: Cost Per Shoot Break-Even" },
      { kw: "using nikon f-mount lenses on ftz ii vs buying native z glass", title: "Nikon F-Mount on FTZ II vs. Native Z Glass: Upgrade ROI" },
      { kw: "should you rent or buy the nikon z 135mm f/1.8 s plena", title: "Should You Rent or Buy the Nikon Z 135mm f/1.8 S Plena?" },
      { kw: "tamron and nikon z-mount rebranded zooms price comparison", title: "Tamron vs. Nikon Z-Mount Rebranded f/2.8 Zooms: Price & Resale" },
      { kw: "nikon z 24-120mm f/4 s vs 24-70mm f/2.8 s event roi", title: "Nikon Z 24-120mm f/4 S vs. 24-70mm f/2.8 S: Event ROI" },
      { kw: "nikon zf compact 28mm and 40mm se vs s-line sharpness", title: "Nikon Zf Compact 28mm & 40mm SE vs. S-Line Primes" },
      { kw: "nikon z50 ii dx lens upgrade path vs full-frame z5", title: "Nikon Z50 II DX Lens Upgrade Path vs. Moving to Full-Frame" },
      { kw: "what to check when buying a used nikon z s-line lens", title: "Used Nikon Z S-Line Inspection Checklist: OLED, Rings & Contacts" },
      { kw: "nikon z 180-600mm vs 100-400mm s rental vs buy break-even", title: "Nikon Z 180-600mm vs. 100-400mm S: Rent vs. Buy Break-Even" },
      { kw: "viltrox and third-party z-mount af primes reliability guide", title: "Third-Party Nikon Z Autofocus Primes: Reliability & Value" },
    ],
  },
  {
    cluster: "fuji-mft-l-mount",
    transCount: 75,
    infoCount: 8,
    bases: [
      { focus: "Fujifilm XF X-Mount primes & zooms", scenarios: ["Fujifilm X-T5 travel photography", "Fujifilm X-H2S sports and video", "Fujifilm X-S20 hybrid vlogging", "Fujifilm X-Pro3 street documentary", "Fujifilm X-M5 compact carry", "wedding documentary on X-Mount", "compact portrait prime kits", "weather-sealed landscape hikes", "Sigma & Tamron X-Mount value", "editorial film-simulation shoots"] },
      { focus: "Fujifilm GFX medium format lenses", scenarios: ["GFX 100 II commercial fashion", "GFX 100S II studio portraits", "architecture and interior design", "fine-art landscape prints", "editorial beauty campaigns", "product catalog tethering", "high-end wedding formals", "museum art reproduction", "medium-format rental weekends", "adapted Hasselblad or Pentax glass"] },
      { focus: "Micro Four Thirds & L-Mount lenses", scenarios: ["OM System OM-1 II wildlife", "Panasonic GH7 cinema handheld", "Panasonic S5 IIX L-Mount video", "Leica SL3 commercial hybrids", "Sigma L-Mount Art primes", "compact MFT travel hiking", "underwater housing wide lenses", "macro insect field shoots", "two-camera documentary kits", "ultralight backpack safaris"] },
    ],
    mounts: ["Fujifilm X/GFX", "MFT / L-Mount", "Hybrid Video"],
    infoTopics: [
      { kw: "why renting fujifilm gfx medium format lenses beats buying for most pros", title: "Why Renting Fujifilm GFX Medium Format Glass Often Beats Buying" },
      { kw: "fujifilm xf 16-55mm f/2.8 vs sigma 18-50mm f/2.8 cost math", title: "Fujifilm XF 16-55mm f/2.8 vs. Sigma 18-50mm f/2.8: Cost Math" },
      { kw: "micro four thirds telephoto weight and rental savings vs full-frame", title: "Micro Four Thirds Telephoto Savings vs. Full-Frame Super-Zooms" },
      { kw: "l-mount alliance sigma panasonic leica lens compatibility guide", title: "L-Mount Alliance Compatibility: Sigma, Lumix & Leica Resale Math" },
      { kw: "fujifilm x-mount lm linear motor vs older xf primes af speed", title: "Fujifilm LM Linear Motor Primes vs. Classic XF Glass: Upgrade ROI" },
      { kw: "when a commercial studio should rent gfx 110mm f/2 for campaigns", title: "When Studios Should Rent the Fujifilm GF 110mm f/2 for Campaigns" },
      { kw: "used fujifilm xf aperture ring and wr seal inspection", title: "Inspecting Used Fujifilm XF Lenses: Aperture Rings & WR Seals" },
      { kw: "panasonic s5 iix sigma art vs lumix s pro video lens roi", title: "Panasonic Lumix S Pro vs. Sigma Art L-Mount: Hybrid Video ROI" },
    ],
  },
  {
    cluster: "wide-architecture-real-estate",
    transCount: 70,
    infoCount: 8,
    bases: [
      { focus: "12-24mm & 14-24mm f/2.8 ultra-wide zoom", scenarios: ["luxury real estate interiors", "Milky Way astrophotography", "commercial hotel lobbies", "tight bathroom and kitchen listings", "dramatic architectural exteriors", "waterfall and canyon landscapes", "concert stage wide crowd shots", "automotive interior shoots", "museum exhibition halls", "time-lapse night sky rigs"] },
      { focus: "16-35mm f/2.8 & f/4 wide zoom", scenarios: ["standard residential real estate", "landscape backpacking trips", "documentary environmental portraits", "wedding reception dance floors", "editorial travel magazines", "gimbal real estate walkthroughs", "commercial office interiors", "coastal sunset seascapes", "street architecture walks", "all-in-one wide video kits"] },
      { focus: "rectilinear 14mm 20mm & tilt-shift wide prime", scenarios: ["zero-distortion skyscraper verticals", "astrocoma-free Milky Way stars", "compact real estate drone-ground match", "architectural magazine spreads", "tight urban alleyways", "night-sky aurora borealis", "interior design portfolios", "small-space Airbnb listings", "cave and slot canyon trips", "manual ultra-wide landscape kits"] },
    ],
    mounts: ["Full-Frame", "APS-C", "Mirrorless Pro"],
    infoTopics: [
      { kw: "14mm vs 16mm vs 20mm for real estate photography distortion math", title: "14mm vs. 16mm vs. 20mm for Real Estate: Distortion & Room Fit" },
      { kw: "how many real estate shoots pay off a 16-35mm f/4 vs f/2.8", title: "How Many Real Estate Shoots Pay Off a 16-35mm f/4 vs. f/2.8?" },
      { kw: "when to rent a 24mm tilt-shift for architectural retainers", title: "When to Rent a 24mm Tilt-Shift Lens for Architectural Retainers" },
      { kw: "astrophotography lens rental vs buying a 14mm f/1.8 prime", title: "Astrophotography Lens Rental vs. Buying a Fast 14mm f/1.8 Prime" },
      { kw: "bulbous front element ultra-wide filter system cost breakdown", title: "Bulbous Ultra-Wide Lenses vs. 77mm/82mm Filter Thread Cost Math" },
      { kw: "aps-c 10-18mm vs full-frame 16-35mm for budget real estate", title: "APS-C 10-18mm vs. Full-Frame 16-35mm for Real Estate ROI" },
      { kw: "coma and astigmatism testing on rented or used astro lenses", title: "How to Test Coma & Astigmatism on Used or Rented Astro Lenses" },
      { kw: "f/4 vs f/2.8 wide zoom on tripods for interior flambient shoots", title: "Why f/4 Wide Zooms Beat f/2.8 on Tripods for Interior Flambient" },
    ],
  },
  {
    cluster: "telephoto-sports-wildlife",
    transCount: 65,
    infoCount: 8,
    bases: [
      { focus: "100-400mm & 100-500mm telephoto zoom", scenarios: ["daytime youth and college soccer", "national park wildlife road trips", "airshow and aviation photography", "surf and coastal action", "trail running and marathon events", "lightweight safari carry-on kits", "horseback and rodeo arenas", "birding in flight hikes", "motorsport trackside panning", "compressed mountain landscapes"] },
      { focus: "150-600mm & 200-600mm super-telephoto", scenarios: ["backyard and marsh birding", "African safari one-off trips", "bear and moose national parks", "field hockey and lacrosse", "lunar and solar eclipse shoots", "surfing from shoreline piers", "wildlife blind hides", "budget super-telephoto ownership", "baseball outfield coverage", "coastal whale watching"] },
      { focus: "70-200mm f/2.8 & 400mm f/2.8 indoor sports", scenarios: ["high school night football", "indoor basketball and volleyball", "ice hockey through plexiglass", "swimming natatorium meets", "concert arena photo pits", "gymnastics low-light gyms", "dance recital stage coverage", "tennis tournament sidelines", "boxing and MMA ringside", "pro soccer stadium night games"] },
    ],
    mounts: ["Full-Frame", "Telephoto", "APS-C Crop"],
    infoTopics: [
      { kw: "why renting a 400mm f/2.8 or 600mm f/4 makes more sense than buying", title: "Why Renting a $12,000 Super-Telephoto Beats Buying for 95% of Pros" },
      { kw: "safari lens rental cost shipping and airline carry-on rules", title: "Safari Lens Rental Cost, Insurance & Carry-On Weight Rules" },
      { kw: "100-400mm vs 200-600mm break-even shoots for weekend wildlife", title: "100-400mm vs. 200-600mm: Break-Even Shoots for Weekend Wildlife" },
      { kw: "1.4x and 2x teleconverters vs renting a longer lens", title: "1.4x & 2x Teleconverters vs. Renting a Longer Prime: ROI & Loss" },
      { kw: "indoor high school sports f/2.8 requirement vs denoising software", title: "Indoor Sports f/2.8 Lens Cost vs. AI Denoise on f/4-6.3 Zooms" },
      { kw: "used super-telephoto inspection tripod collar and internal zoom", title: "Inspecting Used Super-Telephotos: Tripod Collar, IS & Barrel Play" },
      { kw: "monopod vs gimbal head budget when renting heavy telephoto glass", title: "Monopod vs. Gimbal Head Costs When Renting Heavy Telephotos" },
      { kw: "how many sports tournaments justify buying a 70-200mm f/2.8", title: "How Many Sports Tournaments Justify Buying a 70-200mm f/2.8?" },
    ],
  },
  {
    cluster: "rent-vs-buy-used-guides",
    transCount: 50,
    infoCount: 12,
    bases: [
      { focus: "used lens inspection & protection accessories", scenarios: ["UV and clear protective filters", "variable ND filters for video", "circular polarizer CPL filters", "dry cabinet humidity storage", "pelican hard travel cases", "padded lens pouches and wraps", "sensor and lens cleaning kits", "calibration focus target charts", "lenspen and rocket air blowers", "weather-sealed rain covers"] },
      { focus: "budget & value alternative lenses by category", scenarios: ["under 500 dollar starter primes", "under 1000 dollar pro f/2.8 zooms", "refurbished OEM vs third-party", "two-lens travel minimalist kits", "backup event lens kits", "used prime value kits", "rent-to-own alternatives"] },
    ],
    mounts: ["Universal", "Accessories", "Used Market"],
    infoTopics: [
      { kw: "how to calculate true lens cost per shoot including resale value", title: "How to Calculate True Lens Cost Per Shoot (Including Resale Value)" },
      { kw: "what to check before buying a used camera lens online or locally", title: "What to Check Before Buying a Used Camera Lens: 12-Point Audit" },
      { kw: "flashlight test for fungus haze and dust inside used lenses", title: "The Flashlight Test: Spotting Fungus, Haze & Balsam Separation" },
      { kw: "lensrentals vs borrowlenses vs local camera shop total cost", title: "Online Lens Rental Shipping & Insurance vs. Local Camera Shops" },
      { kw: "how long do camera lenses hold resale value before mk ii drops", title: "How Camera Lenses Hold Resale Value Before a Mark II Release" },
      { kw: "buying refurbished vs used mint vs new lens warranty math", title: "OEM Refurbished vs. Used Mint vs. New: Warranty & Price Math" },
      { kw: "does a uv filter actually protect lens resale value or hurt optics", title: "Do Clear/UV Filters Protect Lens Resale Value or Hurt Sharpness?" },
      { kw: "how to test a used or rented lens for decentering in 5 minutes", title: "How to Test Any Used or Rented Lens for Decentering in 5 Minutes" },
      { kw: "inland marine camera insurance vs rental damage waiver math", title: "Annual Camera Gear Insurance vs. Per-Rental Damage Waivers" },
      { kw: "when to sell an underused lens and switch to renting it", title: "The 3-Shoot Rule: When to Sell an Underused Lens and Rent Instead" },
      { kw: "how humidity and fungus destroy lens resale value in storage", title: "How Humidity & Fungus Destroy Lens Resale Value (And Prevention)" },
      { kw: "rent-to-own lens programs vs buying used with a 0% apr card", title: "Rent-to-Own Lens Programs vs. Buying Used: True Cost Comparison" },
    ],
  },
];

const entries = [];
let idCounter = 1;
const usedSlugs = new Set();
const usedKeywords = new Set();

function pushEntry(entry) {
  if (usedSlugs.has(entry.slug)) {
    throw new Error(`Duplicate slug: ${entry.slug}`);
  }
  if (usedKeywords.has(entry.primaryKeyword.toLowerCase())) {
    throw new Error(`Duplicate primaryKeyword: ${entry.primaryKeyword}`);
  }
  usedSlugs.add(entry.slug);
  usedKeywords.add(entry.primaryKeyword.toLowerCase());
  entries.push(entry);
}

for (const spec of CLUSTER_SPECS) {
  const clusterTransSlugs = [];
  let tCreated = 0;

  // Build transactional items deterministically across bases x scenarios x mounts
  for (let bIdx = 0; bIdx < spec.bases.length && tCreated < spec.transCount; bIdx++) {
    const base = spec.bases[bIdx];
    for (let sIdx = 0; sIdx < base.scenarios.length && tCreated < spec.transCount; sIdx++) {
      const scenario = base.scenarios[sIdx];
      for (let mIdx = 0; mIdx < spec.mounts.length && tCreated < spec.transCount; mIdx++) {
        const mount = spec.mounts[mIdx];
        const rawKw = `best ${base.focus} for ${scenario} ${mount}`;
        const primaryKeyword = rawKw.toLowerCase().replace(/\s+/g, " ").trim();
        const slug = slugify(primaryKeyword);
        const title = `Best ${base.focus.replace(/\b\w/g, (c) => c.toUpperCase())} for ${scenario.replace(/\b\w/g, (c) => c.toUpperCase())} (${mount})`;
        const id = `lbe-${String(idCounter++).padStart(4, "0")}`;

        clusterTransSlugs.push(slug);
        pushEntry({
          id,
          type: "transactional",
          cluster: spec.cluster,
          slug,
          primaryKeyword,
          searchIntentSummary: `Commercial comparison of ${base.focus} options on ${mount} specifically for ${scenario}, including retail vs rental break-even math and Amazon US/ES buying links.`,
          title,
          targetTransactionalSlug: slug,
          amazonProductFocus: `${base.focus} ${mount} ${scenario}`,
          targetWords: "1200-1800",
          minWords: 1100,
          requiresImage: true,
          uniqueVisualBrief: makeVisualBrief(idCounter, `${base.focus} (${mount}) for ${scenario}`),
          status: "pending",
        });
        tCreated++;
      }
    }
  }

  if (tCreated !== spec.transCount) {
    throw new Error(`Cluster ${spec.cluster} generated ${tCreated} transactional, expected ${spec.transCount}`);
  }

  // Build informational items (NO images)
  for (let i = 0; i < spec.infoCount; i++) {
    const topic = spec.infoTopics[i];
    const slug = slugify(topic.kw);
    const id = `lbe-${String(idCounter++).padStart(4, "0")}`;
    const targetTransactionalSlug = clusterTransSlugs[i % clusterTransSlugs.length];

    pushEntry({
      id,
      type: "informational",
      cluster: spec.cluster,
      slug,
      primaryKeyword: topic.kw.toLowerCase(),
      searchIntentSummary: `Educational step-by-step guide answering "${topic.kw}" with formulas, US rental/resale benchmarks, and internal links to ${targetTransactionalSlug}.`,
      title: topic.title,
      targetTransactionalSlug,
      amazonProductFocus: `${spec.cluster.replace(/-/g, " ")} essential lens or inspection kit`,
      targetWords: "900-1300",
      minWords: 850,
      requiresImage: false,
      uniqueVisualBrief: null,
      status: "pending",
    });
  }
}

// Write compact 1-line-per-object JSON array
const lines = ["["];
entries.forEach((item, idx) => {
  const comma = idx < entries.length - 1 ? "," : "";
  lines.push(`  ${JSON.stringify(item)}${comma}`);
});
lines.push("]");
fs.writeFileSync(PLAN_PATH, lines.join("\n") + "\n");

const tCount = entries.filter((e) => e.type === "transactional").length;
const iCount = entries.filter((e) => e.type === "informational").length;
console.log(`Built data/seo-plan.json: ${entries.length} total (${tCount} transactional, ${iCount} informational)`);
