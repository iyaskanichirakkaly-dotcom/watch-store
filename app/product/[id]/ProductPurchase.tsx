"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/lib/cart";
import type { Product } from "@/lib/products";

function ChipGroup({
  label,
  options,
  value,
  onChange,
  shape,
}: {
  label: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
  shape: "square" | "pill";
}) {
  return (
    <div className="flex flex-col gap-gutter-sm">
      <span className="font-body text-label-md uppercase tracking-widest text-light-on-surface">{label}</span>
      <div className="flex flex-wrap gap-gutter-sm" role="group" aria-label={label}>
        {options.map((opt) => {
          const active = opt === value;
          return (
            <button
              key={opt}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(opt)}
              className={`px-gutter-md py-gutter-sm border transition-colors duration-200 ${
                shape === "square"
                  ? "rounded-sm font-mono text-mono-md"
                  : "rounded-full font-body text-label-md uppercase tracking-widest"
              } ${
                active
                  ? "bg-light-primary text-light-on-primary border-light-primary"
                  : "bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:border-light-primary"
              }`}
            >
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function ProductPurchase({ product }: { product: Product }) {
  const router = useRouter();
  const { add } = useCart();
  const [size, setSize] = useState(product.defaultSize);
  const [strap, setStrap] = useState(product.defaultStrap);

  const addToCart = () => {
    const variant = `${size} / ${strap}`;
    add(
      { id: product.id, name: product.name, price: product.price, variant, image: product.image },
      `${product.name} (${variant}) added`,
    );
  };

  return (
    <>
      <ChipGroup label="Case Diameter" options={product.sizes} value={size} onChange={setSize} shape="square" />
      <ChipGroup label="Strap Finish" options={product.straps} value={strap} onChange={setStrap} shape="pill" />

      <div className="flex flex-col sm:flex-row gap-gutter-md pt-gutter-sm">
        <button
          type="button"
          onClick={addToCart}
          className="flex-1 inline-flex items-center justify-center px-gutter-xl py-gutter-md bg-light-primary text-light-on-primary rounded-sm font-body text-label-lg uppercase tracking-widest transition-colors duration-200 hover:bg-light-primary-container"
        >
          Add to Cart
        </button>
        <button
          type="button"
          onClick={() => {
            addToCart();
            router.push("/checkout");
          }}
          className="flex-1 inline-flex items-center justify-center px-gutter-xl py-gutter-md bg-light-surface-container-lowest text-light-on-surface border border-light-primary rounded-sm font-body text-label-lg uppercase tracking-widest transition-colors duration-200 hover:bg-light-surface-container-low"
        >
          Buy Now
        </button>
      </div>
    </>
  );
}
