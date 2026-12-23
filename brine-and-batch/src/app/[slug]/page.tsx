import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BrineCalculator from "@/components/BrineCalculator";
import { FERMENT_PRESETS, getPresetBySlug } from "@/data/presets";

export function generateStaticParams() {
  return FERMENT_PRESETS.map((preset) => ({
    slug: preset.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const preset = getPresetBySlug(slug);
  if (!preset) return {};
  return {
    title: preset.seoTitle,
    description: preset.seoDescription,
  };
}

export default async function PresetPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const preset = getPresetBySlug(slug);

  if (!preset) {
    notFound();
  }

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="text-center space-y-2">
        <Link
          href="/"
          className="inline-block text-xs font-semibold text-stone-500 hover:text-[#223327]"
        >
          ← All Ferment Calculators
        </Link>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#223327] tracking-tight">
          {preset.h1}
        </h1>
        <p className="text-sm text-stone-600 max-w-md mx-auto">{preset.subtitle}</p>
      </div>

      <BrineCalculator initialPreset={preset} />

      {/* Kitchen Guide & FAQs for Organic SEO */}
      <article className="max-w-md mx-auto bg-white rounded-3xl border border-stone-200 p-6 space-y-5">
        <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-950">
          <strong>Kitchen Tip:</strong> {preset.quickTip}
        </div>

        <div className="space-y-3 text-sm text-stone-700 leading-relaxed">
          <h2 className="text-base font-bold text-stone-900">
            How to Nail Your {preset.name} Ratio
          </h2>
          {preset.guideParagraphs.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>

        <div className="space-y-3 pt-2 border-t border-stone-100">
          <h3 className="text-sm font-bold text-stone-900">Frequently Asked Questions</h3>
          {preset.faqs.map((item, idx) => (
            <div key={idx} className="space-y-1">
              <p className="text-sm font-semibold text-stone-800">{item.q}</p>
              <p className="text-xs text-stone-600 leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </article>
    </div>
  );
}
