import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PRODUCTS, getProduct } from "@/lib/products";
import { formatPrice } from "@/lib/site";
import ProductGallery from "./ProductGallery";
import ProductPurchase from "./ProductPurchase";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const product = getProduct(id);
  return product ? { title: product.name, description: product.description } : { title: "Timepiece not found" };
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) notFound();

  return (
    <div className="max-w-[1360px] w-full mx-auto px-gutter-lg py-section-sm lg:py-section">
      <nav
        aria-label="Breadcrumb"
        className="mb-gutter-xl flex items-center gap-gutter-sm font-body text-label-md uppercase tracking-widest text-light-on-surface-variant"
      >
        <Link href="/" className="hover:text-light-on-surface">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/shop" className="hover:text-light-on-surface">Shop</Link>
        <span aria-hidden="true">/</span>
        <span className="text-light-on-surface" aria-current="page">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        <div className="lg:col-span-7">
          <ProductGallery images={product.gallery} />
        </div>

        <div className="lg:col-span-5 flex flex-col gap-gutter-lg bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-xl">
          <div className="flex flex-col gap-gutter-xs border-b border-light-outline-variant pb-gutter-lg">
            <span className="font-mono text-mono-md text-light-on-surface-variant">{product.ref} · IN STOCK</span>
            <h1 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface">{product.name}</h1>
            <p className="font-body text-title-lg text-light-on-surface tabular-nums pt-gutter-xs">{formatPrice(product.price)}</p>
          </div>

          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">{product.description}</p>

          <ProductPurchase product={product} />

          <div className="border-t border-light-outline-variant pt-gutter-lg mt-gutter-xs flex flex-col gap-gutter-sm">
            <h2 className="font-body text-label-lg uppercase tracking-widest text-light-on-surface mb-gutter-xs">Specifications</h2>
            {product.specs.map((s, i) => (
              <div
                key={s.label}
                className={`flex justify-between gap-gutter-md py-gutter-xs ${
                  i < product.specs.length - 1 ? "border-b border-light-outline-variant/50" : ""
                }`}
              >
                <span className="font-body text-body-md text-light-on-surface-variant">{s.label}</span>
                <span className="font-mono text-mono-md text-light-on-surface text-right">{s.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
