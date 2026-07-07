"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ProductCard } from "./product-card";
import type { Product, ProductCategory, ProductGender } from "@/lib/data/types";

const genders: Array<ProductGender | "All"> = ["All", "Men", "Women"];
const categories: Array<ProductCategory | "All"> = [
  "All",
  "Running",
  "Training",
  "Outdoor",
  "Accessories",
];

type ProductsViewProps = {
  products: Product[];
};

export function ProductsView({ products }: ProductsViewProps) {
  const searchParams = useSearchParams();
  const initialGender = (searchParams.get("gender") as ProductGender | null) ?? "All";
  const initialCategory = (searchParams.get("category") as ProductCategory | null) ?? "All";
  const [gender, setGender] = useState<ProductGender | "All">(initialGender);
  const [category, setCategory] = useState<ProductCategory | "All">(initialCategory);

  const visibleProducts = useMemo(
    () =>
      products.filter((product) => {
        const genderMatch = gender === "All" || product.gender === gender;
        const categoryMatch = category === "All" || product.category === category;
        return genderMatch && categoryMatch;
      }),
    [category, gender, products],
  );

  return (
    <main className="pt-[72px]">
      <section className="section-shell py-16 sm:py-24">
        <div className="max-w-3xl">
          <h1 className="text-5xl font-semibold sm:text-7xl">Products</h1>
          <p className="mt-6 text-lg leading-8 text-[#666666]">
            A focused edit of performance essentials for training, running, outdoor movement,
            and everyday recovery.
          </p>
        </div>

        <div className="mt-12 grid gap-5 border-y border-[#eeeeee] py-6 md:grid-cols-2">
          <div className="flex flex-wrap gap-2">
            {genders.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setGender(item)}
                className={`h-10 px-4 text-sm uppercase tracking-[0.14em] transition ${
                  gender === item ? "bg-black text-white" : "bg-[#f6f6f6] text-black"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-2 md:justify-end">
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                className={`h-10 px-4 text-sm uppercase tracking-[0.14em] transition ${
                  category === item ? "bg-black text-white" : "bg-[#f6f6f6] text-black"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {visibleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </main>
  );
}
