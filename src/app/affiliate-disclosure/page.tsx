import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import { SITE_DOMAIN, SITE_EMAIL, SITE_LOCATION, SITE_OWNER, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Amazon Affiliate Disclosure",
  description: `Official Amazon Associates affiliate disclosure for ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/affiliate-disclosure` },
};

export default function AffiliateDisclosurePage() {
  return (
    <div className="wrap max-w-3xl py-12 space-y-6 text-slate-700">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Affiliate Disclosure" }]} />
      <h1 className="text-3xl font-extrabold text-[#0f1f29]">Amazon Affiliate Disclosure</h1>
      <div className="rounded-2xl border border-[#0e7c7b]/30 bg-[#f0f7f9] p-5 text-[#0f1f29] font-semibold">
        As an Amazon Associate, {SITE_DOMAIN} earns from qualifying purchases.
      </div>
      <p>
        {SITE_DOMAIN} ({SITE_URL}) is operated by <strong>{SITE_OWNER}</strong>, domiciled in{" "}
        <strong>{SITE_LOCATION}</strong> ({SITE_EMAIL}).
      </p>
      <p>
        To keep our Rent vs. Buy Lens Break-Even Calculator and 900+ lens comparison guides free for US and international photographers, we participate in the Amazon Services LLC Associates Program (Amazon.com, tracking ID <code>lensbreakeven-20</code>) and the Amazon EU Associates Programme (Amazon.es, tracking ID <code>lensbreakeven-21</code>).
      </p>
      <p>
        When you click an Amazon link on {SITE_DOMAIN} and make a qualifying purchase, we may earn a small commission at no additional cost to you. Product prices and availability are accurate as of the time indicated on Amazon and are subject to change.
      </p>
    </div>
  );
}
