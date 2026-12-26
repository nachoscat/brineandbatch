"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import NumberField from "@/components/NumberField";

export default function BrineRescueCalculator() {
  const [unit, setUnit] = useState<"metric" | "imperial">("metric");
  const [vegWeight, setVegWeight] = useState<number>(600);
  const [waterVolume, setWaterVolume] = useState<number>(500);
  const [saltAlreadyAdded, setSaltAlreadyAdded] = useState<number>(10);
  const [targetPct, setTargetPct] = useState<number>(2.5);

  const toggleUnit = (next: "metric" | "imperial") => {
    if (next === unit) return;
    if (next === "imperial") {
      setVegWeight(Math.round((vegWeight / 28.3495) * 10) / 10);
      setWaterVolume(Math.round((waterVolume / 29.5735) * 10) / 10);
    } else {
      setVegWeight(Math.round(vegWeight * 28.3495));
      setWaterVolume(Math.round(waterVolume * 29.5735));
    }
    setUnit(next);
  };

  const result = useMemo(() => {
    const vegG = unit === "metric" ? vegWeight : vegWeight * 28.3495;
    const waterG = unit === "metric" ? waterVolume : waterVolume * 29.5735;
    const totalG = Math.max(1, vegG + waterG);
    const currentPct = (saltAlreadyAdded / totalG) * 100;
    const targetSaltG = totalG * (targetPct / 100);
    const saltToAddG = targetSaltG - saltAlreadyAdded;
    const extraTsp = Math.round((Math.max(0, saltToAddG) / 6) * 10) / 10;

    // If over-salted, how much unsalted water would bring it down to targetPct?
    const waterToAddMl =
      saltToAddG < -0.5
        ? Math.max(0, Math.round(saltAlreadyAdded / (targetPct / 100) - totalG))
        : 0;

    let status: "danger_low" | "under" | "perfect" | "over" = "perfect";
    if (currentPct < 1.8) {
      status = "danger_low";
    } else if (saltToAddG > 0.5) {
      status = "under";
    } else if (saltToAddG < -0.5) {
      status = "over";
    }

    return {
      totalG: Math.round(totalG),
      currentPct: Math.round(currentPct * 100) / 100,
      targetSaltG: Math.round(targetSaltG * 10) / 10,
      saltToAddG: Math.round(saltToAddG * 10) / 10,
      extraTsp,
      waterToAddMl,
      status,
    };
  }, [unit, vegWeight, waterVolume, saltAlreadyAdded, targetPct]);

  return (
    <div className="w-full max-w-md mx-auto bg-white rounded-3xl shadow-sm border border-stone-200 overflow-hidden">
      {/* Header */}
      <div className="px-5 pt-5 pb-4 bg-[#223327] text-stone-50 flex items-center justify-between">
        <div>
          <p className="text-lg font-bold tracking-tight">Brine Rescue Tool</p>
          <p className="text-xs text-stone-300">Fix under-salted or water-only brines</p>
        </div>
        <div className="grid grid-cols-2 bg-white/10 p-0.5 rounded-xl text-xs font-semibold">
          <button
            type="button"
            onClick={() => toggleUnit("metric")}
            className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition ${
              unit === "metric" ? "bg-white text-[#223327]" : "text-stone-200"
            }`}
          >
            g / mL
          </button>
          <button
            type="button"
            onClick={() => toggleUnit("imperial")}
            className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition ${
              unit === "imperial" ? "bg-white text-[#223327]" : "text-stone-200"
            }`}
          >
            oz
          </button>
        </div>
      </div>

      <div className="p-5 space-y-5">
        {/* Inputs */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-stone-50 border border-stone-200 rounded-2xl p-3">
            <label htmlFor="rescue-produce" className="block text-[11px] font-semibold text-stone-500 mb-1">
              Produce ({unit === "metric" ? "g" : "oz"})
            </label>
            <NumberField
              id="rescue-produce"
              min={0}
              step="any"
              value={vegWeight}
              onValueChange={setVegWeight}
              className="w-full bg-transparent text-xl font-bold text-stone-900 focus:outline-none"
            />
          </div>
          <div className="bg-stone-50 border border-stone-200 rounded-2xl p-3">
            <label htmlFor="rescue-water" className="block text-[11px] font-semibold text-stone-500 mb-1">
              Water ({unit === "metric" ? "mL" : "fl oz"})
            </label>
            <NumberField
              id="rescue-water"
              min={0}
              step="any"
              value={waterVolume}
              onValueChange={setWaterVolume}
              className="w-full bg-transparent text-xl font-bold text-stone-900 focus:outline-none"
            />
          </div>
        </div>

        <div className="bg-stone-50 border border-stone-200 rounded-2xl p-3">
          <label htmlFor="rescue-salt" className="block text-[11px] font-semibold text-stone-500 mb-1">
            Salt Already in the Jar (grams)
          </label>
          <NumberField
            id="rescue-salt"
            min={0}
            step="any"
            value={saltAlreadyAdded}
            onValueChange={setSaltAlreadyAdded}
            className="w-full bg-transparent text-xl font-bold text-stone-900 focus:outline-none"
          />
          <p className="text-[11px] text-stone-400 mt-1">
            Tip: 1 tsp fine sea salt ≈ 6 g · 1 tsp Diamond Crystal kosher ≈ 2.8 g
          </p>
        </div>

        {/* Target Salt Slider */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-stone-500">
              Target Safe Equilibrium %
            </label>
            <span className="text-base font-bold text-[#223327]">{targetPct.toFixed(1)}%</span>
          </div>
          <input
            type="range"
            aria-label="Target salt percentage"
            min={2.0}
            max={5.0}
            step={0.1}
            value={targetPct}
            onChange={(e) => setTargetPct(Number(e.target.value))}
            className="w-full accent-[#223327] cursor-pointer"
          />
          <div className="flex justify-between text-[11px] text-stone-400 mt-1">
            <span>2.0% Min Safe</span>
            <span>2.5% Veggies</span>
            <span>3.5% Pickles</span>
            <span>5.0% Strong</span>
          </div>
        </div>

        {/* Diagnosis Card */}
        <div
          className={`rounded-2xl p-4 border space-y-2.5 ${
            result.status === "danger_low"
              ? "bg-red-50 border-red-200"
              : result.status === "under"
              ? "bg-amber-50 border-amber-200"
              : result.status === "over"
              ? "bg-sky-50 border-sky-200"
              : "bg-emerald-50 border-emerald-200"
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-stone-600">
              Actual Salinity
            </span>
            <span
              className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                result.status === "danger_low"
                  ? "bg-red-200 text-red-950"
                  : result.status === "under"
                  ? "bg-amber-200 text-amber-950"
                  : result.status === "over"
                  ? "bg-sky-200 text-sky-950"
                  : "bg-emerald-200 text-emerald-950"
              }`}
            >
              {result.status === "danger_low"
                ? "Too Low — Fix Now"
                : result.status === "under"
                ? "Slightly Low"
                : result.status === "over"
                ? "Above Target"
                : "Safe & On Target"}
            </span>
          </div>

          <p className="text-3xl font-extrabold text-stone-900">
            {result.currentPct.toFixed(2)}%{" "}
            <span className="text-sm font-medium text-stone-500">
              ({saltAlreadyAdded}g / {result.totalG}g total)
            </span>
          </p>

          {(result.status === "danger_low" || result.status === "under") && (
            <div className="pt-2 border-t border-black/10">
              <p className="text-sm font-bold text-stone-900">
                Add{" "}
                <span className="text-lg text-[#223327] underline">
                  +{result.saltToAddG} g
                </span>{" "}
                more non-iodized salt
              </p>
              <p className="text-xs text-stone-600 mt-1">
                (≈ {result.extraTsp} tsp fine sea salt) to bring your jar safely to{" "}
                <strong>{targetPct.toFixed(1)}%</strong> ({result.targetSaltG} g total).
              </p>
            </div>
          )}

          {result.status === "perfect" && (
            <p className="text-xs text-emerald-900 pt-1">
              You&apos;re right on target! No extra salt needed—just keep everything submerged.
            </p>
          )}

          {result.status === "over" && (
            <div className="pt-2 border-t border-black/10 text-xs text-sky-950 space-y-1">
              <p>
                Your jar is <strong>{Math.abs(result.saltToAddG)} g</strong> above your{" "}
                {targetPct.toFixed(1)}% target.
              </p>
              <p>
                {result.currentPct <= 5.0
                  ? "Still completely safe to ferment—it will just ferment slightly slower and taste saltier."
                  : `To dilute back to ${targetPct.toFixed(1)}%, you would need to add ~${result.waterToAddMl} mL of unsalted filtered water (or swap out part of the brine with fresh water).`}
              </p>
            </div>
          )}
        </div>

        <div className="text-center">
          <Link
            href="/jar-tare-weight-chart"
            className="text-xs font-semibold text-[#223327] underline"
          >
            Don&apos;t know your produce + water weight? Check Jar Tare Chart →
          </Link>
        </div>
      </div>
    </div>
  );
}
