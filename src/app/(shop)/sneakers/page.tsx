"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { products } from "@/lib/data/products";
import type { Brand, Category } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { SneakerCard } from "@/components/sneaker-card";

const validBrands: (Brand | "all")[] = ["all", "nike", "adidas", "puma"];

const brands: { label: string; value: Brand | "all" }[] = [
  { label: "All", value: "all" },
  { label: "Nike", value: "nike" },
  { label: "Adidas", value: "adidas" },
  { label: "Puma", value: "puma" },
];

const categories: { label: string; value: Category | "all" }[] = [
  { label: "Men", value: "men" },
  { label: "Women", value: "women" },
  { label: "Unisex", value: "unisex" },
];

function getInitialBrand(param: string | null): Brand | "all" {
  if (param && validBrands.includes(param as Brand | "all")) {
    return param as Brand | "all";
  }
  return "all";
}

function SneakersContent() {
  const searchParams = useSearchParams();
  const [activeBrand, setActiveBrand] = useState<Brand | "all">(() =>
    getInitialBrand(searchParams.get("brand")),
  );
  const [activeCategory, setActiveCategory] = useState<Category | "all">("all");

  const filteredProducts = products.filter((product) => {
    const matchesBrand = activeBrand === "all" || product.brand === activeBrand;
    const matchesCategory =
      activeCategory === "all" || product.category === activeCategory;
    return matchesBrand && matchesCategory;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">All Sneakers</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {filteredProducts.length} products
        </p>
      </div>

      <div className="mb-8 flex flex-wrap items-center gap-2">
        {brands.map((brand) => (
          <Button
            key={brand.value}
            variant={activeBrand === brand.value ? "default" : "outline"}
            size="sm"
            onClick={() => setActiveBrand(brand.value)}
          >
            {brand.label}
          </Button>
        ))}

        <div className="mx-2 h-6 w-px bg-border" />

        {categories.map((category) => (
          <Button
            key={category.value}
            variant={activeCategory === category.value ? "default" : "outline"}
            size="sm"
            onClick={() => setActiveCategory(category.value)}
          >
            {category.label}
          </Button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {filteredProducts.map((product) => (
          <SneakerCard key={product.id} product={product} />
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="py-20 text-center">
          <p className="text-lg text-muted-foreground">
            No sneakers found with the selected filters.
          </p>
        </div>
      )}
    </div>
  );
}

export default function SneakersPage() {
  return (
    <Suspense>
      <SneakersContent />
    </Suspense>
  );
}
