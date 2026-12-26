"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { useForm, ValidationError } from "@formspree/react";
import { FERMENT_PRESETS, FermentPreset } from "@/data/presets";
import { FermentRecipe } from "@/data/recipes";
import { JAR_TARE_WEIGHTS } from "@/data/jarWeights";
import NumberField from "@/components/NumberField";

interface SavedBatch {
  id: string;
  name: string;
  saltGrams: number;
  saltPct: number;
  vegGrams: number;
  waterMl: number;
  startedAt: string;
  targetDays: number;
}

interface BrineCalculatorProps {
  initialPreset?: FermentPreset;
  initialRecipe?: FermentRecipe;
}

export default function BrineCalculator({
  initialPreset,
  initialRecipe,
}: BrineCalculatorProps) {
  const [activeTab, setActiveTab] = useState<"calc" | "batches" | "guide">("calc");
  const [unit, setUnit] = useState<"metric" | "imperial">("metric");
  const [method, setMethod] = useState<"total" | "brine">(
    initialRecipe?.method ?? initialPreset?.defaultMethod ?? "total"
  );
  const [presetSlug, setPresetSlug] = useState<string>(
    initialRecipe?.presetSlug ?? initialPreset?.slug ?? "custom"
  );
  const [vegWeight, setVegWeight] = useState<number>(
    initialRecipe?.vegGrams ?? initialPreset?.defaultVegGrams ?? 500
  );
  const [waterVolume, setWaterVolume] = useState<number>(
    initialRecipe?.waterMl ?? initialPreset?.defaultWaterMl ?? 500
  );
  const [saltPct, setSaltPct] = useState<number>(
    initialRecipe?.saltPct ?? initialPreset?.defaultSaltPct ?? 2.5
  );
  const [roomTempC, setRoomTempC] = useState<number>(20);

  // "Forgot to tare empty jar?" helper
  const [showTareHelper, setShowTareHelper] = useState<boolean>(false);
  const [selectedJarId, setSelectedJarId] = useState<string>("ball-quart-wide");
  const [grossJarWeightG, setGrossJarWeightG] = useState<number>(1400);

  // Saved batches (localStorage)
  const [batches, setBatches] = useState<SavedBatch[]>([]);
  const [batchNameInput, setBatchNameInput] = useState<string>(
    initialRecipe?.shortName ?? initialPreset?.name ?? "Custom Ferment"
  );

  // Waitlist Modal (Formspree React)
  const [showWaitlist, setShowWaitlist] = useState<boolean>(false);
  const [formState, handleFormSubmit, resetForm] = useForm("mpprobpb");

  useEffect(() => {
    try {
      const raw = localStorage.getItem("brine_batch_saved_v1");
      if (raw) setBatches(JSON.parse(raw));
    } catch {
      // ignore storage errors
    }
  }, []);

  const persistBatches = (next: SavedBatch[]) => {
    setBatches(next);
    try {
      localStorage.setItem("brine_batch_saved_v1", JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  };

  const applyPreset = (slug: string) => {
    setPresetSlug(slug);
    const found = FERMENT_PRESETS.find((p) => p.slug === slug);
    if (!found) return;
    setMethod(found.defaultMethod);
    setSaltPct(found.defaultSaltPct);
    setVegWeight(
      unit === "metric"
        ? found.defaultVegGrams
        : Math.round((found.defaultVegGrams / 28.3495) * 10) / 10
    );
    setWaterVolume(
      unit === "metric"
        ? found.defaultWaterMl
        : Math.round((found.defaultWaterMl / 29.5735) * 10) / 10
    );
    setBatchNameInput(found.name);
  };

  const toggleUnit = (nextUnit: "metric" | "imperial") => {
    if (nextUnit === unit) return;
    if (nextUnit === "imperial") {
      setVegWeight(Math.round((vegWeight / 28.3495) * 10) / 10);
      setWaterVolume(Math.round((waterVolume / 29.5735) * 10) / 10);
    } else {
      setVegWeight(Math.round(vegWeight * 28.3495));
      setWaterVolume(Math.round(waterVolume * 29.5735));
    }
    setUnit(nextUnit);
  };

  const calc = useMemo(() => {
    const vegG = unit === "metric" ? vegWeight : vegWeight * 28.3495;
    const waterG = unit === "metric" ? waterVolume : waterVolume * 29.5735;
    const baseG = method === "total" ? Math.max(0, vegG) + Math.max(0, waterG) : Math.max(0, waterG);
    const saltG = Math.round(baseG * (saltPct / 100) * 10) / 10;
    const fineSaltTsp = Math.round((saltG / 6) * 10) / 10;

    // Temperature adjustment (baseline 20°C)
    const activePreset = FERMENT_PRESETS.find((p) => p.slug === presetSlug);
    // The recipe's own timing only applies while its ferment is still selected.
    const recipe = initialRecipe?.presetSlug === presetSlug ? initialRecipe : undefined;
    const baseMin = recipe?.idealDaysMin ?? activePreset?.idealDaysMin ?? 5;
    const baseMax = recipe?.idealDaysMax ?? activePreset?.idealDaysMax ?? 14;
    const tempFactor = Math.pow(0.92, roomTempC - 20);
    const estMin = Math.max(2, Math.round(baseMin * tempFactor));
    const estMax = Math.max(estMin + 2, Math.round(baseMax * tempFactor));

    return {
      vegG: Math.round(vegG),
      waterG: Math.round(waterG),
      baseG: Math.round(baseG),
      saltG,
      fineSaltTsp,
      estMin,
      estMax,
    };
  }, [unit, method, vegWeight, waterVolume, saltPct, roomTempC, presetSlug, initialRecipe]);

  const handleSaveBatch = () => {
    const newBatch: SavedBatch = {
      id: String(Date.now()),
      name: batchNameInput.trim() || "Ferment Batch",
      saltGrams: calc.saltG,
      saltPct,
      vegGrams: calc.vegG,
      waterMl: calc.waterG,
      startedAt: new Date().toISOString(),
      targetDays: calc.estMin,
    };
    persistBatches([newBatch, ...batches]);
    setActiveTab("batches");
  };

  const handleDeleteBatch = (id: string) => {
    persistBatches(batches.filter((b) => b.id !== id));
  };

  const tempDisplay =
    unit === "metric"
      ? `${roomTempC}°C`
      : `${Math.round((roomTempC * 9) / 5 + 32)}°F`;

  return (
    <div className="w-full max-w-md mx-auto bg-white rounded-3xl shadow-sm border border-stone-200 overflow-hidden">
      {/* Header */}
      <div className="px-5 pt-5 pb-4 bg-[#223327] text-stone-50">
        <div className="flex items-center justify-between">
          <div>
            <Link href="/" className="text-lg font-bold tracking-tight">
              Brine &amp; Batch
            </Link>
            <p className="text-xs text-stone-300">Precision Fermentation Utility</p>
          </div>
          {/* Unit Toggle */}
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

        {/* Navigation Tabs */}
        <div className="grid grid-cols-3 gap-1.5 mt-4 bg-black/20 p-1 rounded-2xl text-xs font-semibold">
          <button
            type="button"
            onClick={() => setActiveTab("calc")}
            className={`py-2 rounded-xl transition ${
              activeTab === "calc" ? "bg-white text-[#223327]" : "text-stone-200"
            }`}
          >
            Calculator
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("batches")}
            className={`py-2 rounded-xl transition ${
              activeTab === "batches" ? "bg-white text-[#223327]" : "text-stone-200"
            }`}
          >
            Batches ({batches.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("guide")}
            className={`py-2 rounded-xl transition ${
              activeTab === "guide" ? "bg-white text-[#223327]" : "text-stone-200"
            }`}
          >
            Safety Guide
          </button>
        </div>
      </div>

      {/* TAB 1: CALCULATOR */}
      {activeTab === "calc" && (
        <div className="p-5 space-y-5">
          {/* Ferment Preset Selector (15 Presets) */}
          <div className="space-y-2">
            <label
              htmlFor="preset-select"
              className="block text-xs font-semibold uppercase tracking-wider text-stone-500"
            >
              Ferment Preset
            </label>
            <select
              id="preset-select"
              value={presetSlug}
              onChange={(e) => {
                if (e.target.value === "custom") {
                  setPresetSlug("custom");
                } else {
                  applyPreset(e.target.value);
                }
              }}
              className="w-full px-3.5 py-2.5 text-sm font-semibold text-stone-900 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:border-[#223327]"
            >
              <option value="custom">Custom Ferment</option>
              {FERMENT_PRESETS.map((p) => (
                <option key={p.slug} value={p.slug}>
                  {p.name} ({p.defaultSaltPct}% salt)
                </option>
              ))}
            </select>
            <div className="flex gap-1.5 overflow-x-auto pb-1">
              {FERMENT_PRESETS.slice(0, 6).map((p) => (
                <button
                  key={p.slug}
                  type="button"
                  onClick={() => applyPreset(p.slug)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium border transition shrink-0 ${
                    presetSlug === p.slug
                      ? "bg-[#223327] text-white border-[#223327]"
                      : "bg-stone-50 text-stone-700 border-stone-200 hover:border-stone-400"
                  }`}
                >
                  {p.shortName}
                </button>
              ))}
            </div>
          </div>

          {/* Method Toggle */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-2">
              Calculation Method
            </label>
            <div className="grid grid-cols-2 gap-2 bg-stone-100 p-1 rounded-2xl">
              <button
                type="button"
                onClick={() => setMethod("total")}
                className={`py-2.5 px-3 rounded-xl text-xs font-semibold transition ${
                  method === "total"
                    ? "bg-white text-stone-900 shadow-xs"
                    : "text-stone-600"
                }`}
              >
                Total Weight (Best)
              </button>
              <button
                type="button"
                onClick={() => setMethod("brine")}
                className={`py-2.5 px-3 rounded-xl text-xs font-semibold transition ${
                  method === "brine"
                    ? "bg-white text-stone-900 shadow-xs"
                    : "text-stone-600"
                }`}
              >
                Water Brine Only
              </button>
            </div>
            <p className="text-[11px] text-stone-500 mt-1.5 leading-snug">
              {method === "total"
                ? "Equilibrium method: counts produce + water so final salinity stays exact."
                : `Heads up: veggies dilute a water-only brine. A ${saltPct.toFixed(1)}% water brine usually settles around ~${(saltPct * 0.55).toFixed(1)}% final equilibrium salinity.`}
            </p>
          </div>

          {/* Weight / Volume Inputs */}
          <div className="grid grid-cols-2 gap-3">
            {method === "total" && (
              <div className="bg-stone-50 border border-stone-200 rounded-2xl p-3">
                <label htmlFor="calc-produce" className="block text-[11px] font-semibold text-stone-500 mb-1">
                  Produce ({unit === "metric" ? "g" : "oz"})
                </label>
                <NumberField
                  id="calc-produce"
                  min={0}
                  step="any"
                  value={vegWeight}
                  onValueChange={setVegWeight}
                  className="w-full bg-transparent text-xl font-bold text-stone-900 focus:outline-none"
                />
              </div>
            )}
            <div
              className={`bg-stone-50 border border-stone-200 rounded-2xl p-3 ${
                method === "brine" ? "col-span-2" : ""
              }`}
            >
              <label htmlFor="calc-water" className="block text-[11px] font-semibold text-stone-500 mb-1">
                Water ({unit === "metric" ? "mL" : "fl oz"})
              </label>
              <NumberField
                id="calc-water"
                min={0}
                step="any"
                value={waterVolume}
                onValueChange={setWaterVolume}
                className="w-full bg-transparent text-xl font-bold text-stone-900 focus:outline-none"
              />
            </div>
          </div>

          {/* Forgot to Tare Helper */}
          {method === "total" && (
            <div className="space-y-2">
              <button
                type="button"
                onClick={() => setShowTareHelper((prev) => !prev)}
                className="text-xs font-semibold text-amber-800 hover:text-amber-950 underline"
              >
                {showTareHelper
                  ? "Hide jar tare estimator"
                  : "Forgot to weigh your empty jar? Subtract jar tare →"}
              </button>

              {showTareHelper && (
                <div className="p-3.5 rounded-2xl bg-amber-50/70 border border-amber-200 space-y-2.5">
                  <select
                    aria-label="Jar type"
                    value={selectedJarId}
                    onChange={(e) => setSelectedJarId(e.target.value)}
                    className="w-full px-3 py-2 text-xs font-semibold text-stone-900 bg-white border border-amber-200 rounded-xl focus:outline-none"
                  >
                    {JAR_TARE_WEIGHTS.map((j) => (
                      <option key={j.id} value={j.id}>
                        {j.brand} {j.name} ({j.tareGrams}g)
                      </option>
                    ))}
                  </select>
                  <div className="flex items-center gap-2">
                    <NumberField
                      aria-label="Full jar weight in grams"
                      min={0}
                      step="any"
                      value={grossJarWeightG}
                      onValueChange={setGrossJarWeightG}
                      placeholder="Full jar weight (g)"
                      className="flex-1 min-w-0 px-3 py-2 text-xs font-bold bg-white border border-amber-200 rounded-xl focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const jar =
                          JAR_TARE_WEIGHTS.find((j) => j.id === selectedJarId) ??
                          JAR_TARE_WEIGHTS[3];
                        const netG = Math.max(0, grossJarWeightG - jar.tareGrams);
                        setUnit("metric");
                        setVegWeight(netG);
                        setWaterVolume(0);
                        setShowTareHelper(false);
                      }}
                      className="px-3.5 py-2 bg-[#223327] text-white text-xs font-semibold rounded-xl shrink-0"
                    >
                      Apply Net g
                    </button>
                  </div>
                  <p className="text-[11px] text-amber-900 leading-snug">
                    Enter your full jar scale reading (in grams). Clicking Apply puts the combined produce + water net weight into Produce and sets Water to 0.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Salt Percentage Slider */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                Target Salt %
              </label>
              <span className="text-base font-bold text-[#223327]">{saltPct.toFixed(1)}%</span>
            </div>
            <input
              type="range"
              aria-label="Target salt percentage"
              min={1.5}
              max={5.0}
              step={0.1}
              value={saltPct}
              onChange={(e) => setSaltPct(Number(e.target.value))}
              className="w-full accent-[#223327] cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-stone-400 mt-1">
              <span>1.5% Mild</span>
              <span>2.0% Kraut</span>
              <span>3.5% Pickles</span>
              <span>5.0% Strong</span>
            </div>
          </div>

          {/* Room Temp Slider */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                Kitchen Temperature
              </label>
              <span className="text-sm font-semibold text-stone-700">{tempDisplay}</span>
            </div>
            <input
              type="range"
              aria-label="Kitchen temperature"
              min={15}
              max={28}
              step={1}
              value={roomTempC}
              onChange={(e) => setRoomTempC(Number(e.target.value))}
              className="w-full accent-amber-700 cursor-pointer"
            />
          </div>

          {/* Result Card */}
          <div className="bg-[#f2efe8] border border-stone-200 rounded-2xl p-4 space-y-3">
            <div className="flex items-baseline justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                  Exact Salt Needed
                </p>
                <p className="text-4xl font-extrabold text-[#223327] tracking-tight">
                  {calc.saltG} <span className="text-lg font-semibold">g</span>
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs text-stone-500">Est. Ready Window</p>
                <p className="text-base font-bold text-stone-800">
                  {calc.estMin}–{calc.estMax} days
                </p>
              </div>
            </div>
            <p className="text-xs text-stone-600 leading-relaxed">
              ≈ <strong>{calc.fineSaltTsp} tsp</strong> fine sea salt (always weigh in grams—kosher crystals vary widely). Use <strong>non-iodized</strong> salt only.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="space-y-2.5">
            <div className="flex gap-2">
              <input
                type="text"
                aria-label="Batch name"
                value={batchNameInput}
                onChange={(e) => setBatchNameInput(e.target.value)}
                placeholder="Batch name (e.g. Fall Kraut)"
                className="flex-1 min-w-0 px-3.5 py-2.5 text-sm border border-stone-200 rounded-xl bg-stone-50 focus:outline-none focus:border-[#223327]"
              />
              <button
                type="button"
                onClick={handleSaveBatch}
                className="px-4 py-2.5 bg-[#223327] text-white text-sm font-semibold rounded-xl hover:bg-[#1a281e] transition shrink-0"
              >
                Log Jar
              </button>
            </div>
            <button
              type="button"
              onClick={() => setShowWaitlist(true)}
              className="w-full py-3 px-4 bg-amber-100 text-amber-950 border border-amber-200 text-sm font-semibold rounded-xl hover:bg-amber-200/80 transition"
            >
              Get Burp Reminders &amp; Cloud Sync (Pro Early Access)
            </button>
          </div>
        </div>
      )}

      {/* TAB 2: SAVED BATCHES */}
      {activeTab === "batches" && (
        <div className="p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-stone-800">Active Jars (This Device)</h2>
            <button
              type="button"
              onClick={() => setShowWaitlist(true)}
              className="text-xs font-semibold text-amber-800 underline"
            >
              Enable Push Alerts
            </button>
          </div>
          {batches.length === 0 ? (
            <div className="text-center py-8 bg-stone-50 rounded-2xl border border-dashed border-stone-200">
              <p className="text-sm text-stone-500">No active jars logged yet.</p>
              <button
                type="button"
                onClick={() => setActiveTab("calc")}
                className="mt-3 px-4 py-2 bg-[#223327] text-white text-xs font-semibold rounded-xl"
              >
                Start a Batch
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {batches.map((b) => {
                const daysElapsed = Math.max(
                  0,
                  Math.floor(
                    (Date.now() - new Date(b.startedAt).getTime()) / (1000 * 60 * 60 * 24)
                  )
                );
                return (
                  <div
                    key={b.id}
                    className="p-3.5 rounded-2xl border border-stone-200 bg-stone-50 flex items-center justify-between gap-3"
                  >
                    <div>
                      <p className="font-bold text-stone-900 text-sm">{b.name}</p>
                      <p className="text-xs text-stone-600 mt-0.5">
                        {b.saltGrams}g salt ({b.saltPct}%) · Day {daysElapsed} of ~{b.targetDays}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteBatch(b.id)}
                      className="text-xs text-stone-400 hover:text-red-600 font-medium px-2 py-1"
                    >
                      Remove
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: SAFETY GUIDE */}
      {activeTab === "guide" && (
        <div className="p-5 space-y-4 text-sm text-stone-700 leading-relaxed">
          <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200">
            <h3 className="font-bold text-emerald-950 text-sm">Kahm Yeast (Usually Harmless)</h3>
            <p className="text-xs text-emerald-900 mt-1">
              Flat, milky-white, wrinkled film on the brine surface. Skim it off cleanly, keep solids submerged, and smell—it should smell yeasty or sour, never rotten.
            </p>
          </div>
          <div className="p-3.5 rounded-2xl bg-red-50 border border-red-200">
            <h3 className="font-bold text-red-950 text-sm">Fuzzy Mold (Toss the Batch)</h3>
            <p className="text-xs text-red-900 mt-1">
              Fuzzy, hairy, green, black, blue, or pink spots growing above the brine. When in doubt, throw it out—never skim fuzzy mold off a ferment.
            </p>
          </div>
          <div className="p-3.5 rounded-2xl bg-stone-50 border border-stone-200">
            <h3 className="font-bold text-stone-900 text-sm">Golden Rules</h3>
            <ul className="text-xs text-stone-600 mt-1.5 space-y-1 list-disc pl-4">
              <li>Always weigh salt in grams—1 tbsp of kosher salt weighs far less than fine sea salt.</li>
              <li>Use filtered or dechlorinated water and non-iodized salt.</li>
              <li>Keep all vegetables and stray seeds submerged beneath the brine.</li>
            </ul>
          </div>
        </div>
      )}

      {/* WAITLIST MODAL */}
      {showWaitlist && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-sm rounded-3xl p-6 shadow-xl space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-bold text-stone-900">Brine &amp; Batch Pro</h3>
                <p className="text-xs text-stone-500 mt-0.5">
                  iOS &amp; Android app + automated burp reminders
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setShowWaitlist(false);
                  resetForm();
                }}
                className="text-stone-400 hover:text-stone-700 text-lg font-bold px-2"
              >
                ×
              </button>
            </div>

            {formState.succeeded ? (
              <div className="p-4 rounded-2xl bg-emerald-50 text-emerald-900 text-sm">
                You&apos;re on the list! We&apos;ll email you when Founding Member access (€29 lifetime) opens.
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-3">
                <ul className="text-xs text-stone-600 space-y-1.5 list-disc pl-4">
                  <li>Automated push/email burp &amp; taste-test alerts</li>
                  <li>Cloud sync across web, iOS, and Android</li>
                  <li>Printable PDF jar labels &amp; recipe logbook</li>
                </ul>
                <input type="hidden" name="source" value={initialRecipe ? `recipe:${initialRecipe.slug}` : presetSlug} />
                <input type="hidden" name="saltPct" value={`${saltPct}%`} />
                <div>
                  <input
                    id="waitlist-email"
                    type="email"
                    aria-label="Email address"
                    name="email"
                    required
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 text-sm border border-stone-300 rounded-xl focus:outline-none focus:border-[#223327]"
                  />
                  <ValidationError
                    prefix="Email"
                    field="email"
                    errors={formState.errors}
                    className="text-xs text-red-600 mt-1"
                  />
                </div>
                <ValidationError
                  errors={formState.errors}
                  className="text-xs text-red-600"
                />
                <button
                  type="submit"
                  disabled={formState.submitting}
                  className="w-full py-3 bg-[#223327] text-white text-sm font-semibold rounded-xl hover:bg-[#1a281e] transition disabled:opacity-50"
                >
                  {formState.submitting ? "Joining..." : "Join Founding Waitlist"}
                </button>
                <p className="text-[11px] text-stone-500">
                  We use your email only for Brine &amp; Batch Pro updates. See our{" "}
                  <Link href="/privacy" className="underline">
                    privacy policy
                  </Link>
                  .
                </p>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
