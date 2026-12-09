"use client";

import { useEffect, useState } from "react";
import {
  AmazonStoreRegion,
  buildDynamicAmazonSearchUrl,
  detectUserAmazonRegion,
} from "@/lib/amazon";

export interface AmazonCardProps {
  badge: string;
  title: string;
  subtitle: string;
  specs?: string[];
  priceEstimateUS: string;
  queryUS: string;
  queryES?: string;
  ctaLabel?: string;
}

export default function AmazonProductCard({
  badge,
  title,
  subtitle,
  specs = [],
  priceEstimateUS,
  queryUS,
  queryES,
  ctaLabel = "Check Price on Amazon",
}: AmazonCardProps) {
  const [region, setRegion] = useState<AmazonStoreRegion>("US");

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
  }, []);

  const href = buildDynamicAmazonSearchUrl(queryUS, queryES, region);

  return (
    <aside className="my-7 rounded-2xl border border-[#0e7c7b]/25 bg-gradient-to-br from-[#f0f7f9] via-white to-[#fef3c7]/30 p-5 sm:p-6 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
        <span className="inline-flex items-center rounded-full bg-[#0e7c7b]/12 px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-[#095958]">
          {badge}
        </span>
        <span className="text-xs font-bold text-[#b45309]">
          Est. Street Price: {priceEstimateUS}
        </span>
      </div>

      <h3 className="text-lg sm:text-xl font-extrabold text-[#0f1f29] leading-snug">
        {title}
      </h3>
      <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{subtitle}</p>

      {specs.length > 0 && (
        <ul className="mt-3 grid gap-1.5 sm:grid-cols-3 text-xs text-slate-700">
          {specs.slice(0, 3).map((sp, i) => (
            <li
              key={i}
              className="rounded-lg bg-white/85 border border-[var(--line)] px-3 py-2 font-medium"
            >
              {sp}
            </li>
          ))}
        </ul>
      )}

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <a
          href={href}
          target="_blank"
          rel="nofollow sponsored noopener"
          className="btn btn-solar text-xs sm:text-sm py-2.5 px-5"
        >
          {ctaLabel} ({region === "ES" ? "Amazon.es" : "Amazon.com"}) →
        </a>
        <span className="text-[11px] text-slate-500">
          Affiliate link · Price &amp; stock vary by US/EU seller
        </span>
      </div>
    </aside>
  );
}
