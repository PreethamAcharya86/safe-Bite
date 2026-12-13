from fastapi import FastAPI, File, UploadFile, Query
from fastapi.middleware.cors import CORSMiddleware
from typing import List, Optional
from pydantic import BaseModel

app = FastAPI(
    title="SafeBite API",
    description="AI-powered food transparency platform backend",
    version="0.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class NutritionInfo(BaseModel):
    calories: int
    protein_g: float
    carbs_g: float
    sugar_g: float
    fat_g: float
    saturated_fat_g: float
    fiber_g: float
    sodium_mg: int


class AdditiveInfo(BaseModel):
    code: str
    name: str
    risk_level: str  # "low" | "moderate" | "high"


class Product(BaseModel):
    id: str
    barcode: str
    name: str
    brand: str
    category: str
    safety_score: int
    nutri_grade: str
    ingredients: List[str]
    allergens: List[str]
    additives: List[AdditiveInfo]
    nutrition: NutritionInfo
    ai_summary: str


SAMPLE_PRODUCTS: List[Product] = [
    Product(
        id="prod-1",
        barcode="8901058851234",
        name="Organic Almond & Oat Granola",
        brand="PureHarvest",
        category="Breakfast Cereals",
        safety_score=88,
        nutri_grade="A",
        ingredients=[
            "Whole Grain Rolled Oats (58%)",
            "Roasted Almonds (14%)",
            "Organic Honey",
            "Cold-Pressed Sunflower Oil",
            "Chicory Root Fiber",
            "Sea Salt",
            "Natural Vanilla Extract",
        ],
        allergens=["Tree Nuts (Almonds)", "May contain Oats/Gluten"],
        additives=[
            AdditiveInfo(code="E306", name="Tocopherol-rich extract", risk_level="low")
        ],
        nutrition=NutritionInfo(
            calories=410,
            protein_g=11.5,
            carbs_g=54.0,
            sugar_g=9.2,
            fat_g=14.8,
            saturated_fat_g=1.6,
            fiber_g=8.4,
            sodium_mg=115,
        ),
        ai_summary="Minimally processed cereal with high dietary fiber, healthy unsaturated fats, and no artificial preservatives.",
    ),
    Product(
        id="prod-2",
        barcode="7622210449283",
        name="ChocoCrunch Energy Bar",
        brand="VoltSnack",
        category="Snack Bars",
        safety_score=52,
        nutri_grade="D",
        ingredients=[
            "Glucose Syrup",
            "Sugar",
            "Palm Kernel Oil",
            "Whey Protein Concentrate",
            "Cocoa Powder",
            "Soy Lecithin",
            "Artificial Flavoring",
            "TBHQ",
        ],
        allergens=["Milk", "Soy"],
        additives=[
            AdditiveInfo(code="E322", name="Soy Lecithin", risk_level="low"),
            AdditiveInfo(code="E319", name="TBHQ (Antioxidant)", risk_level="high"),
            AdditiveInfo(code="E476", name="Polyglycerol polyricinoleate", risk_level="moderate"),
        ],
        nutrition=NutritionInfo(
            calories=475,
            protein_g=9.0,
            carbs_g=62.5,
            sugar_g=31.0,
            fat_g=21.0,
            saturated_fat_g=11.4,
            fiber_g=2.1,
            sodium_mg=290,
        ),
        ai_summary="High added sugar and saturated fat from palm kernel oil; contains synthetic antioxidant TBHQ.",
    ),
    Product(
        id="prod-3",
        barcode="5449000000996",
        name="Greek Style Plain Yogurt",
        brand="MeadowFresh",
        category="Dairy & Alternatives",
        safety_score=93,
        nutri_grade="A",
        ingredients=[
            "Pasteurized Skim Milk",
            "Cream",
            "Live Active Yogurt Cultures (L. bulgaricus, S. thermophilus)",
        ],
        allergens=["Milk"],
        additives=[],
        nutrition=NutritionInfo(
            calories=95,
            protein_g=10.2,
            carbs_g=4.1,
            sugar_g=3.8,
            fat_g=4.0,
            saturated_fat_g=2.5,
            fiber_g=0.0,
            sodium_mg=48,
        ),
        ai_summary="Clean-label fermented dairy with zero additives, high protein density, and no added sugars.",
    ),
    Product(
        id="prod-4",
        barcode="3017620422003",
        name="Sparkling Berry Hydration Drink",
        brand="FizzWell",
        category="Beverages",
        safety_score=64,
        nutri_grade="C",
        ingredients=[
            "Carbonated Water",
            "Cane Sugar",
            "Citric Acid",
            "Natural Berry Flavors",
            "Sodium Benzoate",
            "Allura Red AC",
        ],
        allergens=[],
        additives=[
            AdditiveInfo(code="E330", name="Citric Acid", risk_level="low"),
            AdditiveInfo(code="E211", name="Sodium Benzoate", risk_level="moderate"),
            AdditiveInfo(code="E129", name="Allura Red AC", risk_level="high"),
        ],
        nutrition=NutritionInfo(
            calories=110,
            protein_g=0.0,
            carbs_g=27.0,
            sugar_g=26.0,
            fat_g=0.0,
            saturated_fat_g=0.0,
            fiber_g=0.0,
            sodium_mg=75,
        ),
        ai_summary="Moderate calorie beverage, but contains synthetic food dye (E129) and preservative (E211).",
    ),
]


@app.get("/health")
def health_check():
    return {"status": "ok", "service": "SafeBite API"}


@app.get("/api/products", response_model=List[Product])
def search_products(q: Optional[str] = Query(default="", description="Search by name, brand, or barcode")):
    if not q or not q.strip():
        return SAMPLE_PRODUCTS
    term = q.strip().lower()
    return [
        p
        for p in SAMPLE_PRODUCTS
        if term in p.name.lower()
        or term in p.brand.lower()
        or term in p.category.lower()
        or term in p.barcode.lower()
    ]


@app.get("/api/products/{product_id}", response_model=Optional[Product])
def get_product(product_id: str):
    for p in SAMPLE_PRODUCTS:
        if p.id == product_id or p.barcode == product_id:
            return p
    return None


@app.post("/api/scan-barcode")
async def scan_barcode(file: UploadFile = File(...)):
    # Placeholder endpoint for Step 1 UI integration
    return {
        "filename": file.filename,
        "detected_barcode": SAMPLE_PRODUCTS[0].barcode,
        "product": SAMPLE_PRODUCTS[0],
        "message": "Barcode image received (UI preview mode).",
    }
