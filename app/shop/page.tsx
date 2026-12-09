import type { Metadata } from "next";
import { Suspense } from "react";
import PageHeader from "@/components/PageHeader";
import ShopCatalog from "./ShopCatalog";

export const metadata: Metadata = { title: "Shop Collection" };

export default function ShopPage() {
  return (
    <div className="max-w-[1360px] w-full mx-auto px-gutter-lg py-section">
      <PageHeader
        eyebrow="Horological Catalog"
        title="The Collection"
        description="Explore our permanent collection of mechanical automatics, column-wheel chronographs, and minimalist dress timepieces."
      />
      {/* useSearchParams (for ?category=) needs a Suspense boundary */}
      <Suspense fallback={null}>
        <ShopCatalog />
      </Suspense>
    </div>
  );
}
