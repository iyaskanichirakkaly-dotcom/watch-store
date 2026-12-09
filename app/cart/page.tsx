import type { Metadata } from "next";
import Link from "next/link";
import Icon from "@/components/Icon";
import PageHeader from "@/components/PageHeader";
import CartView from "./CartView";

export const metadata: Metadata = { title: "Your Cart" };

export default function CartPage() {
  return (
    <div className="max-w-[1360px] w-full mx-auto px-gutter-lg py-section">
      <PageHeader eyebrow="Your Order" title="Cart">
        <Link
          href="/shop"
          className="inline-flex items-center gap-gutter-xs font-body text-label-md uppercase tracking-widest text-light-on-surface-variant hover:text-light-on-surface"
        >
          <Icon name="arrow_back" className="text-[18px]" />
          <span>Continue Shopping</span>
        </Link>
      </PageHeader>
      <CartView />
    </div>
  );
}
