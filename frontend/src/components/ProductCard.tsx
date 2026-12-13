"use client";

import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeftRight,
  CheckCircle2,
  FlaskConical,
  Sparkles,
} from "lucide-react";
import { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const gradeColor =
    product.nutri_grade === "A"
      ? "bg-emerald-600 text-white"
      : product.nutri_grade === "B"
      ? "bg-lime-600 text-white"
      : product.nutri_grade === "C"
      ? "bg-amber-500 text-white"
      : "bg-rose-600 text-white";

  const scoreColor =
    product.safety_score >= 80
      ? "text-emerald-700 bg-emerald-50 border-emerald-200"
      : product.safety_score >= 60
      ? "text-amber-700 bg-amber-50 border-amber-200"
      : "text-rose-700 bg-rose-50 border-rose-200";

  return (
    <article className="rounded-2xl bg-white border border-emerald-100 shadow-sm hover:shadow-md hover:border-emerald-200 transition-all p-5 flex flex-col justify-between gap-4">
      <div className="space-y-4">
        {/* Top Header */}
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-100">
              {product.category}
            </span>
            <h3 className="mt-2 text-lg font-bold text-emerald-950 leading-snug">
              {product.name}
            </h3>
            <p className="text-xs text-emerald-800/70 mt-0.5">
              {product.brand} &bull; Barcode{" "}
              <span className="font-mono">{product.barcode}</span>
            </p>
          </div>

          <div className="flex flex-col items-end gap-1.5 shrink-0">
            <span
              className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-base shadow-sm ${gradeColor}`}
              title={`Nutri-Grade ${product.nutri_grade}`}
            >
              {product.nutri_grade}
            </span>
            <span
              className={`text-[11px] font-semibold px-2 py-0.5 rounded-md border ${scoreColor}`}
            >
              {product.safety_score}/100
            </span>
          </div>
        </div>

        {/* Nutrition Quick Grid */}
        <div className="grid grid-cols-4 gap-2 rounded-xl bg-emerald-50/60 border border-emerald-100 p-3 text-center">
          <div>
            <p className="text-[11px] text-emerald-800/70">Calories</p>
            <p className="text-sm font-bold text-emerald-950">
              {product.nutrition.calories}
            </p>
          </div>
          <div>
            <p className="text-[11px] text-emerald-800/70">Sugar</p>
            <p className="text-sm font-bold text-emerald-950">
              {product.nutrition.sugar_g}g
            </p>
          </div>
          <div>
            <p className="text-[11px] text-emerald-800/70">Protein</p>
            <p className="text-sm font-bold text-emerald-950">
              {product.nutrition.protein_g}g
            </p>
          </div>
          <div>
            <p className="text-[11px] text-emerald-800/70">Fiber</p>
            <p className="text-sm font-bold text-emerald-950">
              {product.nutrition.fiber_g}g
            </p>
          </div>
        </div>

        {/* Allergens & Additives */}
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-900/80 mr-1">
              <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
              Allergens:
            </span>
            {product.allergens.length > 0 ? (
              product.allergens.map((allergen) => (
                <span
                  key={allergen}
                  className="text-xs px-2 py-0.5 rounded-md bg-amber-50 text-amber-800 border border-amber-200 font-medium"
                >
                  {allergen}
                </span>
              ))
            ) : (
              <span className="inline-flex items-center gap-1 text-xs text-emerald-700 font-medium">
                <CheckCircle2 className="w-3.5 h-3.5" /> None listed
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-900/80 mr-1">
              <FlaskConical className="w-3.5 h-3.5 text-emerald-600" />
              Additives:
            </span>
            {product.additives.length > 0 ? (
              product.additives.map((add) => (
                <span
                  key={add.code}
                  className={`text-xs px-2 py-0.5 rounded-md border font-medium ${
                    add.risk_level === "high"
                      ? "bg-rose-50 text-rose-700 border-rose-200"
                      : add.risk_level === "moderate"
                      ? "bg-amber-50 text-amber-800 border-amber-200"
                      : "bg-emerald-50 text-emerald-700 border-emerald-200"
                  }`}
                >
                  {add.code} &middot; {add.name}
                </span>
              ))
            ) : (
              <span className="inline-flex items-center gap-1 text-xs text-emerald-700 font-medium">
                <CheckCircle2 className="w-3.5 h-3.5" /> Additive-free
              </span>
            )}
          </div>
        </div>

        {/* AI Summary */}
        <div className="rounded-xl bg-white border border-emerald-100 p-3 text-xs text-emerald-900/80 leading-relaxed flex items-start gap-2">
          <Sparkles className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
          <p>{product.ai_summary}</p>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="pt-2 border-t border-emerald-50 flex items-center justify-between gap-3">
        <p className="text-xs text-emerald-800/65 truncate">
          {product.ingredients.length} ingredients analyzed
        </p>
        <Link
          href={`/compare?a=${product.id}`}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors shrink-0"
        >
          <ArrowLeftRight className="w-3.5 h-3.5" />
          Compare
        </Link>
      </div>
    </article>
  );
}
