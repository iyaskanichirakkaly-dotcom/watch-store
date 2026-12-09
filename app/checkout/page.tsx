import type { Metadata } from "next";
import Link from "next/link";
import Icon from "@/components/Icon";
import PageHeader from "@/components/PageHeader";
import CheckoutView from "./CheckoutView";

export const metadata: Metadata = { title: "WhatsApp Checkout" };

export default function CheckoutPage() {
  return (
    <div className="max-w-[1360px] w-full mx-auto px-gutter-lg py-section">
      <PageHeader eyebrow="Direct Concierge Acquisition" title="Checkout">
        <Link
          href="/cart"
          className="inline-flex items-center gap-gutter-xs font-body text-label-md uppercase tracking-widest text-light-on-surface-variant hover:text-light-on-surface"
        >
          <Icon name="arrow_back" className="text-[18px]" />
          <span>Return to Bag</span>
        </Link>
      </PageHeader>
      <CheckoutView />
    </div>
  );
}
