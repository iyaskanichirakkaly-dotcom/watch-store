"use client";

import { useRouter } from "next/navigation";
import { useCart } from "@/lib/cart";
import { fullName, type Product } from "@/lib/products";

export const ADDED_KEY = "watch_store_added";

/** Add a watch to the cart, then open the cart page (which says "added"). */
export function useAddToCart() {
  const { add } = useCart();
  const router = useRouter();
  return (p: Product) => {
    if (typeof p.price !== "number") return;
    add({ id: p.id, name: fullName(p), price: p.price, variant: p.variant, image: p.image });
    try {
      sessionStorage.setItem(ADDED_KEY, fullName(p));
    } catch {}
    router.push("/cart");
  };
}
