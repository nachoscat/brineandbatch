"use client";

import React, { useState } from "react";
import { JAR_TARE_WEIGHTS } from "@/data/jarWeights";
import NumberField from "@/components/NumberField";

export default function JarTareHelper() {
  const [selectedJarId, setSelectedJarId] = useState<string>("ball-quart-wide");
  const [grossWeightG, setGrossWeightG] = useState<number>(1450);
  const [saltPct, setSaltPct] = useState<number>(2.5);

  const selectedJar =
    JAR_TARE_WEIGHTS.find((j) => j.id === selectedJarId) ?? JAR_TARE_WEIGHTS[3];
  const netContentsG = Math.max(0, grossWeightG - selectedJar.tareGrams);
  const saltNeededG = Math.round(netContentsG * (saltPct / 100) * 10) / 10;

  return (
    <div className="bg-white rounded-3xl border border-stone-200 p-5 sm:p-6 shadow-xs space-y-5">
      <div>
        <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-amber-800 bg-amber-50 px-2.5 py-1 rounded-full">
          Quick Estimator
        </span>
        <h2 className="text-lg font-extrabold text-[#223327] mt-2">
          Forgot to Tare? Calculate Net Weight Now
        </h2>
        <p className="text-xs text-stone-600 mt-0.5">
          Weigh your packed jar (produce + water + glass, lid off unless clip-top) and subtract the standard jar weight below.
        </p>
      </div>

      <div className="space-y-3">
        <div>
          <label
            htmlFor="tare-jar-select"
            className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-1.5"
          >
            1. Pick Your Jar
          </label>
          <select
            id="tare-jar-select"
            value={selectedJarId}
            onChange={(e) => setSelectedJarId(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm font-semibold text-stone-900 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:border-[#223327]"
          >
            {JAR_TARE_WEIGHTS.map((jar) => (
              <option key={jar.id} value={jar.id}>
                {jar.brand} — {jar.name} ({jar.tareGrams} g)
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="bg-stone-50 border border-stone-200 rounded-2xl p-3">
            <label htmlFor="tare-gross" className="block text-[11px] font-semibold text-stone-500 mb-1">
              Full Jar Weight (g)
            </label>
            <NumberField
              id="tare-gross"
              min={0}
              step="any"
              value={grossWeightG}
              onValueChange={setGrossWeightG}
              className="w-full bg-transparent text-xl font-bold text-stone-900 focus:outline-none"
            />
          </div>
          <div className="bg-stone-50 border border-stone-200 rounded-2xl p-3">
            <label htmlFor="tare-salt" className="block text-[11px] font-semibold text-stone-500 mb-1">
              Target Salt %
            </label>
            <input
              id="tare-salt"
              type="number"
              min={1.5}
              max={5.0}
              step={0.5}
              value={saltPct}
              onChange={(e) =>
                setSaltPct(Math.min(5, Math.max(1.5, Number(e.target.value))))
              }
              className="w-full bg-transparent text-xl font-bold text-stone-900 focus:outline-none"
            />
          </div>
        </div>
      </div>

      <div className="bg-[#f2efe8] border border-stone-200 rounded-2xl p-4 grid grid-cols-2 gap-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-stone-500">
            Est. Net Contents
          </p>
          <p className="text-2xl font-extrabold text-stone-900 mt-0.5">
            {netContentsG} <span className="text-sm font-semibold">g</span>
          </p>
          <p className="text-[11px] text-stone-500 mt-0.5">
            ({grossWeightG}g − {selectedJar.tareGrams}g jar)
          </p>
        </div>
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-stone-500">
            Exact Salt ({saltPct}%)
          </p>
          <p className="text-2xl font-extrabold text-[#223327] mt-0.5">
            {saltNeededG} <span className="text-sm font-semibold">g</span>
          </p>
          <p className="text-[11px] text-stone-500 mt-0.5">
            Non-iodized salt
          </p>
        </div>
      </div>
    </div>
  );
}
