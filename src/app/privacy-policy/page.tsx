import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import { SITE_DOMAIN, SITE_EMAIL, SITE_LOCATION, SITE_OWNER, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${SITE_DOMAIN}, operated by ${SITE_OWNER}.`,
  alternates: { canonical: `${SITE_URL}/privacy-policy` },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="wrap max-w-3xl py-12 space-y-6 text-slate-700">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]} />
      <h1 className="text-3xl font-extrabold text-[#0f1f29]">Privacy Policy</h1>
      <p className="text-sm text-slate-500">Last updated: December 2026</p>
      <p>
        {SITE_DOMAIN} ({SITE_URL}) is owned and operated by <strong>{SITE_OWNER}</strong>, domiciled in{" "}
        <strong>{SITE_LOCATION}</strong>, contact email{" "}
        <a href={`mailto:${SITE_EMAIL}`} className="text-[#0e7c7b] underline">
          {SITE_EMAIL}
        </a>
        .
      </p>
      <h2 className="text-xl font-bold text-[#0f1f29]">1. Information We Collect</h2>
      <p>
        Our Rent vs. Buy Lens Break-Even Calculator runs locally in your browser without requiring account registration. If you use our optional online AI chat assistant, your chat messages and an anonymous session identifier are stored in our database solely to provide answers and improve service quality.
      </p>
      <h2 className="text-xl font-bold text-[#0f1f29]">2. Cookies, Analytics &amp; Advertising</h2>
      <p>
        {SITE_DOMAIN} uses Google AdSense to display advertisements. Google and its partners may use cookies to serve ads based on your prior visits to this website or other websites. You may opt out of personalized advertising by visiting Google Ads Settings.
      </p>
      <h2 className="text-xl font-bold text-[#0f1f29]">3. Affiliate Links</h2>
      <p>
        Outbound product links to Amazon.com and Amazon.es include our Amazon Associates tracking tags so Amazon can attribute qualifying referrals. We do not receive your payment details or personal Amazon account information.
      </p>
      <h2 className="text-xl font-bold text-[#0f1f29]">4. Your Rights &amp; Contact</h2>
      <p>
        To request deletion of chat records or ask privacy questions, email{" "}
        <a href={`mailto:${SITE_EMAIL}`} className="text-[#0e7c7b] underline">
          {SITE_EMAIL}
        </a>
        .
      </p>
    </div>
  );
}
