import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { FERMENT_RECIPES } from "@/data/recipes";

export const metadata: Metadata = pageMetadata(
  "Weight-Based Fermentation Recipes (Calculator Synced) | Brine & Batch",
  "Zero-fluff lacto-fermentation recipes for sauerkraut, dill pickles, hot sauce, kimchi, carrots, and giardiniera—every recipe pre-loaded into our exact salt brine calculator.",
  "/recipes"
);

export default function RecipesIndexPage() {
  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="text-center space-y-2">
        <Link
          href="/"
          className="inline-block text-xs font-semibold text-stone-500 hover:text-[#223327]"
        >
          ← Back to Salt Brine Calculator
        </Link>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#223327] tracking-tight">
          Fermentation Recipes
        </h1>
        <p className="text-sm text-stone-600 max-w-md mx-auto">
          Weight-based, zero-fluff recipes—each pre-loaded into the Brine &amp; Batch calculator so you can scale to any harvest.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {FERMENT_RECIPES.map((recipe) => (
          <Link
            key={recipe.slug}
            href={`/recipes/${recipe.slug}`}
            className="p-4 bg-white rounded-2xl border border-stone-200 hover:border-[#223327] transition flex flex-col justify-between gap-3"
          >
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-800 bg-amber-50 px-2 py-0.5 rounded-full">
                  {recipe.category}
                </span>
                <span className="text-xs font-bold text-[#223327]">
                  {recipe.hideSaltCalculator ? "Specialty" : `${recipe.saltPct}% salt`}
                </span>
              </div>
              <h2 className="text-base font-bold text-stone-900 leading-snug">
                {recipe.name}
              </h2>
              <p className="text-xs text-stone-600 leading-relaxed">
                {recipe.summary}
              </p>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-stone-100 text-xs text-stone-500">
              <span>{recipe.idealDaysMin}–{recipe.idealDaysMax} days</span>
              <span className="font-semibold text-[#223327]">Open Recipe →</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
