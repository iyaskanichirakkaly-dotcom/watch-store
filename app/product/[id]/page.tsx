import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductImage from "@/components/ProductImage";
import { PRODUCTS, fullName, getProduct } from "@/lib/products";
import { priceLabel } from "@/lib/site";
import ProductPurchase from "./ProductPurchase";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const product = getProduct(id);
  return product ? { title: fullName(product), description: product.description } : { title: "Watch not found" };
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params;
  const p = getProduct(id);
  if (!p) notFound();

  return (
    <div className="max-w-[1360px] w-full mx-auto px-gutter-lg py-section-sm lg:py-section">
      <nav
        aria-label="Breadcrumb"
        className="mb-gutter-xl flex flex-wrap items-center gap-gutter-sm font-body text-label-md uppercase tracking-widest text-light-on-surface-variant"
      >
        <Link href="/" className="hover:text-light-on-surface">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/shop" className="hover:text-light-on-surface">Shop</Link>
        <span aria-hidden="true">/</span>
        <span className="text-light-on-surface" aria-current="page">{fullName(p)}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        <div className="lg:col-span-7">
          <div className="relative bg-white border border-light-outline-variant rounded-sm aspect-square overflow-hidden">
            <ProductImage product={p} priority sizes="(min-width: 1024px) 58vw, 100vw" />
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col gap-gutter-lg bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-xl">
          <div className="flex flex-col gap-gutter-xs border-b border-light-outline-variant pb-gutter-lg">
            <Link
              href={`/shop?brand=${encodeURIComponent(p.brand)}`}
              className="font-mono text-mono-md uppercase text-light-on-surface-variant hover:underline"
            >
              {p.brand}
              {p.own ? " · Our Collection" : ""}
            </Link>
            <h1 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface">{p.name}</h1>
            <p className="font-body text-title-lg text-light-on-surface tabular-nums pt-gutter-xs">{priceLabel(p.price)}</p>
          </div>

          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">{p.description}</p>

          <ProductPurchase product={p} />

          <div className="border-t border-light-outline-variant pt-gutter-lg mt-gutter-xs flex flex-col gap-gutter-sm">
            <h2 className="font-body text-label-lg uppercase tracking-widest text-light-on-surface mb-gutter-xs">Details</h2>
            {p.specs.map(([label, value], i) => (
              <div
                key={label}
                className={`flex justify-between gap-gutter-md py-gutter-xs ${
                  i < p.specs.length - 1 ? "border-b border-light-outline-variant/50" : ""
                }`}
              >
                <span className="font-body text-body-md text-light-on-surface-variant">{label}</span>
                <span className="font-mono text-mono-md text-light-on-surface text-right">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
