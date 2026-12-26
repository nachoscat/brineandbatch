import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "Fermentation Salt Weight Conversion Chart (Grams to Tsp/Tbsp) | Brine & Batch",
  "Compare exact gram weights per teaspoon and tablespoon for fine sea salt, Diamond Crystal kosher, Morton kosher, and pickling salt.",
  "/salt-weight-conversion-table"
);

const SALT_ROWS = [
  {
    type: "Fine Sea Salt / Pickling Salt",
    tsp: "6.0 g",
    tbsp: "18.0 g",
    notes: "Dense fine crystals; dissolves fastest in cold brine.",
  },
  {
    type: "Table Salt (Non-Iodized)",
    tsp: "6.0 g",
    tbsp: "18.0 g",
    notes: "Avoid iodized table salt or brands with anti-caking agents.",
  },
  {
    type: "Morton Coarse Kosher Salt",
    tsp: "4.8 g",
    tbsp: "14.4 g",
    notes: "Flattened dense flakes—almost twice as heavy as Diamond Crystal.",
  },
  {
    type: "Diamond Crystal Kosher Salt",
    tsp: "2.8 g",
    tbsp: "8.4 g",
    notes: "Hollow pyramid flakes; very light by volume.",
  },
  {
    type: "Coarse Grey Sea Salt (Sel Gris)",
    tsp: "5.0 g",
    tbsp: "15.0 g",
    notes: "Moist, mineral-rich crystals; weigh in grams for accuracy.",
  },
  {
    type: "Pink Himalayan Salt (Fine)",
    tsp: "5.8 g",
    tbsp: "17.4 g",
    notes: "Safe for fermentation; trace minerals may leave slight sediment.",
  },
];

export default function SaltConversionPage() {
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
          Fermentation Salt Weight Conversion Chart
        </h1>
        <p className="text-sm text-stone-600 max-w-md mx-auto">
          Why 1 tablespoon of kosher salt can under-salt your ferment by 50%—and how to convert grams accurately.
        </p>
      </div>

      <div className="bg-white rounded-3xl border border-stone-200 overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#223327] text-stone-50 text-xs uppercase tracking-wider">
                <th className="py-3.5 px-4 font-semibold">Salt Type</th>
                <th className="py-3.5 px-4 font-semibold">1 tsp</th>
                <th className="py-3.5 px-4 font-semibold">1 tbsp</th>
                <th className="py-3.5 px-4 font-semibold">Fermentation Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200">
              {SALT_ROWS.map((row) => (
                <tr key={row.type} className="hover:bg-stone-50">
                  <td className="py-3.5 px-4 font-bold text-stone-900">{row.type}</td>
                  <td className="py-3.5 px-4 font-semibold text-[#223327] whitespace-nowrap">
                    {row.tsp}
                  </td>
                  <td className="py-3.5 px-4 font-semibold text-[#223327] whitespace-nowrap">
                    {row.tbsp}
                  </td>
                  <td className="py-3.5 px-4 text-xs text-stone-600">{row.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <article className="bg-white rounded-3xl border border-stone-200 p-6 space-y-4 text-sm text-stone-700 leading-relaxed">
        <h2 className="text-base font-bold text-stone-900">
          Why Digital Grams Beat Measuring Spoons
        </h2>
        <p>
          A 2% sauerkraut brine requires <strong>20 grams of salt per 1,000 grams of cabbage</strong>. If you scoop 1 tablespoon of fine sea salt, you get ~18 g (close). If you scoop 1 tablespoon of Diamond Crystal kosher salt, you only get ~8.4 g—less than half the salt needed to keep mold and kahm yeast away.
        </p>
        <p>
          Whenever possible, tare your jar on a simple digital kitchen scale and weigh salt in grams. If you don&apos;t have a scale handy, use the exact row for your salt brand above.
        </p>
        <div className="pt-2">
          <Link
            href="/"
            className="inline-block px-5 py-2.5 bg-[#223327] text-white text-xs font-semibold rounded-xl hover:bg-[#1a281e] transition"
          >
            Open Salt Brine Calculator →
          </Link>
        </div>
      </article>
    </div>
  );
}
