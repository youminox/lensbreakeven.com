import Link from "next/link";
import Breadcrumbs, { JsonLd } from "./Breadcrumbs";
import ReadingProgress from "./ReadingProgress";
import AmazonProductCard from "./AmazonProductCard";
import OpenChatButton from "./OpenChatButton";
import { ArticleData, getArticleBySlug } from "@/lib/articles";
import { CLUSTER_MAP, SITE_URL, organizationLd } from "@/lib/site";

export default function InformationalArticleLayout({ article }: { article: ArticleData }) {
  const clusterMeta = CLUSTER_MAP[article.cluster];
  const canonicalUrl = `${SITE_URL}/${article.cluster}/${article.slug}`;
  const targetTransactional = getArticleBySlug(article.targetTransactionalSlug);
  const relatedArticles = (article.relatedSlugs || [])
    .map((s) => getArticleBySlug(s))
    .filter((a): a is ArticleData => Boolean(a));

  const articleLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: article.title,
        description: article.metaDescription,
        mainEntityOfPage: canonicalUrl,
        datePublished: article.publishedAt,
        dateModified: article.updatedAt,
        author: { "@id": `${SITE_URL}/#owner` },
        publisher: organizationLd,
        inLanguage: "en-US",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          {
            "@type": "ListItem",
            position: 2,
            name: clusterMeta?.name || article.cluster,
            item: `${SITE_URL}/${article.cluster}`,
          },
          { "@type": "ListItem", position: 3, name: article.title, item: canonicalUrl },
        ],
      },
      ...(article.faqs?.length
        ? [
            {
              "@type": "FAQPage",
              mainEntity: article.faqs.map((f) => ({
                "@type": "Question",
                name: f.question,
                acceptedAnswer: { "@type": "Answer", text: f.answer },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <article className="bg-white py-10 sm:py-14">
      <ReadingProgress />
      <JsonLd data={articleLd} />

      <div className="wrap max-w-4xl">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: clusterMeta?.shortName || article.cluster, href: `/${article.cluster}` },
            { label: article.title },
          ]}
        />

        {/* Pure typographic header — zero images on informational articles */}
        <header className="rounded-3xl border border-[var(--line)] bg-gradient-to-br from-[#f0f7f9] via-white to-slate-50 p-6 sm:p-9 mb-8">
          <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#0e7c7b] mb-3">
            <span>{clusterMeta?.eyebrow || "Photography Guide"}</span>
            <span>·</span>
            <span>{article.wordCount.toLocaleString()} words</span>
            <span>·</span>
            <span>Updated {article.updatedAt}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold text-[#0f1f29] leading-tight">
            {article.title}
          </h1>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            {article.metaDescription}
          </p>

          {/* Direct Answer Box (50–60 words for Featured Snippets & AI Overviews) */}
          <div className="mt-6 rounded-2xl border-l-4 border-[#0e7c7b] bg-white p-5 shadow-2xs">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#095958] mb-1">
              Quick Answer
            </p>
            <p className="text-sm sm:text-base font-medium text-[#0f1f29] leading-relaxed">
              {article.directAnswer}
            </p>
          </div>
        </header>

        {/* Main Body Sections */}
        <div className="prose prose-slate max-w-none space-y-8">
          {article.sections.map((sec, idx) => (
            <section key={idx} className="space-y-3">
              <h2 className="text-2xl font-extrabold text-[#0f1f29] pt-2">{sec.heading}</h2>
              {sec.paragraphs.map((p, pIdx) => (
                <p key={pIdx} className="text-base text-slate-700 leading-relaxed">
                  {p}
                </p>
              ))}
              {sec.bullets && sec.bullets.length > 0 && (
                <ul className="list-disc pl-6 space-y-1.5 text-slate-700 text-base">
                  {sec.bullets.map((b, bIdx) => (
                    <li key={bIdx}>{b}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {/* Structured HTML Data Table */}
        {article.dataTable && article.dataTable.rows.length > 0 && (
          <section className="my-9">
            <h2 className="text-xl font-extrabold text-[#0f1f29] mb-3">
              {article.dataTable.caption}
            </h2>
            <div className="overflow-x-auto rounded-2xl border border-[var(--line)] bg-white">
              <table className="w-full text-left text-xs sm:text-sm border-collapse">
                <thead className="bg-[#0f1f29] text-white">
                  <tr>
                    {article.dataTable.headers.map((h, i) => (
                      <th key={i} className="px-4 py-3 font-bold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--line)]">
                  {article.dataTable.rows.map((row, rIdx) => (
                    <tr key={rIdx} className="hover:bg-[#f0f7f9]/50">
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={`px-4 py-3 ${cIdx === 0 ? "font-bold text-[#0f1f29]" : "text-slate-700"}`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Contextual Amazon Product Recommendation */}
        <AmazonProductCard
          badge={article.amazonFocus.badge}
          title={article.amazonFocus.title}
          subtitle={article.amazonFocus.subtitle}
          specs={article.amazonFocus.specs}
          priceEstimateUS={article.amazonFocus.priceEstimateUS}
          queryUS={article.amazonFocus.queryUS}
          queryES={article.amazonFocus.queryES}
          ctaLabel="Check Current Price on Amazon"
        />

        {/* Internal Links: Pillar Transactional + Related Cluster Articles */}
        <section className="my-9 rounded-2xl border border-[var(--line)] bg-[#f0f7f9]/60 p-6">
          <h2 className="text-lg font-extrabold text-[#0f1f29] mb-3">
            Next Steps &amp; Related Lens Comparisons
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {targetTransactional && (
              <Link
                href={`/${targetTransactional.cluster}/${targetTransactional.slug}`}
                className="rounded-xl border border-[#0e7c7b]/30 bg-white p-4 hover:border-[#0e7c7b] transition no-underline"
              >
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#b45309]">
                  Buyer&apos;s Guide
                </span>
                <p className="mt-1 text-sm font-bold text-[#0f1f29]">{targetTransactional.title}</p>
              </Link>
            )}
            {relatedArticles.map((rel) => (
              <Link
                key={rel.slug}
                href={`/${rel.cluster}/${rel.slug}`}
                className="rounded-xl border border-[var(--line)] bg-white p-4 hover:border-[#0e7c7b] transition no-underline"
              >
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0e7c7b]">
                  {rel.type === "transactional" ? "Lens Comparison" : "Related Guide"}
                </span>
                <p className="mt-1 text-sm font-bold text-[#0f1f29]">{rel.title}</p>
              </Link>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link href="/#calculator" className="text-xs font-bold text-[#0e7c7b] hover:underline no-underline">
              → Run your numbers in the Lens Break-Even Calculator
            </Link>
            <OpenChatButton
              prompt={`Can you help me apply "${article.primaryKeyword}" to my camera kit?`}
              className="text-xs font-bold text-[#095958] hover:underline cursor-pointer"
            >
              → Ask LensBreakeven AI about your kit
            </OpenChatButton>
          </div>
        </section>

        {/* FAQs */}
        {article.faqs && article.faqs.length > 0 && (
          <section className="my-9">
            <h2 className="text-2xl font-extrabold text-[#0f1f29] mb-4">
              Frequently Asked Questions
            </h2>
            <div className="space-y-3">
              {article.faqs.map((faq, idx) => (
                <details
                  key={idx}
                  open={idx === 0}
                  className="rounded-2xl border border-[var(--line)] bg-white p-5"
                >
                  <summary className="cursor-pointer font-bold text-[#0f1f29] text-base">
                    {faq.question}
                  </summary>
                  <p className="mt-2.5 text-sm sm:text-base text-slate-700 leading-relaxed">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
