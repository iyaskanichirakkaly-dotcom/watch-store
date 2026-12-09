import Link from "next/link";
import { SITE } from "@/lib/site";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop Collection" },
  { href: "/cart", label: "Cart" },
  { href: "/contact", label: "Contact Us" },
];

export default function Footer() {
  return (
    <footer className="bg-light-primary-container text-light-on-primary-container border-t border-light-outline-variant">
      <div className="max-w-[1360px] mx-auto px-gutter-lg py-section grid grid-cols-1 md:grid-cols-12 gap-gutter-xl">
        <div className="md:col-span-5 flex flex-col gap-gutter-md">
          <span className="font-headline text-headline-md tracking-widest uppercase text-light-on-primary">{SITE.name}</span>
          <p className="font-body text-body-md text-light-inverse-primary max-w-prose">
            Watches from leading brands, alongside our own Watch Store collection. Order or ask about any watch directly
            on WhatsApp.
          </p>
        </div>

        <div className="md:col-span-3 flex flex-col gap-gutter-sm">
          <h3 className="font-body text-label-lg uppercase tracking-widest text-light-on-primary mb-gutter-xs">Navigation</h3>
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="font-body text-body-md text-light-inverse-primary hover:text-light-on-primary">
              {l.label}
            </Link>
          ))}
        </div>

        <div className="md:col-span-4 flex flex-col gap-gutter-sm">
          <h3 className="font-body text-label-lg uppercase tracking-widest text-light-on-primary mb-gutter-xs">
            Contact
          </h3>
          <p className="font-body text-body-md text-light-inverse-primary">Phone: {SITE.phoneDisplay}</p>
          <p className="font-body text-body-md text-light-inverse-primary">WhatsApp Orders: {SITE.whatsappDisplay}</p>
          <p className="font-body text-body-md text-light-inverse-primary">Instagram: {SITE.instagramHandle}</p>
          <p className="font-body text-body-md text-light-inverse-primary break-all">Email: {SITE.email}</p>
        </div>
      </div>
      <div className="border-t border-light-outline-variant/30 py-gutter-md px-gutter-lg max-w-[1360px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-gutter-sm">
        <span className="font-body text-label-md text-light-inverse-primary">
          © {new Date().getFullYear()} {SITE.name}. All rights reserved.
        </span>
        <span className="font-body text-label-md text-light-inverse-primary">Brand names and logos belong to their owners.</span>
      </div>
    </footer>
  );
}
