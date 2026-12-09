import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Breadcrumbs, { JsonLd } from "@/components/Breadcrumbs";
import { CLUSTER_MAP, CLUSTERS, SITE_URL } from "@/lib/site";
import { getArticlesByCluster } from "@/lib/articles";

export const dynamic = "force-static";

export function generateStaticParams() {
  return CLUSTERS.map((c) => ({ cluster: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string }>;
}): Promise<Metadata> {
  const { cluster } = await params;
  const meta = CLUSTER_MAP[cluster];
  if (!meta) return {};
  return {
    title: meta.name,
    description: meta.description,
    alternates: { canonical: `${SITE_URL}/${meta.slug}` },
  };
}

export default async function ClusterPage({
  params,
}: {
  params: Promise<{ cluster: string }>;
}) {
  const { cluster } = await params;
  const meta = CLUSTER_MAP[cluster];
  if (!meta) notFound();

  const articles = getArticlesByCluster(cluster);
  const transactional = articles.filter((a) => a.type === "transactional");
  const informational = articles.filter((a) => a.type === "informational");

  return (
    <div className="bg-white py-10 sm:py-14">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: meta.name,
          description: meta.description,
          url: `${SITE_URL}/${meta.slug}`,
        }}
      />
      <div className="wrap">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: meta.name }]} />

        <header className="rounded-3xl border border-[var(--line)] bg-[#f0f7f9] p-7 sm:p-10 mb-10">
          <span className="text-xs font-extrabold uppercase tracking-wider text-[#0e7c7b]">
            {meta.eyebrow}
          </span>
          <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#0f1f29]">
            {meta.name}
          </h1>
          <p className="mt-3 max-w-3xl text-base text-slate-600">{meta.description}</p>
        </header>

        {transactional.length > 0 && (
          <section className="mb-12">
            <h2 className="text-2xl font-extrabold text-[#0f1f29] mb-5">
              Lens Comparisons &amp; Buyer&apos;s Guides ({transactional.length})
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {transactional.map((art) => (
                <Link
                  key={art.slug}
                  href={`/${art.cluster}/${art.slug}`}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--line)] bg-white hover:border-[#0e7c7b] hover:shadow-md transition no-underline"
                >
                  {art.imagePath && (
                    <div className="aspect-[3/2] w-full overflow-hidden bg-slate-100">
                      <img
                        src={art.imagePath}
                        alt={art.imageAlt || art.title}
                        width={art.imageWidth || 800}
                        height={art.imageHeight || 533}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                      />
                    </div>
                  )}
                  <div className="p-5">
                    <h3 className="text-base font-extrabold text-[#0f1f29] group-hover:text-[#0e7c7b]">
                      {art.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-slate-600 line-clamp-2">
                      {art.metaDescription}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {informational.length > 0 && (
          <section>
            <h2 className="text-2xl font-extrabold text-[#0f1f29] mb-5">
              How-To &amp; Cost-Per-Shoot Guides ({informational.length})
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {informational.map((art) => (
                <Link
                  key={art.slug}
                  href={`/${art.cluster}/${art.slug}`}
                  className="rounded-2xl border border-[var(--line)] bg-slate-50/70 p-5 hover:border-[#0e7c7b] hover:bg-white transition no-underline"
                >
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#095958]">
                    Guide · {art.wordCount} words
                  </span>
                  <h3 className="mt-1.5 text-base font-extrabold text-[#0f1f29]">
                    {art.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-600 line-clamp-2">
                    {art.metaDescription}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
