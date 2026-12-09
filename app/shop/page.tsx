import type { Metadata } from "next";
import { Suspense } from "react";
import PageHeader from "@/components/PageHeader";
import ShopCatalog from "./ShopCatalog";

export const metadata: Metadata = { title: "All Watches" };

export default function ShopPage() {
  return (
    <div className="max-w-[1360px] w-full mx-auto px-gutter-lg py-section">
      <PageHeader
        eyebrow="Full Catalog"
        title="All Watches"
        description="Watches from Citizen, Pagani Design, Britime London, Matrix, Rolex and our own Watch Store collection. Filter by style or brand, or search by name."
      />
      {/* useSearchParams (for ?category= and ?brand=) needs a Suspense boundary */}
      <Suspense fallback={null}>
        <ShopCatalog />
      </Suspense>
    </div>
  );
}
