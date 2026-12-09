import Image from "next/image";
import SafeImage from "@/components/SafeImage";
import Link from "next/link";
import Icon from "@/components/Icon";
import ProductCard from "@/components/ProductCard";
import SectionHeader from "@/components/SectionHeader";
import { BEST_SELLER_IDS, FEATURED_IDS, IMAGES, pickProducts } from "@/lib/products";

const CATEGORY_CARDS = [
  { category: "Automatic", title: "Automatic", blurb: "Self-winding mechanical calibres", image: IMAGES.catAutomatic, alt: "Citizen Automatic watch" },
  { category: "Chronograph", title: "Chronographs", blurb: "Column-wheel precision timing", image: IMAGES.catChronograph, alt: "Chronograph wristwatch" },
  { category: "Minimalist", title: "Minimalist", blurb: "Ultra-thin monochrome profiles", image: IMAGES.catMinimalist, alt: "Minimalist dress watch" },
];

export default function HomePage() {
  const featured = pickProducts(FEATURED_IDS);
  const bestSellers = pickProducts(BEST_SELLER_IDS);

  return (
    <>
      {/* Hero */}
      <section data-hero className="relative bg-black text-light-on-primary overflow-hidden">
        <Image src="/images/hero_banner.png" alt="" fill priority sizes="100vw" className="object-cover object-[72%_center]" />
        {/* Darkens the left side so the text stays readable over the banner */}
        <div aria-hidden="true" className="absolute inset-0 bg-black/60 md:bg-transparent md:bg-gradient-to-r md:from-black/85 md:via-black/45 md:to-transparent" />
        <div className="relative max-w-[1360px] mx-auto px-gutter-lg pt-20 flex items-center min-h-[600px] lg:min-h-[680px]">
          <div className="max-w-xl py-section flex flex-col gap-gutter-lg animate-fade-up">
            <span className="font-mono text-mono-md uppercase tracking-widest text-light-inverse-primary">
              Calibre IY-9015 · 2026 Edition
            </span>
            <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-primary text-balance">
              Precision cast in obsidian and steel.
            </h1>
            <p className="font-body text-body-lg text-light-inverse-primary max-w-prose text-pretty">
              Independent monochrome horology engineered for quiet permanence. Hand-finished cases, sapphire crystals,
              and 72-hour mechanical reserves.
            </p>
            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
              <Link
                href="/shop"
                className="inline-flex items-center justify-center px-gutter-xl py-gutter-md bg-light-on-primary text-light-primary rounded-sm font-body text-label-lg uppercase tracking-widest transition-colors duration-200 hover:bg-light-surface-container-high"
              >
                Explore Collection
              </Link>
              <Link
                href="/product/nocturne"
                className="inline-flex items-center justify-center px-gutter-xl py-gutter-md border border-light-on-primary text-light-on-primary rounded-sm font-body text-label-lg uppercase tracking-widest transition-colors duration-200 hover:bg-light-on-primary hover:text-light-primary"
              >
                View Nocturne
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* Categories */}
      <section className="py-section lg:py-section-lg max-w-[1360px] mx-auto px-gutter-lg">
        <SectionHeader eyebrow="Horological Disciplines" title="Shop by Category" linkHref="/shop" linkLabel="View All Timepieces" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {CATEGORY_CARDS.map((c) => (
            <Link
              key={c.category}
              href={`/shop?category=${c.category}`}
              className="group flex flex-col bg-light-surface-container-lowest border border-light-outline-variant rounded-sm overflow-hidden transition-colors duration-200 hover:border-light-primary"
            >
              <div className="relative bg-light-surface-container-low aspect-[4/3] overflow-hidden">
                <SafeImage
                  src={c.image}
                  alt={c.alt}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover transition-transform duration-[450ms] ease-card-hover group-hover:scale-105"
                />
              </div>
              <div className="p-gutter-lg flex items-center justify-between gap-gutter-md">
                <div>
                  <h3 className="font-headline text-headline-md text-light-on-surface">{c.title}</h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">{c.blurb}</p>
                </div>
                <Icon name="arrow_forward" className="text-[20px] text-light-on-surface transition-transform duration-200 group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured */}
      <section className="py-section bg-light-surface-container-low border-y border-light-outline-variant">
        <div className="max-w-[1360px] mx-auto px-gutter-lg">
          <SectionHeader eyebrow="Atelier Selection" title="Featured Timepieces" linkHref="/shop" linkLabel="Browse Full Catalog" arrow={false} />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Best sellers */}
      <section className="py-section lg:py-section-lg max-w-[1360px] mx-auto px-gutter-lg">
        <SectionHeader eyebrow="Collector Favorites" title="Best Sellers" linkHref="/shop" linkLabel="Shop Best Sellers" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          {bestSellers.map((p) => (
            <ProductCard key={p.id} product={p} variant="compact" />
          ))}
        </div>
      </section>
    </>
  );
}
