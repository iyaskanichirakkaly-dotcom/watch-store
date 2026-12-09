import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import CartView from "./CartView";

export const metadata: Metadata = { title: "Shopping Bag" };

export default function CartPage() {
  return (
    <div className="max-w-[1360px] w-full mx-auto px-gutter-lg py-section">
      <PageHeader eyebrow="Your Selection" title="Shopping Bag" />
      <CartView />
    </div>
  );
}
