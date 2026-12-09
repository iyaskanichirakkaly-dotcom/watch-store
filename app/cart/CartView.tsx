"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Icon from "@/components/Icon";
import ProductImage from "@/components/ProductImage";
import { useCart, type CartItem } from "@/lib/cart";
import { SITE, formatPrice, whatsappUrl } from "@/lib/site";
import { ADDED_KEY } from "@/lib/useAddToCart";

const INPUT =
  "w-full px-gutter-md py-gutter-sm bg-light-surface-container-lowest border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-0";
const LABEL = "font-body text-label-md uppercase tracking-widest text-light-on-surface";
const BUTTON =
  "inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-sm font-body text-label-lg uppercase tracking-widest transition-colors duration-200";

const FIELDS = [
  { name: "name", label: "Full Name", type: "text", autoComplete: "name", placeholder: "e.g. Aarav Menon", wide: true },
  { name: "phone", label: "Phone / WhatsApp", type: "tel", autoComplete: "tel", placeholder: "+91 98765 43210" },
  { name: "email", label: "Email Address", type: "email", autoComplete: "email", placeholder: "you@domain.com" },
  { name: "address", label: "Delivery Address", type: "text", autoComplete: "street-address", placeholder: "House / flat, street, area", wide: true },
  { name: "city", label: "City", type: "text", autoComplete: "address-level2", placeholder: "City" },
  { name: "zip", label: "PIN Code", type: "text", autoComplete: "postal-code", placeholder: "PIN code", inputMode: "numeric" as const },
];

function orderMessage(items: CartItem[], total: number, f: FormData) {
  const get = (k: string) => String(f.get(k) ?? "").trim();
  return [
    `Hello ${SITE.name}, I would like to place an order:`,
    "",
    ...items.map((i) => `• ${i.name} x${i.qty} — ${formatPrice(i.price * i.qty)}`),
    "",
    `Total: ${formatPrice(total)}`,
    "",
    `Name: ${get("name")}`,
    `Phone: ${get("phone")}`,
    `Email: ${get("email")}`,
    `Address: ${[get("address"), get("city"), get("zip")].filter(Boolean).join(", ")}`,
    ...(get("note") ? [`Note: ${get("note")}`] : []),
  ].join("\n");
}

export default function CartView() {
  const { items, ready, count, subtotal, updateQty, remove, clear, notify } = useCart();
  const [sentUrl, setSentUrl] = useState<string | null>(null);

  // Say which watch was just added (set by the Add to Cart button before it opened this page).
  useEffect(() => {
    try {
      const added = sessionStorage.getItem(ADDED_KEY);
      sessionStorage.removeItem(ADDED_KEY);
      if (added) notify(`${added} added to your cart`);
    } catch {}
  }, [notify]);

  function placeOrder(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!items.length) return;
    const url = whatsappUrl(orderMessage(items, subtotal, new FormData(e.currentTarget)));
    window.open(url, "_blank", "noopener");
    clear();
    setSentUrl(url);
    window.scrollTo(0, 0);
  }

  if (sentUrl) {
    return (
      <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-xl text-center flex flex-col items-center gap-gutter-md">
        <Icon name="check_circle" className="text-[40px] text-light-on-surface" />
        <h2 className="font-headline text-headline-md text-light-on-surface">Thank you, your order is ready to send</h2>
        <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
          WhatsApp has opened with your order. Press send there, and we will confirm availability, delivery and payment with you.
        </p>
        <div className="flex flex-wrap justify-center gap-gutter-md pt-gutter-sm">
          <a href={sentUrl} target="_blank" rel="noopener noreferrer" className={`${BUTTON} border border-light-primary text-light-on-surface hover:bg-light-surface-container-low`}>
            <Icon name="chat" className="text-[18px]" />
            WhatsApp didn’t open? Try again
          </a>
          <Link href="/shop" className={`${BUTTON} bg-light-primary text-light-on-primary hover:bg-light-primary-container`}>
            Keep Shopping
          </Link>
        </div>
      </div>
    );
  }

  if (!ready) return null;
  const empty = items.length === 0;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
      <div className="lg:col-span-8 flex flex-col gap-gutter-xl">
        {/* Items */}
        <section aria-label="Watches in your cart" className="flex flex-col gap-gutter-md">
          {empty ? (
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-xl text-center flex flex-col items-center gap-gutter-md">
              <Icon name="shopping_cart" className="text-[40px] text-light-on-surface-variant" />
              <p className="font-headline text-headline-md text-light-on-surface">Your cart is empty</p>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">Tap “Add to Cart” on any watch and it will appear here.</p>
              <Link href="/shop" className={`${BUTTON} bg-light-primary text-light-on-primary hover:bg-light-primary-container`}>
                <Icon name="add" className="text-[18px]" />
                Add watches
              </Link>
            </div>
          ) : (
            items.map((item) => (
              <article
                key={item.id + item.variant}
                className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-lg"
              >
                <div className="flex items-center gap-gutter-lg">
                  <Link href={`/product/${item.id}`} className="relative w-24 h-28 bg-white border border-light-outline-variant rounded-sm overflow-hidden shrink-0">
                    <ProductImage product={{ brand: "", name: item.name, image: item.image }} sizes="96px" className="p-gutter-xs!" />
                  </Link>
                  <div className="flex flex-col gap-gutter-xs">
                    <Link href={`/product/${item.id}`} className="hover:underline">
                      <h3 className="font-headline text-title-lg text-light-on-surface">{item.name}</h3>
                    </Link>
                    <p className="font-body text-body-md text-light-on-surface-variant">{item.variant}</p>
                    <span className="font-body text-title-md text-light-on-surface tabular-nums">{formatPrice(item.price)}</span>
                  </div>
                </div>
                <div className="flex items-center gap-gutter-lg self-end sm:self-center">
                  <div className="inline-flex items-center border border-light-outline-variant rounded-sm">
                    <button
                      type="button"
                      onClick={() => updateQty(item.id, item.variant, -1)}
                      aria-label={`One less ${item.name}`}
                      className="w-9 h-9 flex items-center justify-center text-light-on-surface hover:bg-light-surface-container transition-colors duration-200"
                    >
                      <Icon name="remove" className="text-[18px]" />
                    </button>
                    <span className="w-10 text-center font-mono text-mono-md text-light-on-surface tabular-nums" aria-label="Quantity">
                      {item.qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQty(item.id, item.variant, 1)}
                      aria-label={`One more ${item.name}`}
                      className="w-9 h-9 flex items-center justify-center text-light-on-surface hover:bg-light-surface-container transition-colors duration-200"
                    >
                      <Icon name="add" className="text-[18px]" />
                    </button>
                  </div>
                  <span className="font-body text-title-md text-light-on-surface tabular-nums min-w-[96px] text-right">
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
          {!empty && (
            <Link
              href="/shop"
              className="self-start inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-sm border border-dashed border-light-outline rounded-sm font-body text-label-lg uppercase tracking-widest text-light-on-surface hover:border-light-primary hover:bg-light-surface-container-low transition-colors duration-200"
            >
              <Icon name="add" className="text-[18px]" />
              Add more watches
            </Link>
          )}
        </section>

        {/* Customer details */}
        {!empty && (
          <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-xl flex flex-col gap-gutter-lg">
            <div>
              <h2 className="font-headline text-headline-md text-light-on-surface mb-gutter-xs">Your Details</h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                We send your order to our WhatsApp and confirm availability, delivery and payment with you there.
              </p>
            </div>
            <form id="order-form" onSubmit={placeOrder} className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              {FIELDS.map((f) => (
                <label key={f.name} className={`flex flex-col gap-gutter-xs ${f.wide ? "sm:col-span-2" : ""}`}>
                  <span className={LABEL}>{f.label}</span>
                  <input
                    name={f.name}
                    type={f.type}
                    required
                    autoComplete={f.autoComplete}
                    inputMode={f.inputMode}
                    placeholder={f.placeholder}
                    className={INPUT}
                  />
                </label>
              ))}
              <label className="sm:col-span-2 flex flex-col gap-gutter-xs">
                <span className={LABEL}>Note (Optional)</span>
                <textarea name="note" rows={3} placeholder="Gift wrapping, strap size, preferred delivery time..." className={INPUT} />
              </label>
            </form>
          </section>
        )}
      </div>

      {/* Summary */}
      <aside className="lg:col-span-4 lg:sticky lg:top-28 bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-xl flex flex-col gap-gutter-lg">
        <h2 className="font-headline text-headline-md text-light-on-surface border-b border-light-outline-variant pb-gutter-md">Order Summary</h2>
        <div className="flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between">
            <span className="font-body text-body-md text-light-on-surface-variant">
              Subtotal ({count} {count === 1 ? "watch" : "watches"})
            </span>
            <span className="font-body text-title-md text-light-on-surface tabular-nums">{formatPrice(subtotal)}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="font-body text-body-md text-light-on-surface-variant">Shipping</span>
            <span className="font-body text-body-md text-light-on-surface">Confirmed on WhatsApp</span>
          </div>
          <div className="border-t border-light-outline-variant pt-gutter-md mt-gutter-xs flex items-center justify-between">
            <span className="font-body text-title-lg text-light-on-surface">Total</span>
            <span className="font-headline text-headline-md text-light-on-surface tabular-nums">{formatPrice(subtotal)}</span>
          </div>
        </div>
        <button
          type="submit"
          form="order-form"
          disabled={empty}
          className={`${BUTTON} w-full bg-light-primary text-light-on-primary hover:bg-light-primary-container disabled:bg-light-surface-container disabled:text-light-on-surface-variant disabled:cursor-not-allowed`}
        >
          <Icon name="chat" className="text-[18px]" />
          Order on WhatsApp
        </button>
        <p className="font-body text-label-md text-light-on-surface-variant">
          Fill in your details, then tap the button. WhatsApp opens with your order filled in, ready to send to{" "}
          <span className="font-mono">{SITE.whatsappDisplay}</span>.
        </p>
      </aside>
    </div>
  );
}
