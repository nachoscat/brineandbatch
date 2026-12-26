import type { Metadata } from "next";
import Link from "next/link";
import BrineCalculator from "@/components/BrineCalculator";
import { FERMENT_PRESETS } from "@/data/presets";
import { FERMENT_RECIPES } from "@/data/recipes";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "Brine & Batch | Salt Brine & Fermentation Calculator",
  "Free, mobile-first salt brine percentage calculator, brine rescue tool, jar tare chart, and weight-based fermentation recipes.",
  "/"
);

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

      {/* Rescue & Utility Tools */}
      <section className="max-w-xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Link
          href="/brine-rescue-calculator"
          className="p-4 bg-amber-50/80 rounded-2xl border border-amber-200 hover:border-amber-400 transition"
        >
          <p className="text-xs font-bold uppercase tracking-wider text-amber-900">
            Brine Rescue Tool
          </p>
          <p className="text-sm font-bold text-stone-900 mt-0.5">
            Did I under-salt my brine?
          </p>
          <p className="text-xs text-stone-600 mt-1">
            Fix water-only brine mistakes and calculate exact extra salt to add.
          </p>
        </Link>
        <Link
          href="/jar-tare-weight-chart"
          className="p-4 bg-white rounded-2xl border border-stone-200 hover:border-[#223327] transition"
        >
          <p className="text-xs font-bold uppercase tracking-wider text-[#223327]">
            Jar Tare Chart
          </p>
          <p className="text-sm font-bold text-stone-900 mt-0.5">
            Forgot to weigh empty jar?
          </p>
          <p className="text-xs text-stone-600 mt-1">
            Standard empty weights for Ball, Kilner, Weck &amp; IKEA jars.
          </p>
        </Link>
      </section>

      {/* Recommended Recipes */}
      <section className="max-w-xl mx-auto space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-bold uppercase tracking-wider text-stone-500">
            Recommended Recipes ({FERMENT_RECIPES.length})
          </h2>
          <Link
            href="/recipes"
            className="text-xs font-semibold text-[#223327] underline"
          >
            View All Recipes →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {FERMENT_RECIPES.slice(0, 4).map((recipe) => (
            <Link
              key={recipe.slug}
              href={`/recipes/${recipe.slug}`}
              className="p-3.5 bg-white rounded-2xl border border-stone-200 hover:border-[#223327] transition"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-bold text-stone-900">{recipe.shortName}</p>
                <span className="text-[11px] font-semibold text-[#223327]">
                  {recipe.saltPct}%
                </span>
              </div>
              <p className="text-xs text-stone-500 mt-1 line-clamp-2">
                {recipe.summary}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Internal SEO Links to All 15 Preset Pages */}
      <section className="max-w-xl mx-auto space-y-4 pt-2">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-bold uppercase tracking-wider text-stone-500">
            Ferment Calculators ({FERMENT_PRESETS.length})
          </h2>
          <Link
            href="/salt-weight-conversion-table"
            className="text-xs font-semibold text-[#223327] underline"
          >
            Salt Weight Chart →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
          {FERMENT_PRESETS.map((preset) => (
            <Link
              key={preset.slug}
              href={`/${preset.slug}`}
              className="p-3.5 bg-white rounded-2xl border border-stone-200 hover:border-[#223327] transition"
            >
              <p className="text-sm font-bold text-stone-900">{preset.shortName}</p>
              <p className="text-xs text-stone-500 mt-0.5">
                {preset.defaultSaltPct}% salt · {preset.idealDaysMin}–{preset.idealDaysMax}d
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
