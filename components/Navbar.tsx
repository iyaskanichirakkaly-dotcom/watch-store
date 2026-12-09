"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Icon from "@/components/Icon";
import { useCart } from "@/lib/cart";
import { SITE } from "@/lib/site";

const NAV = [
  { href: "/", label: "Home", match: (p: string) => p === "/" },
  { href: "/shop", label: "Shop", match: (p: string) => p.startsWith("/shop") || p.startsWith("/product") },
  { href: "/contact", label: "Contact", match: (p: string) => p.startsWith("/contact") },
];

const MOBILE_NAV = [...NAV.slice(0, 2), { href: "/cart", label: "Cart", match: (p: string) => p.startsWith("/cart") }, NAV[2]];

export default function Navbar() {
  const pathname = usePathname();
  const { count, ready } = useCart();
  const [open, setOpen] = useState(false);
  const isHome = pathname === "/";
  // On the home page the header floats over the hero banner and is transparent until you scroll past it.
  const [overHero, setOverHero] = useState(isHome);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const hero = isHome ? document.querySelector<HTMLElement>("[data-hero]") : null;
    if (!hero) {
      setOverHero(false);
      return;
    }
    const update = () => setOverHero(window.scrollY < hero.offsetHeight - 80);
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [isHome]);

  const transparent = overHero && !open;

  const onCart = pathname.startsWith("/cart");

  return (
    <header
      className={`site-header ${isHome ? "fixed inset-x-0" : "sticky"} top-0 z-40 bg-light-surface-container-lowest border-b border-light-outline-variant ${
        transparent ? "is-transparent" : ""
      }`}
    >
      <div className="header-bar max-w-[1360px] mx-auto px-gutter-lg h-20 flex items-center justify-between gap-gutter-lg">
        <Link href="/" className="font-headline text-title-lg sm:text-headline-md tracking-wider sm:tracking-widest uppercase whitespace-nowrap text-light-on-surface">
          {SITE.name}
        </Link>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-gutter-xl">
          {NAV.map((item) => {
            const active = item.match(pathname);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={
                  active
                    ? "font-body text-label-lg uppercase tracking-widest text-light-primary border-b border-light-primary pb-1"
                    : "font-body text-label-lg uppercase tracking-widest text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-200"
                }
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-gutter-sm">
          <Link
            href="/shop"
            aria-label="Search collection"
            className="header-icon inline-flex items-center justify-center w-10 h-10 rounded-full text-light-on-surface hover:bg-light-surface-container transition-colors duration-200"
          >
            <Icon name="search" className="text-[20px]" />
          </Link>
          <Link
            href="/cart"
            aria-label={`Shopping bag, ${count} items`}
            className={`header-icon relative inline-flex items-center justify-center w-10 h-10 rounded-full text-light-on-surface transition-colors duration-200 ${
              onCart ? "bg-light-surface-container" : "hover:bg-light-surface-container"
            }`}
          >
            <Icon name="shopping_bag" className="text-[20px]" />
            {ready && count > 0 && (
              <span className="header-badge absolute top-1 right-1 min-w-4 h-4 px-1 rounded-full bg-light-primary text-light-on-primary font-mono text-[11px] flex items-center justify-center tabular-nums">
                {count}
              </span>
            )}
          </Link>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle navigation menu"
            aria-expanded={open}
            className="header-icon md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-light-on-surface hover:bg-light-surface-container transition-colors duration-200"
          >
            <Icon name={open ? "close" : "menu"} className="text-[22px]" />
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-light-outline-variant bg-light-surface-container-lowest px-gutter-lg py-gutter-md">
          <nav className="flex flex-col gap-gutter-md">
            {MOBILE_NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`font-body text-label-lg uppercase tracking-widest ${
                  item.match(pathname) ? "text-light-primary" : "text-light-on-surface-variant"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
