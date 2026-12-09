import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap py-20 text-center">
      <span className="text-xs font-extrabold uppercase tracking-wider text-[#0e7c7b]">
        404 · Page Not Found
      </span>
      <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#0f1f29]">
        That Lens Guide Could Not Be Found
      </h1>
      <p className="mt-3 text-base text-slate-600 max-w-lg mx-auto">
        Use our Rent vs. Buy Lens Break-Even Calculator or browse our 10 camera lens categories from the home page.
      </p>
      <div className="mt-6">
        <Link href="/" className="btn btn-buy">
          Back to lensbreakeven.com
        </Link>
      </div>
    </div>
  );
}
