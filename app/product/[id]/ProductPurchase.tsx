"use client";

import Icon from "@/components/Icon";
import { fullName, type Product } from "@/lib/products";
import { SITE, whatsappUrl } from "@/lib/site";
import { useAddToCart } from "@/lib/useAddToCart";

const BASE =
  "flex-1 inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-sm font-body text-label-lg uppercase tracking-widest transition-colors duration-200";
const PRIMARY = `${BASE} bg-light-primary text-light-on-primary hover:bg-light-primary-container`;
const SECONDARY = `${BASE} bg-light-surface-container-lowest text-light-on-surface border border-light-primary hover:bg-light-surface-container-low`;

export default function ProductPurchase({ product: p }: { product: Product }) {
  const addToCart = useAddToCart();
  const priced = typeof p.price === "number";

  return (
    <>
      <div className="flex flex-col sm:flex-row gap-gutter-md pt-gutter-sm">
        {priced && (
          <button type="button" onClick={() => addToCart(p)} className={PRIMARY}>
            <Icon name="add_shopping_cart" className="text-[18px]" />
            Add to Cart
          </button>
        )}
        <a
          href={whatsappUrl(`Hello ${SITE.name}, I have a question about the ${fullName(p)}.`)}
          target="_blank"
          rel="noopener noreferrer"
          className={priced ? SECONDARY : PRIMARY}
        >
          <Icon name="chat" className="text-[18px]" />
          Ask on WhatsApp
        </a>
      </div>
      <p className="font-body text-body-md text-light-on-surface-variant -mt-gutter-sm">
        {priced ? "Questions about this watch? Ask us on WhatsApp." : "Message us on WhatsApp for the current price and availability."}
      </p>
    </>
  );
}
