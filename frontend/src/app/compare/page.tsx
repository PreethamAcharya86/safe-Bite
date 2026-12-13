"use client";

import React, { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeftRight,
  CheckCircle2,
  AlertTriangle,
  FlaskConical,
  Sparkles,
  Leaf,
  Trophy,
  ArrowLeft,
} from "lucide-react";
import { Product, SAMPLE_PRODUCTS } from "@/types/product";

function CompareContent() {
  const searchParams = useSearchParams();
  const initialA = searchParams.get("a") || SAMPLE_PRODUCTS[0].id;
  const initialB =
    searchParams.get("b") ||
    (initialA === SAMPLE_PRODUCTS[1].id
      ? SAMPLE_PRODUCTS[0].id
      : SAMPLE_PRODUCTS[1].id);

  const [productAId, setProductAId] = useState<string>(initialA);
  const [productBId, setProductBId] = useState<string>(initialB);

  const productA = useMemo<Product>(
    () => SAMPLE_PRODUCTS.find((p) => p.id === productAId) || SAMPLE_PRODUCTS[0],
    [productAId]
  );

  const productB = useMemo<Product>(
    () => SAMPLE_PRODUCTS.find((p) => p.id === productBId) || SAMPLE_PRODUCTS[1],
    [productBId]
  );

  const handleSwap = () => {
    setProductAId(productB.id);
    setProductBId(productA.id);
  };

  const nutritionRows: {
    label: string;
    unit: string;
    aVal: number;
    bVal: number;
    preferLower: boolean;
  }[] = [
    {
      label: "Calories",
      unit: "kcal",
      aVal: productA.nutrition.calories,
      bVal: productB.nutrition.calories,
      preferLower: true,
    },
    {
      label: "Sugar",
      unit: "g",
      aVal: productA.nutrition.sugar_g,
      bVal: productB.nutrition.sugar_g,
      preferLower: true,
    },
    {
      label: "Saturated Fat",
      unit: "g",
      aVal: productA.nutrition.saturated_fat_g,
      bVal: productB.nutrition.saturated_fat_g,
      preferLower: true,
    },
    {
      label: "Sodium",
      unit: "mg",
      aVal: productA.nutrition.sodium_mg,
      bVal: productB.nutrition.sodium_mg,
      preferLower: true,
    },
    {
      label: "Protein",
      unit: "g",
      aVal: productA.nutrition.protein_g,
      bVal: productB.nutrition.protein_g,
      preferLower: false,
    },
    {
      label: "Dietary Fiber",
      unit: "g",
      aVal: productA.nutrition.fiber_g,
      bVal: productB.nutrition.fiber_g,
      preferLower: false,
    },
  ];

  const winner =
    productA.safety_score > productB.safety_score
      ? productA
      : productB.safety_score > productA.safety_score
      ? productB
      : null;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 hover:text-emerald-800 mb-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Search
          </Link>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-emerald-950">
            Compare Food Products
          </h1>
          <p className="text-sm text-emerald-900/70 mt-1">
            Side-by-side transparency breakdown of nutrition, ingredients,
            allergens, and food additives.
          </p>
        </div>

        <button
          type="button"
          onClick={handleSwap}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-emerald-200 hover:bg-emerald-50 text-emerald-800 text-sm font-semibold shadow-xs transition-colors self-start sm:self-auto"
        >
          <ArrowLeftRight className="w-4 h-4 text-emerald-600" />
          Swap Products
        </button>
      </div>

      {/* Product Selectors */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {[
          {
            label: "Product A",
            selectedId: productA.id,
            onChange: setProductAId,
            product: productA,
          },
          {
            label: "Product B",
            selectedId: productB.id,
            onChange: setProductBId,
            product: productB,
          },
        ].map((slot) => (
          <div
            key={slot.label}
            className="rounded-2xl bg-white border border-emerald-200 p-5 shadow-sm space-y-4"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-100">
                {slot.label}
              </span>
              <span className="text-xs font-mono text-emerald-900/60">
                #{slot.product.barcode}
              </span>
            </div>

            <select
              value={slot.selectedId}
              onChange={(e) => slot.onChange(e.target.value)}
              aria-label={`Select ${slot.label}`}
              className="w-full rounded-xl border border-emerald-200 bg-emerald-50/40 px-3.5 py-2.5 text-sm font-semibold text-emerald-950 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              {SAMPLE_PRODUCTS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} — {p.brand}
                </option>
              ))}
            </select>

            <div className="flex items-center justify-between pt-1">
              <div>
                <p className="text-base font-bold text-emerald-950">
                  {slot.product.name}
                </p>
                <p className="text-xs text-emerald-800/70">
                  {slot.product.brand} &bull; {slot.product.category}
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs text-emerald-800/70">SafeBite Score</p>
                <p className="text-2xl font-extrabold text-emerald-700">
                  {slot.product.safety_score}
                  <span className="text-xs font-semibold text-emerald-900/50">
                    /100
                  </span>
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* AI Verdict Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-700 text-white p-5 sm:p-6 shadow-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
            <Trophy className="w-5 h-5 text-emerald-100" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-100 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              AI Transparency Verdict
            </p>
            <h2 className="text-lg font-bold mt-0.5">
              {winner
                ? `${winner.name} (${winner.brand}) scores higher in ingredient & nutrition transparency`
                : "Both products have an equal SafeBite transparency score"}
            </h2>
            <p className="text-sm text-emerald-50/90 mt-1">
              {winner ? winner.ai_summary : productA.ai_summary}
            </p>
          </div>
        </div>
      </div>

      {/* Nutritional Values Comparison */}
      <section className="rounded-2xl bg-white border border-emerald-100 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-emerald-100 bg-emerald-50/50">
          <h2 className="text-base font-bold text-emerald-950">
            Nutritional Values Comparison
          </h2>
          <p className="text-xs text-emerald-800/70">
            Green highlight indicates the healthier value per 100g / serving
          </p>
        </div>

        <div className="divide-y divide-emerald-50">
          {nutritionRows.map((row) => {
            const aBetter = row.preferLower
              ? row.aVal < row.bVal
              : row.aVal > row.bVal;
            const bBetter = row.preferLower
              ? row.bVal < row.aVal
              : row.bVal > row.aVal;

            return (
              <div
                key={row.label}
                className="grid grid-cols-3 items-center px-6 py-3.5 text-sm"
              >
                <div className="font-semibold text-emerald-950">
                  {row.label}
                </div>
                <div className="text-center">
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-bold ${
                      aBetter
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                        : "text-emerald-900/80"
                    }`}
                  >
                    {row.aVal} {row.unit}
                    {aBetter && <CheckCircle2 className="w-3.5 h-3.5" />}
                  </span>
                </div>
                <div className="text-center">
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-bold ${
                      bBetter
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                        : "text-emerald-900/80"
                    }`}
                  >
                    {row.bVal} {row.unit}
                    {bBetter && <CheckCircle2 className="w-3.5 h-3.5" />}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Allergens & Additives Side-by-Side */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {[productA, productB].map((product, idx) => (
          <section
            key={`${product.id}-${idx}`}
            className="rounded-2xl bg-white border border-emerald-100 p-6 shadow-sm space-y-5"
          >
            <div className="border-b border-emerald-50 pb-3">
              <h3 className="text-base font-bold text-emerald-950">
                {product.name}
              </h3>
              <p className="text-xs text-emerald-800/70">
                Allergens, Additives &amp; Ingredients
              </p>
            </div>

            {/* Allergens */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-900/70 flex items-center gap-1.5 mb-2">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                Allergens
              </h4>
              {product.allergens.length > 0 ? (
                <div className="flex flex-wrap gap-1.5">
                  {product.allergens.map((a) => (
                    <span
                      key={a}
                      className="text-xs px-2.5 py-1 rounded-lg bg-amber-50 text-amber-800 border border-amber-200 font-medium"
                    >
                      {a}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-emerald-700 font-medium flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> No common allergens
                  listed
                </p>
              )}
            </div>

            {/* Food Additives */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-900/70 flex items-center gap-1.5 mb-2">
                <FlaskConical className="w-3.5 h-3.5 text-emerald-600" />
                Food Additives
              </h4>
              {product.additives.length > 0 ? (
                <div className="flex flex-wrap gap-1.5">
                  {product.additives.map((add) => (
                    <span
                      key={add.code}
                      className={`text-xs px-2.5 py-1 rounded-lg border font-medium ${
                        add.risk_level === "high"
                          ? "bg-rose-50 text-rose-700 border-rose-200"
                          : add.risk_level === "moderate"
                          ? "bg-amber-50 text-amber-800 border-amber-200"
                          : "bg-emerald-50 text-emerald-700 border-emerald-200"
                      }`}
                    >
                      {add.code} &middot; {add.name} ({add.risk_level})
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-emerald-700 font-medium flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Clean label — zero
                  additives
                </p>
              )}
            </div>

            {/* Ingredients */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-900/70 flex items-center gap-1.5 mb-2">
                <Leaf className="w-3.5 h-3.5 text-emerald-600" />
                Ingredients ({product.ingredients.length})
              </h4>
              <ul className="space-y-1 text-xs text-emerald-900/80 list-disc list-inside">
                {product.ingredients.map((ing) => (
                  <li key={ing}>{ing}</li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

export default function ComparePage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 text-sm text-emerald-800">
          Loading comparison view...
        </div>
      }
    >
      <CompareContent />
    </Suspense>
  );
}
