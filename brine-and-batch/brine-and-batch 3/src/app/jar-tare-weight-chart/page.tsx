import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import JarTareHelper from "@/components/JarTareHelper";
import { JAR_TARE_WEIGHTS } from "@/data/jarWeights";

export const metadata: Metadata = pageMetadata(
  "Empty Fermentation Jar Tare Weight Chart (Ball, Kilner, Weck, IKEA) | Brine & Batch",
  "Forgot to weigh your empty jar? Look up standard empty tare weights in grams and ounces for Ball Mason, Kilner, IKEA KORKEN, and Weck jars.",
  "/jar-tare-weight-chart"
);

export default function JarTareWeightChartPage() {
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
          Fermentation Jar Tare Weight Chart
        </h1>
        <p className="text-sm text-stone-600 max-w-md mx-auto">
          Packed your jar and forgot to tare the scale? Subtract the empty glass weight below to calculate your exact salt.
        </p>
      </div>

      <JarTareHelper />

      {/* Full Reference Table */}
      <div className="bg-white rounded-3xl border border-stone-200 overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#223327] text-stone-50 text-xs uppercase tracking-wider">
                <th className="py-3.5 px-4 font-semibold">Jar Model</th>
                <th className="py-3.5 px-4 font-semibold">Volume</th>
                <th className="py-3.5 px-4 font-semibold">Tare (g)</th>
                <th className="py-3.5 px-4 font-semibold">Tare (oz)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200">
              {JAR_TARE_WEIGHTS.map((jar) => {
                const oz = (jar.tareGrams / 28.3495).toFixed(1);
                return (
                  <tr key={jar.id} className="hover:bg-stone-50">
                    <td className="py-3 px-4">
                      <p className="font-bold text-stone-900">{jar.name}</p>
                      <p className="text-[11px] text-stone-500">
                        {jar.brand} · {jar.notes}
                      </p>
                    </td>
                    <td className="py-3 px-4 text-xs text-stone-600 whitespace-nowrap">
                      {jar.volumeLabel}
                    </td>
                    <td className="py-3 px-4 font-bold text-[#223327] whitespace-nowrap">
                      {jar.tareGrams} g
                    </td>
                    <td className="py-3 px-4 text-xs text-stone-600 whitespace-nowrap">
                      {oz} oz
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <article className="bg-white rounded-3xl border border-stone-200 p-6 space-y-3 text-sm text-stone-700 leading-relaxed">
        <h2 className="text-base font-bold text-stone-900">
          How Accurate Are Standard Jar Weights?
        </h2>
        <p>
          Glass jars from the same mold typically vary by <strong>±10 to 25 grams</strong>. For a 1-liter ferment (around 900–1,000 g of produce and water), a 20 g glass variance only shifts your final salt calculation by <strong>0.5 grams</strong>—less than 0.05% salinity. That is well within the safe margin for home lacto-fermentation.
        </p>
        <p>
          <strong>Pro kitchen habit:</strong> Weigh your favorite empty jars once and write the tare weight in grams on the bottom or on a strip of masking tape on your pantry shelf.
        </p>
      </article>
    </div>
  );
}
