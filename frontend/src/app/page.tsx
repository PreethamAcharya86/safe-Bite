"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Search,
  ScanBarcode,
  Sparkles,
  Leaf,
  Apple,
  AlertTriangle,
  FlaskConical,
  ArrowLeftRight,
  X,
} from "lucide-react";
import { Product, SAMPLE_PRODUCTS, searchProducts } from "@/types/product";
import { ProductCard } from "@/components/ProductCard";
import { BarcodeScannerModal } from "@/components/BarcodeScannerModal";

const QUICK_TAGS = ["Granola", "Yogurt", "Energy Bar", "Beverages"];

export default function HomePage() {
  const [query, setQuery] = useState("");
  const [products, setProducts] = useState<Product[]>(SAMPLE_PRODUCTS);
  const [loading, setLoading] = useState(false);
  const [scannerOpen, setScannerOpen] = useState(false);
  const [scannedProduct, setScannedProduct] = useState<Product | null>(null);

  useEffect(() => {
    let active = true;
    const timer = setTimeout(async () => {
      setLoading(true);
      const results = await searchProducts(query);
      if (active) {
        setProducts(results);
        setLoading(false);
      }
    }, 200);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [query]);

  const handleProductDetected = (product: Product) => {
    setScannedProduct(product);
    setQuery(product.barcode);
  };

  return (
    <div className="pb-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-emerald-100 bg-gradient-to-b from-emerald-50/90 via-white to-[#f8fbf9]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-14 pb-12 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100/80 text-emerald-800 text-xs font-semibold border border-emerald-200 mb-5">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            AI-Powered Food Transparency Platform
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-emerald-950">
            Safe<span className="text-emerald-600">Bite</span>
          </h1>

          <p className="mt-4 max-w-2xl mx-auto text-base sm:text-lg text-emerald-900/75 leading-relaxed">
            Make informed decisions about the packaged food you consume. Search
            a global product database or scan any barcode to uncover
            ingredients, nutritional values, allergens, and food additives.
          </p>

          {/* Search & Barcode Scanner Bar */}
          <div className="mt-8 max-w-3xl mx-auto">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 p-2 rounded-2xl bg-white border border-emerald-200 shadow-lg shadow-emerald-900/5">
              <div className="relative flex-1 flex items-center">
                <Search className="w-5 h-5 text-emerald-600 absolute left-3.5 pointer-events-none" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => {
                    setScannedProduct(null);
                    setQuery(e.target.value);
                  }}
                  placeholder="Search food product, brand, or barcode..."
                  aria-label="Search food products"
                  className="w-full pl-11 pr-9 py-3 rounded-xl text-sm sm:text-base text-emerald-950 placeholder:text-emerald-900/40 focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => {
                      setQuery("");
                      setScannedProduct(null);
                    }}
                    className="absolute right-2.5 p-1 rounded-md text-emerald-700/60 hover:text-emerald-950 hover:bg-emerald-50"
                    aria-label="Clear search"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={() => setScannerOpen(true)}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold shadow-sm transition-colors shrink-0 cursor-pointer"
              >
                <ScanBarcode className="w-5 h-5" />
                <span>Scan / Upload Barcode</span>
              </button>
            </div>

            {/* Quick Search Chips */}
            <div className="mt-3.5 flex flex-wrap items-center justify-center gap-2 text-xs">
              <span className="text-emerald-900/60 font-medium">Try:</span>
              {QUICK_TAGS.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => {
                    setScannedProduct(null);
                    setQuery(tag);
                  }}
                  className="px-3 py-1 rounded-full bg-white border border-emerald-200 text-emerald-800 hover:bg-emerald-50 hover:border-emerald-300 transition-colors font-medium"
                >
                  {tag}
                </button>
              ))}
              <Link
                href="/compare"
                className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 hover:bg-emerald-100 transition-colors font-semibold"
              >
                <ArrowLeftRight className="w-3 h-3" />
                Compare Products
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Transparency Pillars */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 mt-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {[
            {
              icon: Leaf,
              title: "Ingredients",
              desc: "Full breakdown of whole vs. ultra-processed ingredients.",
            },
            {
              icon: Apple,
              title: "Nutritional Values",
              desc: "Clear calories, sugar, sodium, protein & fiber metrics.",
            },
            {
              icon: AlertTriangle,
              title: "Allergens",
              desc: "Instant alerts for milk, nuts, soy, gluten & traces.",
            },
            {
              icon: FlaskConical,
              title: "Food Additives",
              desc: "E-code risk ratings for preservatives, dyes & stabilizers.",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl bg-white border border-emerald-100 p-4 flex items-start gap-3 shadow-xs"
              >
                <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 border border-emerald-100">
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-emerald-950">
                    {item.title}
                  </h2>
                  <p className="text-xs text-emerald-900/70 mt-0.5 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Product Results */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 mt-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
          <div>
            <h2 className="text-xl font-bold text-emerald-950">
              {scannedProduct
                ? `Barcode Match: ${scannedProduct.name}`
                : query.trim()
                ? `Search Results for "${query}"`
                : "Featured Packaged Foods"}
            </h2>
            <p className="text-sm text-emerald-900/65">
              {loading
                ? "Searching global database..."
                : `Showing ${products.length} product${
                    products.length === 1 ? "" : "s"
                  }`}
            </p>
          </div>
          <Link
            href="/compare"
            className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 hover:text-emerald-800"
          >
            <ArrowLeftRight className="w-4 h-4" />
            Open Side-by-Side Compare
          </Link>
        </div>

        {products.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl bg-white border border-emerald-100 p-10 text-center">
            <p className="text-base font-semibold text-emerald-950">
              No matching food products found
            </p>
            <p className="text-sm text-emerald-900/65 mt-1">
              Try another keyword or scan a barcode image to inspect a product.
            </p>
            <button
              type="button"
              onClick={() => setQuery("")}
              className="mt-4 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium transition-colors"
            >
              Reset Search
            </button>
          </div>
        )}
      </section>

      {/* Barcode Scanner & Upload Modal */}
      <BarcodeScannerModal
        isOpen={scannerOpen}
        onClose={() => setScannerOpen(false)}
        onProductDetected={handleProductDetected}
      />
    </div>
  );
}
