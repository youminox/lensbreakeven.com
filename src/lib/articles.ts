import fs from "node:fs";
import path from "node:path";

export interface ArticleFaq {
  question: string;
  answer: string;
}

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface ComparisonRow {
  model: string;
  mount: string;
  retailPrice: string;
  rentalPerShoot: string;
  breakevenShoots: string;
  bestFor: string;
  amazonQueryUS: string;
  amazonQueryES?: string;
}

export interface ReviewedProduct {
  name: string;
  badge: string;
  retailPrice: string;
  rentalEstimate: string;
  resaleRetention: string;
  specs: string[];
  summary: string;
  bestFor: string;
  pros: string[];
  cons: string[];
  amazonQueryUS: string;
  amazonQueryES?: string;
}

export interface ArticleData {
  id: string;
  type: "informational" | "transactional";
  cluster: string;
  slug: string;
  title: string;
  metaDescription: string;
  primaryKeyword: string;
  directAnswer: string;
  publishedAt: string;
  updatedAt: string;
  wordCount: number;
  targetTransactionalSlug: string;
  relatedSlugs: string[];
  amazonFocus: {
    title: string;
    subtitle: string;
    queryUS: string;
    queryES?: string;
    priceEstimateUS: string;
    badge: string;
    specs?: string[];
  };
  imagePath?: string | null;
  imageAlt?: string | null;
  imageWidth?: number | null;
  imageHeight?: number | null;
  sections: ArticleSection[];
  dataTable?: {
    caption: string;
    headers: string[];
    rows: string[][];
  };
  comparisonTable?: ComparisonRow[];
  reviewedProducts?: ReviewedProduct[];
  buyingGuide?: {
    heading: string;
    paragraphs: string[];
  };
  faqs: ArticleFaq[];
}

export interface ArticleMeta {
  id: string;
  type: "informational" | "transactional";
  cluster: string;
  slug: string;
  title: string;
  metaDescription: string;
  primaryKeyword: string;
  wordCount: number;
  imagePath?: string | null;
  imageAlt?: string | null;
  imageWidth?: number | null;
  imageHeight?: number | null;
}

const ARTICLES_DIR = path.join(process.cwd(), "src", "content", "articles");

let _cachedAllMeta: ArticleMeta[] | null = null;
const _cachedBySlug = new Map<string, ArticleData>();

export function getAllArticleSlugs(): string[] {
  if (!fs.existsSync(ARTICLES_DIR)) return [];
  return fs
    .readdirSync(ARTICLES_DIR)
    .filter((f) => f.endsWith(".json"))
    .map((f) => f.replace(/\.json$/, ""));
}

export function getArticleBySlug(slug: string): ArticleData | null {
  if (_cachedBySlug.has(slug)) {
    return _cachedBySlug.get(slug)!;
  }
  const filePath = path.join(ARTICLES_DIR, `${slug}.json`);
  if (!fs.existsSync(filePath)) return null;
  try {
    const raw = fs.readFileSync(filePath, "utf8");
    const parsed = JSON.parse(raw) as ArticleData;
    _cachedBySlug.set(slug, parsed);
    return parsed;
  } catch {
    return null;
  }
}

export function getCompletedArticlesMeta(): ArticleMeta[] {
  if (_cachedAllMeta) return _cachedAllMeta;
  const slugs = getAllArticleSlugs();
  const list: ArticleMeta[] = [];
  for (const slug of slugs) {
    const art = getArticleBySlug(slug);
    if (!art) continue;
    list.push({
      id: art.id,
      type: art.type,
      cluster: art.cluster,
      slug: art.slug,
      title: art.title,
      metaDescription: art.metaDescription,
      primaryKeyword: art.primaryKeyword,
      wordCount: art.wordCount,
      imagePath: art.type === "transactional" ? art.imagePath || null : null,
      imageAlt: art.type === "transactional" ? art.imageAlt || null : null,
      imageWidth: art.type === "transactional" ? art.imageWidth || 800 : null,
      imageHeight: art.type === "transactional" ? art.imageHeight || 533 : null,
    });
  }
  _cachedAllMeta = list;
  return list;
}

export function getArticlesByCluster(cluster: string): ArticleMeta[] {
  return getCompletedArticlesMeta().filter((a) => a.cluster === cluster);
}

export function getFeaturedTransactionalArticles(limit = 6): ArticleMeta[] {
  const all = getCompletedArticlesMeta().filter(
    (a) => a.type === "transactional" && Boolean(a.imagePath)
  );
  // Pick diverse clusters first
  const seenClusters = new Set<string>();
  const diverse: ArticleMeta[] = [];
  for (const item of all) {
    if (!seenClusters.has(item.cluster)) {
      seenClusters.add(item.cluster);
      diverse.push(item);
      if (diverse.length >= limit) return diverse;
    }
  }
  for (const item of all) {
    if (!diverse.includes(item)) {
      diverse.push(item);
      if (diverse.length >= limit) break;
    }
  }
  return diverse;
}
