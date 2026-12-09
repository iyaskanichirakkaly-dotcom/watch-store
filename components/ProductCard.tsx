"use client";

import Link from "next/link";
import Icon from "@/components/Icon";
import ProductImage from "@/components/ProductImage";
import { fullName, type Product } from "@/lib/products";
import { SITE, priceLabel, whatsappUrl } from "@/lib/site";
import { useAddToCart } from "@/lib/useAddToCart";

type Props = { product: Product; priority?: boolean };

const BUTTON =
  "inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-sm bg-light-primary text-light-on-primary rounded-sm font-body text-label-md uppercase tracking-widest transition-colors duration-200 hover:bg-light-primary-container";

export default function ProductCard({ product: p, priority = false }: Props) {
  const addToCart = useAddToCart();
  const href = `/product/${p.id}`;

  return (
    <article className="group bg-light-surface-container-lowest border border-light-outline-variant rounded-sm overflow-hidden flex flex-col justify-between transition-colors duration-200 hover:border-light-primary">
      <Link href={href} className="relative block bg-white aspect-[4/5] overflow-hidden">
        <ProductImage
          product={p}
          priority={priority}
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="transition-transform duration-[450ms] ease-card-hover group-hover:scale-105"
        />
      </Link>
      <div className="p-gutter-lg flex flex-col gap-gutter-sm">
        <header className="flex flex-col gap-gutter-xs">
          <span className="font-mono text-mono-md uppercase text-light-on-surface-variant">{p.brand}</span>
          <Link href={href} className="hover:underline">
            <h3 className="font-headline text-title-lg text-light-on-surface">{p.name}</h3>
          </Link>
          <p className="font-body text-body-md text-light-on-surface-variant">{p.summary}</p>
        </header>
        <footer className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between gap-gutter-md">
          <span className="font-body text-title-md text-light-on-surface tabular-nums">{priceLabel(p.price)}</span>
          {typeof p.price === "number" ? (
            <button type="button" onClick={() => addToCart(p)} className={BUTTON}>
              <Icon name="add_shopping_cart" className="text-[16px]" />
              Add to Cart
            </button>
          ) : (
            <a
              href={whatsappUrl(`Hello ${SITE.name}, could you tell me the price of the ${fullName(p)}?`)}
              target="_blank"
              rel="noopener noreferrer"
              className={BUTTON}
            >
              <Icon name="chat" className="text-[16px]" />
              Enquire
            </a>
          )}
        </footer>
      </div>
    </article>
  );
}
