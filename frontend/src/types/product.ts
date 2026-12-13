export interface NutritionInfo {
  calories: number;
  protein_g: number;
  carbs_g: number;
  sugar_g: number;
  fat_g: number;
  saturated_fat_g: number;
  fiber_g: number;
  sodium_mg: number;
}

export interface AdditiveInfo {
  code: string;
  name: string;
  risk_level: "low" | "moderate" | "high";
}

export interface Product {
  id: string;
  barcode: string;
  name: string;
  brand: string;
  category: string;
  safety_score: number;
  nutri_grade: "A" | "B" | "C" | "D" | "E";
  ingredients: string[];
  allergens: string[];
  additives: AdditiveInfo[];
  nutrition: NutritionInfo;
  ai_summary: string;
}

export const SAMPLE_PRODUCTS: Product[] = [
  {
    id: "prod-1",
    barcode: "8901058851234",
    name: "Organic Almond & Oat Granola",
    brand: "PureHarvest",
    category: "Breakfast Cereals",
    safety_score: 88,
    nutri_grade: "A",
    ingredients: [
      "Whole Grain Rolled Oats (58%)",
      "Roasted Almonds (14%)",
      "Organic Honey",
      "Cold-Pressed Sunflower Oil",
      "Chicory Root Fiber",
      "Sea Salt",
      "Natural Vanilla Extract",
    ],
    allergens: ["Tree Nuts (Almonds)", "May contain Oats/Gluten"],
    additives: [
      { code: "E306", name: "Tocopherol-rich extract", risk_level: "low" },
    ],
    nutrition: {
      calories: 410,
      protein_g: 11.5,
      carbs_g: 54.0,
      sugar_g: 9.2,
      fat_g: 14.8,
      saturated_fat_g: 1.6,
      fiber_g: 8.4,
      sodium_mg: 115,
    },
    ai_summary:
      "Minimally processed cereal with high dietary fiber, healthy unsaturated fats, and no artificial preservatives.",
  },
  {
    id: "prod-2",
    barcode: "7622210449283",
    name: "ChocoCrunch Energy Bar",
    brand: "VoltSnack",
    category: "Snack Bars",
    safety_score: 52,
    nutri_grade: "D",
    ingredients: [
      "Glucose Syrup",
      "Sugar",
      "Palm Kernel Oil",
      "Whey Protein Concentrate",
      "Cocoa Powder",
      "Soy Lecithin",
      "Artificial Flavoring",
      "TBHQ",
    ],
    allergens: ["Milk", "Soy"],
    additives: [
      { code: "E322", name: "Soy Lecithin", risk_level: "low" },
      { code: "E319", name: "TBHQ (Antioxidant)", risk_level: "high" },
      {
        code: "E476",
        name: "Polyglycerol polyricinoleate",
        risk_level: "moderate",
      },
    ],
    nutrition: {
      calories: 475,
      protein_g: 9.0,
      carbs_g: 62.5,
      sugar_g: 31.0,
      fat_g: 21.0,
      saturated_fat_g: 11.4,
      fiber_g: 2.1,
      sodium_mg: 290,
    },
    ai_summary:
      "High added sugar and saturated fat from palm kernel oil; contains synthetic antioxidant TBHQ.",
  },
  {
    id: "prod-3",
    barcode: "5449000000996",
    name: "Greek Style Plain Yogurt",
    brand: "MeadowFresh",
    category: "Dairy & Alternatives",
    safety_score: 93,
    nutri_grade: "A",
    ingredients: [
      "Pasteurized Skim Milk",
      "Cream",
      "Live Active Yogurt Cultures (L. bulgaricus, S. thermophilus)",
    ],
    allergens: ["Milk"],
    additives: [],
    nutrition: {
      calories: 95,
      protein_g: 10.2,
      carbs_g: 4.1,
      sugar_g: 3.8,
      fat_g: 4.0,
      saturated_fat_g: 2.5,
      fiber_g: 0.0,
      sodium_mg: 48,
    },
    ai_summary:
      "Clean-label fermented dairy with zero additives, high protein density, and no added sugars.",
  },
  {
    id: "prod-4",
    barcode: "3017620422003",
    name: "Sparkling Berry Hydration Drink",
    brand: "FizzWell",
    category: "Beverages",
    safety_score: 64,
    nutri_grade: "C",
    ingredients: [
      "Carbonated Water",
      "Cane Sugar",
      "Citric Acid",
      "Natural Berry Flavors",
      "Sodium Benzoate",
      "Allura Red AC",
    ],
    allergens: [],
    additives: [
      { code: "E330", name: "Citric Acid", risk_level: "low" },
      { code: "E211", name: "Sodium Benzoate", risk_level: "moderate" },
      { code: "E129", name: "Allura Red AC", risk_level: "high" },
    ],
    nutrition: {
      calories: 110,
      protein_g: 0.0,
      carbs_g: 27.0,
      sugar_g: 26.0,
      fat_g: 0.0,
      saturated_fat_g: 0.0,
      fiber_g: 0.0,
      sodium_mg: 75,
    },
    ai_summary:
      "Moderate calorie beverage, but contains synthetic food dye (E129) and preservative (E211).",
  },
];

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export async function searchProducts(query: string): Promise<Product[]> {
  try {
    const res = await fetch(
      `${API_BASE_URL}/api/products?q=${encodeURIComponent(query)}`,
      { cache: "no-store" }
    );
    if (!res.ok) throw new Error("API unavailable");
    return (await res.json()) as Product[];
  } catch {
    const q = query.trim().toLowerCase();
    if (!q) return SAMPLE_PRODUCTS;
    return SAMPLE_PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.barcode.toLowerCase().includes(q)
    );
  }
}
