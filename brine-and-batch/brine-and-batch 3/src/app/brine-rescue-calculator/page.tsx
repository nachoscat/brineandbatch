import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import BrineRescueCalculator from "@/components/BrineRescueCalculator";

export const metadata: Metadata = pageMetadata(
  "Brine Rescue Calculator — Fix Low-Salt Fermentation Brine | Brine & Batch",
  "Accidentally used 2% salt of water only instead of total weight? Calculate your real equilibrium salinity and the exact grams of salt to add to rescue your ferment.",
  "/brine-rescue-calculator"
);

export default function BrineRescuePage() {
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
          Brine Rescue Calculator
        </h1>
        <p className="text-sm text-stone-600 max-w-md mx-auto">
          Used 2% of water only and forgot to weigh the vegetables? Check your real equilibrium salinity and see exactly how much salt to add.
        </p>
      </div>

      <BrineRescueCalculator />

      <article className="max-w-md mx-auto bg-white rounded-3xl border border-stone-200 p-6 space-y-4 text-sm text-stone-700 leading-relaxed">
        <h2 className="text-base font-bold text-stone-900">
          How to Safely Add Rescue Salt to a Packed Jar
        </h2>
        <ol className="list-decimal pl-4 space-y-2 text-xs text-stone-700">
          <li>
            <strong>Check the clock:</strong> If your jar has been sitting at room temperature for less than 24–48 hours and shows no fuzzy mold or foul odor, you can safely boost the salt.
          </li>
          <li>
            <strong>Pour off a little brine:</strong> Tilt the jar and pour ~100 mL (1/2 cup) of the existing brine into a clean measuring cup.
          </li>
          <li>
            <strong>Dissolve completely:</strong> Stir your calculated rescue salt into that warm or room-temp brine until fully dissolved.
          </li>
          <li>
            <strong>Pour back &amp; gently invert:</strong> Pour the concentrated brine back into the jar, seal the lid, and gently invert 2–3 times to distribute evenly before replacing your weight.
          </li>
        </ol>
        <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-950">
          <strong>Why this happens:</strong> Vegetables are 85%–95% water. If you mix a 2% water-only brine (10 g salt in 500 mL water) and pour it over 600 g of carrots, osmosis balances the salt across all 1,100 g—dropping your real salinity to <strong>0.91%</strong>.
        </div>
      </article>
    </div>
  );
}
