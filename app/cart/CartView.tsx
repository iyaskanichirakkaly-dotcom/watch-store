"use client";

import SafeImage from "@/components/SafeImage";
import Link from "next/link";
import Icon from "@/components/Icon";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/site";

export default function CartView() {
  const { items, ready, subtotal, updateQty, remove } = useCart();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
      <div className="lg:col-span-8 flex flex-col gap-gutter-md">
        {!ready ? null : items.length === 0 ? (
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-xl text-center flex flex-col items-center gap-gutter-md">
            <p className="font-headline text-headline-md text-light-on-surface">Your shopping bag is empty</p>
            <Link
              href="/shop"
              className="px-gutter-xl py-gutter-md bg-light-primary text-light-on-primary rounded-sm font-body text-label-lg uppercase tracking-widest"
            >
              Explore Timepieces
            </Link>
          </div>
        ) : (
          items.map((item) => (
            <article
              key={item.id + item.variant}
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-lg"
            >
              <div className="flex items-center gap-gutter-lg">
                <Link
                  href={`/product/${item.id}`}
                  className="relative w-24 h-28 bg-light-surface-container-low border border-light-outline-variant rounded-sm overflow-hidden shrink-0"
                >
                  <SafeImage src={item.image} alt={item.name} fill sizes="96px" className="object-cover" />
                </Link>
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-headline text-title-lg md:text-headline-md text-light-on-surface">{item.name}</h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">{item.variant}</p>
                  <span className="font-body text-title-md text-light-on-surface tabular-nums">{formatPrice(item.price)}</span>
                </div>
              </div>

              <div className="flex items-center gap-gutter-lg self-end sm:self-center">
                <div className="inline-flex items-center border border-light-outline-variant rounded-sm">
                  <button
                    type="button"
                    onClick={() => updateQty(item.id, item.variant, -1)}
                    aria-label={`Decrease quantity of ${item.name}`}
                    className="w-9 h-9 flex items-center justify-center text-light-on-surface hover:bg-light-surface-container transition-colors duration-200"
                  >
                    <Icon name="remove" className="text-[18px]" />
                  </button>
                  <span className="w-10 text-center font-mono text-mono-md text-light-on-surface tabular-nums">{item.qty}</span>
                  <button
                    type="button"
                    onClick={() => updateQty(item.id, item.variant, 1)}
                    aria-label={`Increase quantity of ${item.name}`}
                    className="w-9 h-9 flex items-center justify-center text-light-on-surface hover:bg-light-surface-container transition-colors duration-200"
                  >
                    <Icon name="add" className="text-[18px]" />
                  </button>
                </div>

                <span className="font-body text-title-md text-light-on-surface tabular-nums min-w-[80px] text-right">
                  {formatPrice(item.price * item.qty)}
                </span>

                <button
                  type="button"
                  onClick={() => remove(item.id, item.variant)}
                  aria-label={`Remove ${item.name}`}
                  className="w-9 h-9 rounded-full flex items-center justify-center text-light-on-surface-variant hover:text-light-error hover:bg-light-surface-container transition-colors duration-200"
                >
                  <Icon name="delete" className="text-[18px]" />
                </button>
              </div>
            </article>
          ))
        )}
      </div>

      <aside className="lg:col-span-4 bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-xl flex flex-col gap-gutter-lg">
        <h2 className="font-headline text-headline-md text-light-on-surface border-b border-light-outline-variant pb-gutter-md">
          Order Summary
        </h2>

        <div className="flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between">
            <span className="font-body text-body-md text-light-on-surface-variant">Subtotal</span>
            <span className="font-body text-title-md text-light-on-surface tabular-nums">{formatPrice(subtotal)}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="font-body text-body-md text-light-on-surface-variant">Insured Courier</span>
            <span className="font-mono text-mono-md text-light-on-surface">COMPLIMENTARY</span>
          </div>
          <div className="border-t border-light-outline-variant pt-gutter-md mt-gutter-xs flex items-center justify-between">
            <span className="font-body text-title-lg text-light-on-surface">Total</span>
            <span className="font-headline text-headline-md text-light-on-surface tabular-nums">{formatPrice(subtotal)}</span>
          </div>
        </div>

        {items.length > 0 ? (
          <Link
            href="/checkout"
            className="w-full inline-flex items-center justify-center px-gutter-xl py-gutter-md bg-light-primary text-light-on-primary rounded-sm font-body text-label-lg uppercase tracking-widest transition-colors duration-200 hover:bg-light-primary-container"
          >
            Proceed to Checkout
          </Link>
        ) : (
          <span className="w-full inline-flex items-center justify-center px-gutter-xl py-gutter-md bg-light-surface-container text-light-on-surface-variant rounded-sm font-body text-label-lg uppercase tracking-widest cursor-not-allowed">
            Proceed to Checkout
          </span>
        )}

        <Link
          href="/shop"
          className="text-center font-body text-label-md uppercase tracking-widest text-light-on-surface-variant hover:text-light-on-surface underline underline-offset-4"
        >
          Continue Exploring
        </Link>
      </aside>
    </div>
  );
}
