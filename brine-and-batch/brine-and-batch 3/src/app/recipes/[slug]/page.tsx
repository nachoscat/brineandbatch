import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BrineCalculator from "@/components/BrineCalculator";
import { FERMENT_RECIPES, getRecipeBySlug } from "@/data/recipes";
import { getPresetBySlug } from "@/data/presets";
import { pageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return FERMENT_RECIPES.map((recipe) => ({
    slug: recipe.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const recipe = getRecipeBySlug(slug);
  if (!recipe) return {};
  return pageMetadata(recipe.seoTitle, recipe.seoDescription, `/recipes/${recipe.slug}`);
}

export default async function RecipeDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const recipe = getRecipeBySlug(slug);

  if (!recipe) {
    notFound();
  }

  const parentPreset = getPresetBySlug(recipe.presetSlug);

  // Google Recipe JSON-LD Structured Data
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Recipe",
    name: recipe.name,
    ...(recipe.image && { image: `${SITE_URL}${recipe.image}` }),
    description: recipe.seoDescription,
    recipeCategory: recipe.category,
    prepTime: `PT${recipe.prepMinutes}M`,
    recipeYield: recipe.jarSize,
    recipeIngredient: [...recipe.baseIngredients, ...recipe.aromatics],
    recipeInstructions: recipe.steps.map((step, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      text: step,
    })),
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Header */}
      <div className="text-center space-y-2">
        <div className="flex items-center justify-center gap-3 text-xs font-semibold text-stone-500">
          <Link href="/recipes" className="hover:text-[#223327]">
            ← All Recipes
          </Link>
          {parentPreset && (
            <>
              <span>·</span>
              <Link href={`/${parentPreset.slug}`} className="hover:text-[#223327]">
                {parentPreset.shortName} Guide
              </Link>
            </>
          )}
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#223327] tracking-tight">
          {recipe.name}
        </h1>
        <p className="text-sm text-stone-600 max-w-md mx-auto">{recipe.summary}</p>

        {/* Quick Specs Pill Row */}
        <div className="flex flex-wrap justify-center gap-2 pt-2 text-xs font-semibold">
          <span className="px-3 py-1 rounded-full bg-white border border-stone-200 text-[#223327]">
            {recipe.hideSaltCalculator
              ? "No Salt Needed"
              : `${recipe.saltPct}% Salt (${recipe.method === "total" ? "Total Weight" : "Brine Only"})`}
          </span>
          <span className="px-3 py-1 rounded-full bg-white border border-stone-200 text-stone-700">
            {recipe.idealDaysMin}–{recipe.idealDaysMax} Days
          </span>
          <span className="px-3 py-1 rounded-full bg-white border border-stone-200 text-stone-700">
            {recipe.jarSize}
          </span>
        </div>
      </div>

      {recipe.image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={recipe.image} alt={recipe.name} className="w-full max-w-md mx-auto rounded-3xl" />
      )}

      {/* Zero-Fluff Recipe Card */}
      <article className="max-w-md mx-auto bg-white rounded-3xl border border-stone-200 p-6 space-y-5">
        <div className="space-y-2">
          <h2 className="text-sm font-bold uppercase tracking-wider text-stone-500">
            Base Ingredients (By Weight)
          </h2>
          <ul className="text-sm text-stone-800 space-y-1.5 list-disc pl-4">
            {recipe.baseIngredients.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="space-y-2 pt-2 border-t border-stone-100">
          <h2 className="text-sm font-bold uppercase tracking-wider text-stone-500">
            Aromatics &amp; Spices
          </h2>
          <ul className="text-sm text-stone-700 space-y-1.5 list-disc pl-4">
            {recipe.aromatics.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="space-y-2.5 pt-2 border-t border-stone-100">
          <h2 className="text-sm font-bold uppercase tracking-wider text-stone-500">
            4-Step Method
          </h2>
          <ol className="text-sm text-stone-700 space-y-2.5 list-decimal pl-4 leading-relaxed">
            {recipe.steps.map((step, idx) => (
              <li key={idx}>{step}</li>
            ))}
          </ol>
        </div>

        <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-950 leading-relaxed">
          <strong>Kitchen Tip:</strong> {recipe.proTip}
        </div>
      </article>

      {/* Pre-Loaded Interactive Calculator (for salt ferments) */}
      {!recipe.hideSaltCalculator && (
        <section className="space-y-3">
          <div className="text-center space-y-1">
            <h2 className="text-base font-bold text-[#223327]">
              Scale This Recipe to Your Exact Harvest
            </h2>
            <p className="text-xs text-stone-500">
              Pre-loaded with this recipe&apos;s exact salt ratio—adjust produce or water weight below.
            </p>
          </div>
          <BrineCalculator initialRecipe={recipe} />
        </section>
      )}
    </div>
  );
}
