import Link from "next/link";
import Breadcrumbs, { JsonLd } from "./Breadcrumbs";
import ReadingProgress from "./ReadingProgress";
import ComparisonTable from "./ComparisonTable";
import AmazonProductCard from "./AmazonProductCard";
import OpenChatButton from "./OpenChatButton";
import { ArticleData, getArticleBySlug } from "@/lib/articles";
import { CLUSTER_MAP, SITE_URL, organizationLd } from "@/lib/site";

export default function TransactionalArticleLayout({ article }: { article: ArticleData }) {
  const clusterMeta = CLUSTER_MAP[article.cluster];
  const canonicalUrl = `${SITE_URL}/${article.cluster}/${article.slug}`;
  const relatedArticles = (article.relatedSlugs || [])
    .map((s) => getArticleBySlug(s))
    .filter((a): a is ArticleData => Boolean(a));

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: article.title,
        description: article.metaDescription,
        mainEntityOfPage: canonicalUrl,
        datePublished: article.publishedAt,
        dateModified: article.updatedAt,
        image: article.imagePath ? `${SITE_URL}${article.imagePath}` : undefined,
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
      ...(article.reviewedProducts?.length
        ? [
            {
              "@type": "ItemList",
              name: article.title,
              itemListElement: article.reviewedProducts.map((p, idx) => ({
                "@type": "ListItem",
                position: idx + 1,
                name: p.name,
              })),
            },
          ]
        : []),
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
      <JsonLd data={jsonLd} />

      <div className="wrap max-w-5xl">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: clusterMeta?.shortName || article.cluster, href: `/${article.cluster}` },
            { label: article.title },
          ]}
        />

        {/* Hero + Above-the-fold Photo */}
        <header className="grid gap-7 lg:grid-cols-12 items-center mb-8">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#b45309] mb-2.5">
              <span>{clusterMeta?.eyebrow || "Buyer's Guide"}</span>
              <span>·</span>
              <span>{article.wordCount.toLocaleString()} words</span>
              <span>·</span>
              <span>Updated {article.updatedAt}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0f1f29] leading-tight">
              {article.title}
            </h1>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              {article.directAnswer}
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a href="#comparison" className="btn btn-buy text-xs sm:text-sm py-2.5 px-5">
                Jump to Comparison Table
              </a>
              <Link href="/#calculator" className="btn btn-ghost text-xs sm:text-sm py-2.5 px-5">
                Run Break-Even Math
              </Link>
            </div>
          </div>

          {article.imagePath && (
            <div className="lg:col-span-5 overflow-hidden rounded-3xl border border-[var(--line)] bg-slate-100 shadow-sm">
              <img
                src={article.imagePath}
                alt={article.imageAlt || article.title}
                width={article.imageWidth || 800}
                height={article.imageHeight || 533}
                className="h-full w-full object-cover"
              />
            </div>
          )}
        </header>

        {/* Above-the-fold Quick Comparison Table */}
        {article.comparisonTable && article.comparisonTable.length > 0 && (
          <section id="comparison" className="mb-10">
            <h2 className="text-2xl font-extrabold text-[#0f1f29] mb-2">
              Quick Lens Comparison &amp; Break-Even Summary
            </h2>
            <ComparisonTable rows={article.comparisonTable} />
          </section>
        )}

        {/* Primary Amazon Highlight Card */}
        <AmazonProductCard
          badge={article.amazonFocus.badge}
          title={article.amazonFocus.title}
          subtitle={article.amazonFocus.subtitle}
          specs={article.amazonFocus.specs}
          priceEstimateUS={article.amazonFocus.priceEstimateUS}
          queryUS={article.amazonFocus.queryUS}
          queryES={article.amazonFocus.queryES}
          ctaLabel="Check Top Pick on Amazon"
        />

        {/* Detailed Reviewed Products */}
        {article.reviewedProducts && article.reviewedProducts.length > 0 && (
          <section className="my-10 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0f1f29]">
              In-Depth Lens Reviews &amp; Rent vs. Buy Breakdown
            </h2>
            {article.reviewedProducts.map((prod, idx) => (
              <div
                key={idx}
                className="rounded-3xl border border-[var(--line)] bg-white p-6 sm:p-7 shadow-2xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="rounded-full bg-[#0e7c7b]/10 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#095958]">
                    #{idx + 1} · {prod.badge}
                  </span>
                  <div className="flex flex-wrap gap-3 text-xs font-bold text-slate-600">
                    <span>Retail: {prod.retailPrice}</span>
                    <span>·</span>
                    <span>Rental: {prod.rentalEstimate}</span>
                    <span>·</span>
                    <span className="text-[#095958]">Resale: {prod.resaleRetention}</span>
                  </div>
                </div>

                <h3 className="text-xl sm:text-2xl font-extrabold text-[#0f1f29]">
                  {prod.name}
                </h3>

                <ul className="mt-3 flex flex-wrap gap-2 text-xs text-slate-700">
                  {prod.specs.map((s, sIdx) => (
                    <li
                      key={sIdx}
                      className="rounded-lg bg-slate-50 border border-[var(--line)] px-3 py-1 font-medium"
                    >
                      {s}
                    </li>
                  ))}
                </ul>

                <p className="mt-4 text-sm sm:text-base text-slate-700 leading-relaxed">
                  {prod.summary}
                </p>
                <p className="mt-2 text-sm font-semibold text-[#0f1f29]">
                  Ideal photographer: <span className="font-normal text-slate-700">{prod.bestFor}</span>
                </p>

                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl bg-emerald-50/70 border border-emerald-200 p-4">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-emerald-800 mb-1.5">
                      Pros
                    </p>
                    <ul className="list-disc pl-4 space-y-1 text-xs sm:text-sm text-emerald-950">
                      {prod.pros.map((pro, pIdx) => (
                        <li key={pIdx}>{pro}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-xl bg-amber-50/70 border border-amber-200 p-4">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-amber-900 mb-1.5">
                      Cons
                    </p>
                    <ul className="list-disc pl-4 space-y-1 text-xs sm:text-sm text-amber-950">
                      {prod.cons.map((con, cIdx) => (
                        <li key={cIdx}>{con}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-5">
                  <AmazonProductCard
                    badge="Live Availability"
                    title={prod.name}
                    subtitle={`Check current US/EU pricing and bundle options (${prod.retailPrice} est.).`}
                    priceEstimateUS={prod.retailPrice}
                    queryUS={prod.amazonQueryUS}
                    queryES={prod.amazonQueryES}
                    ctaLabel={`View ${prod.name} on Amazon`}
                  />
                </div>
              </div>
            ))}
          </section>
        )}

        {/* Extra Analytical Sections */}
        {article.sections && article.sections.length > 0 && (
          <div className="my-9 space-y-7">
            {article.sections.map((sec, idx) => (
              <section key={idx} className="space-y-3">
                <h2 className="text-2xl font-extrabold text-[#0f1f29]">{sec.heading}</h2>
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
        )}

        {/* Buying Guide */}
        {article.buyingGuide && (
          <section className="my-9 rounded-3xl border border-[var(--line)] bg-[#f0f7f9]/65 p-6 sm:p-8 space-y-3">
            <h2 className="text-2xl font-extrabold text-[#0f1f29]">
              {article.buyingGuide.heading}
            </h2>
            {article.buyingGuide.paragraphs.map((p, idx) => (
              <p key={idx} className="text-sm sm:text-base text-slate-700 leading-relaxed">
                {p}
              </p>
            ))}
          </section>
        )}

        {/* Internal Links */}
        {relatedArticles.length > 0 && (
          <section className="my-9 rounded-2xl border border-[var(--line)] bg-white p-6">
            <h2 className="text-lg font-extrabold text-[#0f1f29] mb-3">
              Related Guides in {clusterMeta?.shortName || article.cluster}
            </h2>
            <div className="grid gap-3 sm:grid-cols-3">
              {relatedArticles.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/${rel.cluster}/${rel.slug}`}
                  className="rounded-xl border border-[var(--line)] bg-slate-50 p-4 hover:border-[#0e7c7b] transition no-underline"
                >
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0e7c7b]">
                    {rel.type === "transactional" ? "Comparison" : "How-To Guide"}
                  </span>
                  <p className="mt-1 text-sm font-bold text-[#0f1f29]">{rel.title}</p>
                </Link>
              ))}
            </div>
            <div className="mt-4">
              <OpenChatButton
                prompt={`Compare the top lenses in "${article.primaryKeyword}" for my shooting schedule.`}
                className="text-xs font-bold text-[#095958] hover:underline cursor-pointer"
              >
                → Need a personalized recommendation? Ask LensBreakeven AI
              </OpenChatButton>
            </div>
          </section>
        )}

        {/* Buyer FAQs */}
        {article.faqs && article.faqs.length > 0 && (
          <section className="my-9">
            <h2 className="text-2xl font-extrabold text-[#0f1f29] mb-4">
              Buyer Frequently Asked Questions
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
