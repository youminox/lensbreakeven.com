import Link from "next/link";
import Logo from "./Logo";
import { CLUSTERS, SITE_DOMAIN, SITE_EMAIL, SITE_LOCATION, SITE_NAME, SITE_OWNER } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--line)] bg-[#08131a] text-slate-300 pt-14 pb-10">
      <div className="wrap">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 no-underline">
              <Logo className="h-8 w-8" />
              <span className="font-[var(--display)] text-lg font-extrabold text-white">
                {SITE_NAME}.com
              </span>
            </Link>
            <p className="mt-3 text-xs leading-relaxed text-slate-400">
              Independent rent-vs-buy lens economics, break-even shoot calculators, and used camera gear guides for US photographers.
            </p>
            <p className="mt-3 text-[11px] text-slate-500">
              Operated by {SITE_OWNER} ({SITE_LOCATION}) ·{" "}
              <a href={`mailto:${SITE_EMAIL}`} className="text-slate-300 hover:underline">
                {SITE_EMAIL}
              </a>
            </p>
          </div>

          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-white mb-3">
              By Photography Niche
            </h3>
            <ul className="space-y-2 text-xs">
              {CLUSTERS.slice(0, 5).map((c) => (
                <li key={c.slug}>
                  <Link href={`/${c.slug}`} className="text-slate-400 hover:text-white no-underline">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-white mb-3">
              By Camera System
            </h3>
            <ul className="space-y-2 text-xs">
              {CLUSTERS.slice(5).map((c) => (
                <li key={c.slug}>
                  <Link href={`/${c.slug}`} className="text-slate-400 hover:text-white no-underline">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-white mb-3">
              Legal &amp; Disclosures
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/affiliate-disclosure" className="text-slate-400 hover:text-white no-underline">
                  Amazon Affiliate Disclosure
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="text-slate-400 hover:text-white no-underline">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-of-service" className="text-slate-400 hover:text-white no-underline">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/legal-notice" className="text-slate-400 hover:text-white no-underline">
                  Legal Notice &amp; Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-800 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] text-slate-500">
          <p>
            © {new Date().getFullYear()} {SITE_DOMAIN} — All rights reserved. As an Amazon Associate, {SITE_DOMAIN} earns from qualifying purchases.
          </p>
          <p>US &amp; International Camera Lens Economics</p>
        </div>
      </div>
    </footer>
  );
}
