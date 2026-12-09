import Link from "next/link";
import Logo from "./Logo";
import OpenChatButton from "./OpenChatButton";
import { CLUSTERS, SITE_NAME } from "@/lib/site";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-white/90 backdrop-blur-md">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 no-underline shrink-0">
          <Logo className="h-8 w-8" />
          <span className="font-[var(--display)] text-lg font-extrabold tracking-tight text-[#0f1f29]">
            {SITE_NAME}
            <span className="text-[#0e7c7b]">.com</span>
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-5 text-sm font-semibold text-slate-600">
          <Link href="/#calculator" className="hover:text-[#0e7c7b] transition no-underline">
            Calculator
          </Link>
          {CLUSTERS.slice(0, 4).map((c) => (
            <Link
              key={c.slug}
              href={`/${c.slug}`}
              className="hover:text-[#0e7c7b] transition no-underline"
            >
              {c.shortName}
            </Link>
          ))}
          <Link href="/rent-vs-buy-used-guides" className="hover:text-[#0e7c7b] transition no-underline">
            Used &amp; ROI Guides
          </Link>
        </nav>

        <div className="flex items-center gap-2.5">
          <OpenChatButton
            prompt="Should I rent or buy a 70-200mm f/2.8 lens if I shoot 10 weddings a year?"
            className="rounded-full bg-[#0e7c7b] px-4 py-2 text-xs sm:text-sm font-bold text-white shadow-xs hover:bg-[#095958] transition cursor-pointer"
          >
            Ask Lens AI
          </OpenChatButton>
        </div>
      </div>
    </header>
  );
}
