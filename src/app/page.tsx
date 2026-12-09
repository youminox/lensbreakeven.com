import Link from "next/link";
import ClientEffects from "@/components/ClientEffects";
import LensBreakevenCalculator from "@/components/home/LensBreakevenCalculator";
import OpenChatButton from "@/components/OpenChatButton";
import { JsonLd } from "@/components/Breadcrumbs";
import { CLUSTERS, SITE_DOMAIN, SITE_URL } from "@/lib/site";
import { getCompletedArticlesMeta, getFeaturedTransactionalArticles } from "@/lib/articles";

export const dynamic = "force-static";

export default function HomePage() {
  const featuredTransactional = getFeaturedTransactionalArticles(6);
  const completedMeta = getCompletedArticlesMeta();
  const latestInformational = completedMeta
    .filter((a) => a.type === "informational")
    .slice(0, 6);

  const softwareLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: `${SITE_DOMAIN} Rent vs. Buy Lens Break-Even Calculator`,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: `${SITE_URL}/`,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description:
      "Compare camera lens purchase price, estimated resale value, rental rate per shoot, shipping, and insurance to find your exact break-even shoot count.",
  };

  return (
    <div className="bg-white">
      <ClientEffects />
      <JsonLd data={softwareLd} />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#f0f7f9] via-white to-white pt-12 pb-10 sm:pt-16 sm:pb-14 border-b border-[var(--line)]">
        <div className="wrap">
          <div className="max-w-3xl mb-10">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#0e7c7b]/10 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#095958] mb-4">
              US Photography Gear Economics &amp; Lens Buyer&apos;s Guide
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold text-[#0f1f29] leading-[1.08] tracking-tight">
              Know the Exact Shoot Where{" "}
              <span className="text-[#0e7c7b]">Buying Beats Renting</span>
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              Compare retail or used lens prices against US rental rates, round-trip shipping, damage waivers, and 3-year resale value—so you never overpay for glass you only use twice a year.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a href="#calculator" className="btn btn-buy">
                Calculate Lens Break-Even
              </a>
              <OpenChatButton
                prompt="Should I rent or buy an 85mm f/1.4 portrait lens for 8 shoots a year?"
                className="btn btn-ghost"
              >
                Ask Lens AI
              </OpenChatButton>
            </div>
          </div>

          <LensBreakevenCalculator />
        </div>
      </section>

      {/* Featured Transactional Lens Reviews WITH Photos */}
      <section
        id="featured-reviews"
        data-reveal
        className="py-14 sm:py-18 bg-slate-50/70 border-b border-[var(--line)]"
      >
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#b45309]">
                In-Depth Lens Comparisons
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0f1f29] mt-1">
                Top-Rated Lenses for Weddings, Portraits &amp; Commercial Shoots
              </h2>
            </div>
            <Link
              href={`/${CLUSTERS[0].slug}`}
              className="text-sm font-bold text-[#0e7c7b] hover:underline no-underline"
            >
              Browse all lens comparisons →
            </Link>
          </div>

          {featuredTransactional.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {featuredTransactional.map((art) => (
                <Link
                  key={art.slug}
                  href={`/${art.cluster}/${art.slug}`}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-[var(--line)] bg-white shadow-xs transition hover:-translate-y-1 hover:shadow-lg no-underline"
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
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0e7c7b]">
                        Lens Buyer&apos;s Guide
                      </span>
                      <h3 className="mt-1.5 text-lg font-extrabold text-[#0f1f29] group-hover:text-[#0e7c7b] leading-snug">
                        {art.title}
                      </h3>
                      <p className="mt-2 text-xs sm:text-sm text-slate-600 line-clamp-2">
                        {art.metaDescription}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center text-xs font-bold text-[#095958]">
                      Compare specs &amp; Amazon pricing →
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
              Featured transactional lens comparisons with photography appear here as batches complete.
            </div>
          )}
        </div>
      </section>

      {/* 10 SEO Clusters Directory */}
      <section data-reveal className="py-14 sm:py-18">
        <div className="wrap">
          <div className="max-w-2xl mb-9">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#0e7c7b]">
              Complete Camera Lens Knowledge Base
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0f1f29] mt-1">
              Explore All 10 Lens &amp; Mount Categories
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {CLUSTERS.map((c) => (
              <Link
                key={c.slug}
                href={`/${c.slug}`}
                className="group rounded-2xl border border-[var(--line)] bg-white p-5 transition hover:border-[#0e7c7b] hover:bg-[#f0f7f9]/50 no-underline"
              >
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0e7c7b]">
                  {c.eyebrow}
                </span>
                <h3 className="mt-1.5 text-base font-extrabold text-[#0f1f29] group-hover:text-[#0e7c7b]">
                  {c.shortName}
                </h3>
                <p className="mt-2 text-xs text-slate-600 line-clamp-3 leading-relaxed">
                  {c.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Informational Guides (Pure Typographic Cards — Zero Images) */}
      {latestInformational.length > 0 && (
        <section
          data-reveal
          className="py-14 sm:py-18 bg-[#f0f7f9]/60 border-t border-[var(--line)]"
        >
          <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#0e7c7b]">
                  Rent vs. Buy &amp; Used Inspection Guides
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0f1f29] mt-1">
                  Essential Cost-Per-Shoot &amp; Used Gear Playbooks
                </h2>
              </div>
              <Link
                href="/rent-vs-buy-used-guides"
                className="text-sm font-bold text-[#0e7c7b] hover:underline no-underline"
              >
                View all economics guides →
              </Link>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {latestInformational.map((art) => (
                <Link
                  key={art.slug}
                  href={`/${art.cluster}/${art.slug}`}
                  className="rounded-2xl border border-[var(--line)] bg-white p-6 transition hover:border-[#0e7c7b] hover:shadow-md no-underline"
                >
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#095958]">
                    Technical Guide · {art.wordCount} words
                  </span>
                  <h3 className="mt-2 text-lg font-extrabold text-[#0f1f29] leading-snug">
                    {art.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-slate-600 line-clamp-3">
                    {art.metaDescription}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
