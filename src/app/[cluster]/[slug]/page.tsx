import { notFound } from "next/navigation";
import type { Metadata } from "next";
import InformationalArticleLayout from "@/components/InformationalArticleLayout";
import TransactionalArticleLayout from "@/components/TransactionalArticleLayout";
import { getAllArticleSlugs, getArticleBySlug } from "@/lib/articles";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export function generateStaticParams() {
  const slugs = getAllArticleSlugs();
  const params: Array<{ cluster: string; slug: string }> = [];
  for (const slug of slugs) {
    const art = getArticleBySlug(slug);
    if (art) {
      params.push({ cluster: art.cluster, slug: art.slug });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string; slug: string }>;
}): Promise<Metadata> {
  const { cluster, slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article || article.cluster !== cluster) return {};
  const url = `${SITE_URL}/${article.cluster}/${article.slug}`;
  return {
    title: article.title,
    description: article.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      title: article.title,
      description: article.metaDescription,
      url,
      type: "article",
      ...(article.type === "transactional" && article.imagePath
        ? { images: [{ url: `${SITE_URL}${article.imagePath}` }] }
        : {}),
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ cluster: string; slug: string }>;
}) {
  const { cluster, slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article || article.cluster !== cluster) {
    notFound();
  }

  if (article.type === "transactional") {
    return <TransactionalArticleLayout article={article} />;
  }
  return <InformationalArticleLayout article={article} />;
}
