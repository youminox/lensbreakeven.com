import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import { SITE_DOMAIN, SITE_EMAIL, SITE_LOCATION, SITE_OWNER, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of Service for ${SITE_DOMAIN}, operated by ${SITE_OWNER}.`,
  alternates: { canonical: `${SITE_URL}/terms-of-service` },
};

export default function TermsOfServicePage() {
  return (
    <div className="wrap max-w-3xl py-12 space-y-6 text-slate-700">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Terms of Service" }]} />
      <h1 className="text-3xl font-extrabold text-[#0f1f29]">Terms of Service</h1>
      <p className="text-sm text-slate-500">Last updated: December 2026</p>
      <p>
        By accessing {SITE_DOMAIN} ({SITE_URL}), operated by <strong>{SITE_OWNER}</strong> ({SITE_LOCATION},{" "}
        <a href={`mailto:${SITE_EMAIL}`} className="text-[#0e7c7b] underline">
          {SITE_EMAIL}
        </a>
        ), you agree to these Terms of Service.
      </p>
      <h2 className="text-xl font-bold text-[#0f1f29]">1. Informational &amp; Estimating Purpose</h2>
      <p>
        All lens break-even calculations, resale retention percentages, rental rate benchmarks, and buyer&apos;s guides are provided for educational and financial estimation purposes. Street prices, rental shipping rates, insurance waivers, and used market values change frequently; verify live totals with your retailer or rental house before purchasing.
      </p>
      <h2 className="text-xl font-bold text-[#0f1f29]">2. Intellectual Property</h2>
      <p>
        All original text, calculator logic, comparison tables, and custom photography published on {SITE_DOMAIN} are the property of {SITE_OWNER}. Automated scraping or republication without written consent is prohibited.
      </p>
      <h2 className="text-xl font-bold text-[#0f1f29]">3. Limitation of Liability</h2>
      <p>
        {SITE_DOMAIN} and {SITE_OWNER} are not liable for purchasing decisions, equipment compatibility issues, or financial outcomes resulting from reliance on estimates published on this website.
      </p>
    </div>
  );
}
