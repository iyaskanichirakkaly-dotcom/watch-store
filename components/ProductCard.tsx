"use client";

import SafeImage from "@/components/SafeImage";
import Link from "next/link";
import { useCart } from "@/lib/cart";
import { defaultVariant, type Product } from "@/lib/products";
import { formatPrice } from "@/lib/site";

type Props = {
  product: Product;
  /** "full": spec line + Add to Bag. "compact": smaller card with a Details link. */
  variant?: "full" | "compact";
  priority?: boolean;
};

export default function ProductCard({ product: p, variant = "full", priority = false }: Props) {
  const { add } = useCart();
  const href = `/product/${p.id}`;
  const compact = variant === "compact";

  return (
    <article className="group bg-light-surface-container-lowest border border-light-outline-variant rounded-sm overflow-hidden flex flex-col justify-between transition-colors duration-200 hover:border-light-primary">
      <Link href={href} className="relative block bg-light-surface-container-low aspect-[3/4] overflow-hidden">
        <SafeImage
          src={p.image}
          alt={p.name}
          fill
          priority={priority}
          sizes={compact ? "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" : "(min-width: 768px) 33vw, 100vw"}
          className="object-cover transition-transform duration-[450ms] ease-card-hover group-hover:scale-105"
        />
      </Link>
      <div className={`${compact ? "p-gutter-md" : "p-gutter-lg"} flex flex-col gap-gutter-sm`}>
        <header className="flex flex-col gap-gutter-xs">
          <span className="font-mono text-mono-md text-light-on-surface-variant">{p.ref}</span>
          <Link href={href} className="hover:underline">
            <h3 className={`font-headline text-light-on-surface ${compact ? "text-title-lg" : "text-headline-md"}`}>{p.name}</h3>
          </Link>
          {!compact && <p className="font-body text-body-md text-light-on-surface-variant">{p.spec}</p>}
        </header>
        <footer className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between gap-gutter-md">
          <span className="font-body text-title-md text-light-on-surface tabular-nums">{formatPrice(p.price)}</span>
          {compact ? (
            <Link
              href={href}
              className="font-body text-label-md uppercase tracking-widest text-light-on-surface underline underline-offset-4 hover:text-light-on-surface-variant"
            >
              Details
            </Link>
          ) : (
            <button
              type="button"
              onClick={() => add({ id: p.id, name: p.name, price: p.price, variant: defaultVariant(p), image: p.image })}
              className="px-gutter-md py-gutter-sm bg-light-primary text-light-on-primary rounded-sm font-body text-label-md uppercase tracking-widest transition-colors duration-200 hover:bg-light-primary-container"
            >
              Add to Bag
            </button>
          )}
        </footer>
      </div>
    </article>
  );
}
