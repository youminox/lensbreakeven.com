"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { buildDynamicAmazonSearchUrl, detectUserAmazonRegion } from "@/lib/amazon";

interface PresetLens {
  id: string;
  label: string;
  buyNew: number;
  buyUsed: number;
  resalePct: number;
  rentalRate: number;
  shipping: number;
  insurance: number;
  queryUS: string;
  clusterHref: string;
}

const PRESETS: PresetLens[] = [
  {
    id: "sony-24-70-gm2",
    label: "Sony 24-70mm f/2.8 GM II",
    buyNew: 2298,
    buyUsed: 1850,
    resalePct: 76,
    rentalRate: 115,
    shipping: 32,
    insurance: 18,
    queryUS: "Sony FE 24-70mm f2.8 GM II lens",
    clusterHref: "/sony-e-mount",
  },
  {
    id: "canon-rf-70-200",
    label: "Canon RF 70-200mm f/2.8L",
    buyNew: 2799,
    buyUsed: 2250,
    resalePct: 78,
    rentalRate: 135,
    shipping: 35,
    insurance: 22,
    queryUS: "Canon RF 70-200mm f2.8L IS USM lens",
    clusterHref: "/canon-rf-mount",
  },
  {
    id: "nikon-z-85-12",
    label: "Nikon Z 85mm f/1.2 S",
    buyNew: 2796,
    buyUsed: 2300,
    resalePct: 75,
    rentalRate: 140,
    shipping: 32,
    insurance: 22,
    queryUS: "Nikon NIKKOR Z 85mm f1.2 S lens",
    clusterHref: "/nikon-z-mount",
  },
  {
    id: "sigma-85-art",
    label: "Sigma 85mm f/1.4 DG DN Art",
    buyNew: 1199,
    buyUsed: 890,
    resalePct: 70,
    rentalRate: 68,
    shipping: 28,
    insurance: 14,
    queryUS: "Sigma 85mm f1.4 DG DN Art lens",
    clusterHref: "/portrait-lenses",
  },
];

export default function LensBreakevenCalculator() {
  const [presetId, setPresetId] = useState(PRESETS[0].id);
  const [condition, setCondition] = useState<"new" | "used">("new");
  const [purchasePrice, setPurchasePrice] = useState(2298);
  const [salesTaxPct, setSalesTaxPct] = useState(7.5);
  const [resalePct, setResalePct] = useState(76);
  const [rentalRate, setRentalRate] = useState(115);
  const [shippingCost, setShippingCost] = useState(32);
  const [insuranceCost, setInsuranceCost] = useState(18);
  const [shootsPerYear, setShootsPerYear] = useState(12);

  const activePreset = PRESETS.find((p) => p.id === presetId) || PRESETS[0];

  function applyPreset(p: PresetLens, cond: "new" | "used" = condition) {
    setPresetId(p.id);
    setPurchasePrice(cond === "new" ? p.buyNew : p.buyUsed);
    setResalePct(p.resalePct);
    setRentalRate(p.rentalRate);
    setShippingCost(p.shipping);
    setInsuranceCost(p.insurance);
  }

  function handleConditionChange(nextCond: "new" | "used") {
    setCondition(nextCond);
    setPurchasePrice(nextCond === "new" ? activePreset.buyNew : activePreset.buyUsed);
  }

  const calc = useMemo(() => {
    const outOfPocketBuy = purchasePrice * (1 + Math.max(0, salesTaxPct) / 100);
    const estimatedResale = purchasePrice * (Math.min(95, Math.max(20, resalePct)) / 100);
    const netOwnershipCost = Math.max(100, outOfPocketBuy - estimatedResale);
    const totalRentalPerShoot = Math.max(10, rentalRate + shippingCost + insuranceCost);

    const breakevenShootsNet = Math.ceil(netOwnershipCost / totalRentalPerShoot);
    const breakevenShootsCash = Math.ceil(outOfPocketBuy / totalRentalPerShoot);
    const monthsToBreakeven =
      shootsPerYear > 0 ? Math.max(1, Math.round((breakevenShootsNet / shootsPerYear) * 12)) : 99;

    const threeYearShoots = Math.max(1, shootsPerYear * 3);
    const threeYearRentalTotal = threeYearShoots * totalRentalPerShoot;
    const ownCostPerShoot3Yr = netOwnershipCost / threeYearShoots;
    const threeYearSavings = threeYearRentalTotal - netOwnershipCost;

    let verdict: "Rent" | "Buy Used" | "Buy New" = "Rent";
    if (breakevenShootsNet <= shootsPerYear * 1.5) {
      verdict = condition === "used" ? "Buy Used" : "Buy New";
    } else if (breakevenShootsNet <= shootsPerYear * 2.5) {
      verdict = "Buy Used";
    }

    return {
      outOfPocketBuy,
      estimatedResale,
      netOwnershipCost,
      totalRentalPerShoot,
      breakevenShootsNet,
      breakevenShootsCash,
      monthsToBreakeven,
      threeYearRentalTotal,
      ownCostPerShoot3Yr,
      threeYearSavings,
      verdict,
    };
  }, [purchasePrice, salesTaxPct, resalePct, rentalRate, shippingCost, insuranceCost, shootsPerYear, condition]);

  const amazonHref = buildDynamicAmazonSearchUrl(
    activePreset.queryUS,
    activePreset.queryUS,
    detectUserAmazonRegion()
  );

  return (
    <div
      id="calculator"
      className="rounded-3xl border border-[var(--line)] bg-white p-5 sm:p-8 shadow-lg"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[var(--line)]">
        <div>
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0e7c7b]">
            Interactive US Lens Economics Calculator
          </span>
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#0f1f29] mt-0.5">
            Rent vs. Buy Lens Break-Even Estimator
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => applyPreset(p)}
              className={`rounded-full px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                presetId === p.id
                  ? "bg-[#0e7c7b] text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 grid gap-7 lg:grid-cols-12">
        {/* Inputs */}
        <div className="lg:col-span-7 grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2 flex items-center gap-2">
            <span className="text-xs font-bold text-slate-600 mr-2">Purchase Option:</span>
            <button
              type="button"
              onClick={() => handleConditionChange("new")}
              className={`rounded-full px-3.5 py-1 text-xs font-bold cursor-pointer ${
                condition === "new" ? "bg-[#0f1f29] text-white" : "bg-slate-100 text-slate-700"
              }`}
            >
              Buy New
            </button>
            <button
              type="button"
              onClick={() => handleConditionChange("used")}
              className={`rounded-full px-3.5 py-1 text-xs font-bold cursor-pointer ${
                condition === "used" ? "bg-[#0f1f29] text-white" : "bg-slate-100 text-slate-700"
              }`}
            >
              Buy Used (Mint)
            </button>
          </div>

          <label className="block">
            <span className="text-xs font-bold text-slate-700">
              Purchase Price ($ USD)
            </span>
            <input
              type="number"
              min={100}
              max={15000}
              value={purchasePrice}
              onChange={(e) => setPurchasePrice(Number(e.target.value) || 0)}
              className="mt-1 w-full rounded-xl border border-[var(--line)] px-3.5 py-2.5 text-sm font-bold text-[#0f1f29]"
            />
          </label>

          <label className="block">
            <span className="text-xs font-bold text-slate-700">
              Estimated Resale Value (% of retail)
            </span>
            <input
              type="number"
              min={20}
              max={95}
              value={resalePct}
              onChange={(e) => setResalePct(Number(e.target.value) || 0)}
              className="mt-1 w-full rounded-xl border border-[var(--line)] px-3.5 py-2.5 text-sm font-bold text-[#0f1f29]"
            />
          </label>

          <label className="block">
            <span className="text-xs font-bold text-slate-700">
              Base Rental Rate per Shoot ($ USD)
            </span>
            <input
              type="number"
              min={15}
              max={1500}
              value={rentalRate}
              onChange={(e) => setRentalRate(Number(e.target.value) || 0)}
              className="mt-1 w-full rounded-xl border border-[var(--line)] px-3.5 py-2.5 text-sm font-bold text-[#0f1f29]"
            />
          </label>

          <label className="block">
            <span className="text-xs font-bold text-slate-700">
              Round-Trip Shipping per Rental ($ USD)
            </span>
            <input
              type="number"
              min={0}
              max={200}
              value={shippingCost}
              onChange={(e) => setShippingCost(Number(e.target.value) || 0)}
              className="mt-1 w-full rounded-xl border border-[var(--line)] px-3.5 py-2.5 text-sm font-bold text-[#0f1f29]"
            />
          </label>

          <label className="block">
            <span className="text-xs font-bold text-slate-700">
              Rental Insurance / Damage Waiver ($ USD)
            </span>
            <input
              type="number"
              min={0}
              max={200}
              value={insuranceCost}
              onChange={(e) => setInsuranceCost(Number(e.target.value) || 0)}
              className="mt-1 w-full rounded-xl border border-[var(--line)] px-3.5 py-2.5 text-sm font-bold text-[#0f1f29]"
            />
          </label>

          <label className="block">
            <span className="text-xs font-bold text-slate-700">
              Paid Shoots per Year ({shootsPerYear}/yr)
            </span>
            <input
              type="range"
              min={1}
              max={52}
              value={shootsPerYear}
              onChange={(e) => setShootsPerYear(Number(e.target.value))}
              className="mt-3 w-full accent-[#0e7c7b]"
            />
          </label>

          <label className="block sm:col-span-2">
            <span className="text-xs font-bold text-slate-700">
              US State Sales Tax (%)
            </span>
            <input
              type="number"
              step="0.5"
              min={0}
              max={12}
              value={salesTaxPct}
              onChange={(e) => setSalesTaxPct(Number(e.target.value) || 0)}
              className="mt-1 w-full sm:w-44 rounded-xl border border-[var(--line)] px-3.5 py-2 text-sm font-bold text-[#0f1f29]"
            />
          </label>
        </div>

        {/* Outputs */}
        <div className="lg:col-span-5 rounded-2xl bg-[#0f1f29] p-6 text-white flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
                Break-Even Verdict
              </span>
              <span className="rounded-full bg-[#0e7c7b] px-3 py-1 text-xs font-extrabold">
                {calc.verdict}
              </span>
            </div>

            <div className="mt-4">
              <p className="text-4xl sm:text-5xl font-extrabold text-white">
                {calc.breakevenShootsNet}{" "}
                <span className="text-lg font-semibold text-slate-300">shoots</span>
              </p>
              <p className="mt-1 text-xs text-slate-300">
                True net break-even after resale (~{calc.monthsToBreakeven} months at {shootsPerYear} shoots/yr). Cash break-even without resale: {calc.breakevenShootsCash} shoots.
              </p>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl bg-white/8 p-3">
                <span className="text-slate-400">All-In Rental / Shoot</span>
                <p className="mt-1 text-lg font-extrabold text-amber-300">
                  ${calc.totalRentalPerShoot.toFixed(0)}
                </p>
              </div>
              <div className="rounded-xl bg-white/8 p-3">
                <span className="text-slate-400">Own Cost / Shoot (3 yr)</span>
                <p className="mt-1 text-lg font-extrabold text-emerald-300">
                  ${calc.ownCostPerShoot3Yr.toFixed(0)}
                </p>
              </div>
              <div className="rounded-xl bg-white/8 p-3">
                <span className="text-slate-400">Est. Resale Value</span>
                <p className="mt-1 text-base font-bold text-white">
                  ${calc.estimatedResale.toFixed(0)}
                </p>
              </div>
              <div className="rounded-xl bg-white/8 p-3">
                <span className="text-slate-400">3-Year Net Savings</span>
                <p
                  className={`mt-1 text-base font-bold ${
                    calc.threeYearSavings >= 0 ? "text-emerald-300" : "text-amber-300"
                  }`}
                >
                  {calc.threeYearSavings >= 0 ? "+" : "-"}$
                  {Math.abs(calc.threeYearSavings).toFixed(0)}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-2.5">
            <a
              href={amazonHref}
              target="_blank"
              rel="nofollow sponsored noopener"
              className="btn btn-solar text-xs py-2.5 px-4 flex-1"
            >
              Check {activePreset.label} Price
            </a>
            <Link
              href={activePreset.clusterHref}
              className="rounded-full border border-white/25 px-4 py-2.5 text-xs font-bold text-white hover:bg-white/10 no-underline text-center"
            >
              Explore Guides
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
