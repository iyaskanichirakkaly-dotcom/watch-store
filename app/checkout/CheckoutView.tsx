"use client";

import SafeImage from "@/components/SafeImage";
import Link from "next/link";
import Icon from "@/components/Icon";
import { useCart } from "@/lib/cart";
import { SITE, formatPrice } from "@/lib/site";

const inputClass =
  "w-full px-gutter-md py-gutter-sm bg-light-surface-container-lowest border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-0";
const labelText = "font-body text-label-md uppercase tracking-widest text-light-on-surface";

function Field({
  name,
  label,
  type = "text",
  placeholder,
  wide,
  required = true,
  autoComplete,
}: {
  name: string;
  label: string;
  type?: string;
  placeholder: string;
  wide?: boolean;
  required?: boolean;
  autoComplete?: string;
}) {
  return (
    <label className={`${wide ? "sm:col-span-2" : ""} flex flex-col gap-gutter-xs`}>
      <span className={labelText}>{label}</span>
      <input name={name} type={type} required={required} placeholder={placeholder} autoComplete={autoComplete} className={inputClass} />
    </label>
  );
}

export default function CheckoutView() {
  const { items, ready, subtotal } = useCart();
  const empty = ready && items.length === 0;

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (items.length === 0) return;
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();

    const lines = [
      `Hello ${SITE.fullName}, I would like to place an order:`,
      "",
      ...items.map((i) => `• ${i.name} (${i.variant}) x${i.qty} — ${formatPrice(i.price * i.qty)}`),
      "",
      `Total: ${formatPrice(subtotal)}`,
      `Name: ${get("name")}`,
      `Phone: ${get("phone")}`,
      `Email: ${get("email")}`,
      `Address: ${[get("address"), get("city"), get("zip")].filter(Boolean).join(", ")}`,
      get("note") ? `Note: ${get("note")}` : "",
    ].filter(Boolean);

    const url = `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener");
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
      <section className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-xl flex flex-col gap-gutter-lg">
        <div>
          <h2 className="font-headline text-headline-md text-light-on-surface mb-gutter-xs">Client &amp; Delivery Details</h2>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Your order summary is sent directly to our WhatsApp concierge for instant confirmation and insured dispatch.
          </p>
        </div>

        <form id="checkout-form" onSubmit={onSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
          <Field name="name" label="Full Name" placeholder="e.g. Aarav Menon" wide autoComplete="name" />
          <Field name="phone" label="Phone / WhatsApp" type="tel" placeholder="+91 98765 43210" autoComplete="tel" />
          <Field name="email" label="Email Address" type="email" placeholder="you@domain.com" autoComplete="email" />
          <Field name="address" label="Delivery Address" placeholder="Street, Apartment / Suite" wide autoComplete="street-address" />
          <Field name="city" label="City" placeholder="City" autoComplete="address-level2" />
          <Field name="zip" label="Postal Code" placeholder="Postal Code" autoComplete="postal-code" />
          <label className="sm:col-span-2 flex flex-col gap-gutter-xs">
            <span className={labelText}>Concierge Note (Optional)</span>
            <textarea
              name="note"
              rows={3}
              placeholder="Wrist sizing request, gift engraving, or preferred delivery window..."
              className={inputClass}
            />
          </label>
        </form>
      </section>

      <aside className="lg:col-span-5 bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-xl flex flex-col gap-gutter-lg">
        <h2 className="font-headline text-headline-md text-light-on-surface border-b border-light-outline-variant pb-gutter-md">
          Bag Summary
        </h2>

        <div className="flex flex-col gap-gutter-md">
          {empty && (
            <p className="font-body text-body-md text-light-on-surface-variant">
              Your bag is empty.{" "}
              <Link href="/shop" className="underline underline-offset-4 text-light-on-surface">
                Explore timepieces
              </Link>
            </p>
          )}
          {items.map((item) => (
            <div key={item.id + item.variant} className="flex items-center justify-between gap-gutter-md">
              <div className="flex items-center gap-gutter-md">
                <div className="relative w-14 h-16 bg-light-surface-container-low border border-light-outline-variant rounded-sm overflow-hidden shrink-0">
                  <SafeImage src={item.image} alt={item.name} fill sizes="56px" className="object-cover" />
                </div>
                <div>
                  <p className="font-headline text-title-md text-light-on-surface">{item.name}</p>
                  <p className="font-body text-label-md text-light-on-surface-variant">
                    {item.variant} &times; {item.qty}
                  </p>
                </div>
              </div>
              <span className="font-body text-title-md text-light-on-surface tabular-nums">{formatPrice(item.price * item.qty)}</span>
            </div>
          ))}
        </div>

        <div className="border-t border-light-outline-variant pt-gutter-md flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between">
            <span className="font-body text-body-md text-light-on-surface-variant">Insured Delivery</span>
            <span className="font-mono text-mono-md text-light-on-surface">COMPLIMENTARY</span>
          </div>
          <div className="flex items-center justify-between pt-gutter-xs">
            <span className="font-body text-title-lg text-light-on-surface">Total</span>
            <span className="font-headline text-headline-md text-light-on-surface tabular-nums">{formatPrice(subtotal)}</span>
          </div>
        </div>

        <button
          type="submit"
          form="checkout-form"
          disabled={!ready || items.length === 0}
          className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md bg-light-primary text-light-on-primary rounded-sm font-body text-label-lg uppercase tracking-widest transition-colors duration-200 hover:bg-light-primary-container disabled:bg-light-surface-container disabled:text-light-on-surface-variant disabled:cursor-not-allowed"
        >
          <Icon name="chat" className="text-[18px]" />
          Order via WhatsApp
        </button>

        <div className="bg-light-surface-container-low border border-light-outline-variant rounded-sm p-gutter-md flex items-start gap-gutter-sm">
          <Icon name="verified_user" className="text-[18px] text-light-on-surface shrink-0 mt-0.5" />
          <p className="font-body text-body-md text-light-on-surface-variant">
            Direct WhatsApp line: <span className="font-mono text-mono-md text-light-on-surface">{SITE.whatsappDisplay}</span>.
            Clicking above opens WhatsApp with your itemized timepiece order pre-filled.
          </p>
        </div>
      </aside>
    </div>
  );
}
