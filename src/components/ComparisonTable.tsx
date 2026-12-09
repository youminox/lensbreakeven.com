"use client";

import { useEffect, useState } from "react";
import {
  AmazonStoreRegion,
  buildDynamicAmazonSearchUrl,
  detectUserAmazonRegion,
} from "@/lib/amazon";
import type { ComparisonRow } from "@/lib/articles";

export default function ComparisonTable({ rows }: { rows: ComparisonRow[] }) {
  const [region, setRegion] = useState<AmazonStoreRegion>("US");

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
  }, []);

  if (!rows || rows.length === 0) return null;

  return (
    <div className="my-6 overflow-x-auto rounded-2xl border border-[var(--line)] bg-white shadow-xs">
      <table className="w-full text-left text-xs sm:text-sm border-collapse">
        <thead className="bg-[#0f1f29] text-white">
          <tr>
            <th className="px-4 py-3 font-bold">Lens Model</th>
            <th className="px-4 py-3 font-bold">Mount</th>
            <th className="px-4 py-3 font-bold">Retail</th>
            <th className="px-4 py-3 font-bold">Rental / Shoot</th>
            <th className="px-4 py-3 font-bold">Break-Even</th>
            <th className="px-4 py-3 font-bold">Best For</th>
            <th className="px-4 py-3 font-bold text-right">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[var(--line)]">
          {rows.map((r, i) => (
            <tr key={i} className="hover:bg-[#f0f7f9]/60 transition">
              <td className="px-4 py-3 font-bold text-[#0f1f29]">{r.model}</td>
              <td className="px-4 py-3 text-slate-600">{r.mount}</td>
              <td className="px-4 py-3 font-semibold text-slate-800">{r.retailPrice}</td>
              <td className="px-4 py-3 text-slate-600">{r.rentalPerShoot}</td>
              <td className="px-4 py-3 font-bold text-[#095958]">{r.breakevenShoots}</td>
              <td className="px-4 py-3 text-slate-600">{r.bestFor}</td>
              <td className="px-4 py-3 text-right">
                <a
                  href={buildDynamicAmazonSearchUrl(r.amazonQueryUS, r.amazonQueryES, region)}
                  target="_blank"
                  rel="nofollow sponsored noopener"
                  className="inline-block rounded-full bg-[#f59e0b] px-3 py-1.5 text-xs font-extrabold text-[#1c1302] hover:bg-[#fbbf24] no-underline whitespace-nowrap"
                >
                  Check Price
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
