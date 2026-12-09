"use client";

import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import Icon from "@/components/Icon";
import ProductCard from "@/components/ProductCard";
import { BRANDS, CATEGORIES, PRODUCTS } from "@/lib/products";

type Sort = "featured" | "price-asc" | "price-desc" | "name";

const FILTERS = ["All", ...CATEGORIES];
// Watches without a price sort last.
const priceOf = (p: { price: number | null }, missing: number) => (typeof p.price === "number" ? p.price : missing);

export default function ShopCatalog() {
  const searchParams = useSearchParams();
  const [category, setCategory] = useState(() => CATEGORIES.find((c) => c === searchParams.get("category")) ?? "All");
  const [brand, setBrand] = useState(() => BRANDS.find((b) => b === searchParams.get("brand")) ?? "All");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<Sort>("featured");

  const list = useMemo(() => {
    const q = query.toLowerCase().trim();
    const filtered = PRODUCTS.filter((p) => {
      const catOk = category === "All" || p.category === category;
      const brandOk = brand === "All" || p.brand === brand;
      const qOk = !q || `${p.brand} ${p.name} ${p.summary}`.toLowerCase().includes(q);
      return catOk && brandOk && qOk;
    });
    if (sort === "price-asc") filtered.sort((a, b) => priceOf(a, Infinity) - priceOf(b, Infinity));
    if (sort === "price-desc") filtered.sort((a, b) => priceOf(b, -Infinity) - priceOf(a, -Infinity));
    if (sort === "name") filtered.sort((a, b) => `${a.brand} ${a.name}`.localeCompare(`${b.brand} ${b.name}`));
    return filtered;
  }, [category, brand, query, sort]);

  const reset = () => {
    setQuery("");
    setCategory("All");
    setBrand("All");
  };

  return (
    <>
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-lg mb-gutter-xl">
        <div className="flex flex-wrap items-center gap-gutter-sm" role="group" aria-label="Filter by category">
          {FILTERS.map((f) => {
            const active = f === category;
            return (
              <button
                key={f}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(f)}
                className={`inline-flex items-center px-gutter-md py-gutter-sm border rounded-full font-body text-label-md uppercase tracking-widest transition-colors duration-200 ${
                  active
                    ? "bg-light-primary text-light-on-primary border-light-primary"
                    : "bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:border-light-primary"
                }`}
              >
                {f}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-gutter-md">
          <div className="relative flex items-center min-w-[260px]">
            <Icon name="search" className="text-[18px] text-light-on-surface-variant absolute left-3 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search brand or model..."
              aria-label="Search brand or model"
              className="w-full pl-10 pr-gutter-md py-gutter-sm bg-light-surface-container-lowest border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-0"
            />
          </div>
          <select
            value={brand}
            onChange={(e) => setBrand(e.target.value)}
            aria-label="Filter by brand"
            className="px-gutter-md py-gutter-sm pr-10 bg-light-surface-container-lowest border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-0"
          >
            <option value="All">All brands</option>
            {BRANDS.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as Sort)}
            aria-label="Sort watches"
            className="px-gutter-md py-gutter-sm pr-10 bg-light-surface-container-lowest border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-0"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="name">Name: A to Z</option>
          </select>
        </div>
      </div>

      <div className="mb-gutter-lg">
        <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
          {list.length} {list.length === 1 ? "WATCH" : "WATCHES"}
        </span>
      </div>

      {list.length === 0 ? (
        <div className="py-section text-center border border-light-outline-variant bg-light-surface-container-lowest rounded-sm">
          <p className="font-headline text-headline-md text-light-on-surface mb-gutter-sm">No watches match your selection</p>
          <button
            type="button"
            onClick={reset}
            className="font-body text-label-lg uppercase tracking-widest underline underline-offset-4 text-light-on-surface"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {list.map((p, i) => (
            <ProductCard key={p.id} product={p} priority={i < 3} />
          ))}
        </div>
      )}
    </>
  );
}
