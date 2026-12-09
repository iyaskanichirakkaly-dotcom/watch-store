import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/Icon";
import ProductCard from "@/components/ProductCard";
import SafeImage from "@/components/SafeImage";
import SectionHeader from "@/components/SectionHeader";
import { CATEGORY_CARDS, FEATURED_IDS, PRODUCTS, pickProducts } from "@/lib/products";

export default function HomePage() {
  const featured = pickProducts(FEATURED_IDS);
  const own = PRODUCTS.filter((p) => p.own);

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
              Leading brands · Our own collection
            </span>
            <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-primary text-balance">
              Watches chosen with care.
            </h1>
            <p className="font-body text-body-lg text-light-inverse-primary max-w-prose text-pretty">
              Automatic, chronograph, dress and sports watches from Citizen, Pagani Design, Britime London, Matrix and more,
              alongside our own Watch Store collection. Order or ask about any watch on WhatsApp.
            </p>
            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
              <Link
                href="/shop"
                className="inline-flex items-center justify-center px-gutter-xl py-gutter-md bg-light-on-primary text-light-primary rounded-sm font-body text-label-lg uppercase tracking-widest transition-colors duration-200 hover:bg-light-surface-container-high"
              >
                Shop All Watches
              </Link>
              <Link
                href="/shop?brand=Watch%20Store"
                className="inline-flex items-center justify-center px-gutter-xl py-gutter-md border border-light-on-primary text-light-on-primary rounded-sm font-body text-label-lg uppercase tracking-widest transition-colors duration-200 hover:bg-light-on-primary hover:text-light-primary"
              >
                Our Collection
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-section lg:py-section-lg max-w-[1360px] mx-auto px-gutter-lg">
        <SectionHeader eyebrow="Find Your Style" title="Shop by Category" linkHref="/shop" linkLabel="View All Watches" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          {CATEGORY_CARDS.map((c) => (
            <Link
              key={c.category}
              href={`/shop?category=${c.category}`}
              className="group flex flex-col bg-light-surface-container-lowest border border-light-outline-variant rounded-sm overflow-hidden transition-colors duration-200 hover:border-light-primary"
            >
              <div className="relative bg-white aspect-[4/3] overflow-hidden">
                <SafeImage
                  src={c.image}
                  alt={c.alt}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-contain p-gutter-md transition-transform duration-[450ms] ease-card-hover group-hover:scale-105"
                />
              </div>
              <div className="p-gutter-lg flex items-center justify-between gap-gutter-md">
                <div>
                  <h3 className="font-headline text-headline-md text-light-on-surface">{c.category}</h3>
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
          <SectionHeader eyebrow="From the Brands We Carry" title="Featured Watches" linkHref="/shop" linkLabel="Browse Full Catalog" arrow={false} />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Own collection */}
      <section className="py-section lg:py-section-lg max-w-[1360px] mx-auto px-gutter-lg">
        <SectionHeader eyebrow="Only at Watch Store" title="Our Own Collection" linkHref="/shop?brand=Watch%20Store" linkLabel="See Our Collection" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          {own.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </>
  );
}
