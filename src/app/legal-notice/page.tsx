import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import { SITE_DOMAIN, SITE_EMAIL, SITE_LOCATION, SITE_OWNER, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Legal Notice & Contact",
  description: `Legal ownership and contact information for ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/legal-notice` },
};

export default function LegalNoticePage() {
  return (
    <div className="wrap max-w-3xl py-12 space-y-6 text-slate-700">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Legal Notice & Contact" }]} />
      <h1 className="text-3xl font-extrabold text-[#0f1f29]">Legal Notice &amp; Contact</h1>
      <div className="rounded-2xl border border-[var(--line)] bg-slate-50 p-6 space-y-2 text-sm sm:text-base">
        <p>
          <strong>Website:</strong> {SITE_DOMAIN} ({SITE_URL})
        </p>
        <p>
          <strong>Owner / Legal Holder:</strong> {SITE_OWNER}
        </p>
        <p>
          <strong>Domicile:</strong> {SITE_LOCATION}
        </p>
        <p>
          <strong>Contact Email:</strong>{" "}
          <a href={`mailto:${SITE_EMAIL}`} className="text-[#0e7c7b] underline">
            {SITE_EMAIL}
          </a>
        </p>
      </div>
      <p>
        For editorial corrections, lens specification updates, partnership inquiries, or legal notices, please write directly to{" "}
        <a href={`mailto:${SITE_EMAIL}`} className="text-[#0e7c7b] underline">
          {SITE_EMAIL}
        </a>
        .
      </p>
    </div>
  );
}
