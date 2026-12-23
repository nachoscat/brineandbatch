import Link from "next/link";
import BrineCalculator from "@/components/BrineCalculator";
import { FERMENT_PRESETS } from "@/data/presets";

export default function HomePage() {
  return (
    <div className="max-w-2xl mx-auto space-y-10">
      <div className="text-center space-y-2">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#223327] tracking-tight">
          Salt Brine &amp; Fermentation Calculator
        </h1>
        <p className="text-sm text-stone-600 max-w-md mx-auto">
          Exact grams of salt by total weight or water volume. Built for messy kitchen hands on any phone.
        </p>
      </div>

      <BrineCalculator />

      {/* Internal SEO Links to Preset Pages */}
      <section className="max-w-md mx-auto space-y-3 pt-2">
        <h2 className="text-xs font-bold uppercase tracking-wider text-stone-500">
          Popular Ferment Calculators
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {FERMENT_PRESETS.map((preset) => (
            <Link
              key={preset.slug}
              href={`/${preset.slug}`}
              className="p-3.5 bg-white rounded-2xl border border-stone-200 hover:border-[#223327] transition"
            >
              <p className="text-sm font-bold text-stone-900">{preset.name}</p>
              <p className="text-xs text-stone-500 mt-0.5">
                {preset.defaultSaltPct}% salt · {preset.idealDaysMin}–{preset.idealDaysMax} days
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
