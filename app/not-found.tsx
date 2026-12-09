import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-[1360px] w-full mx-auto px-gutter-lg py-section-lg flex flex-col items-center text-center gap-gutter-md">
      <span className="font-mono text-mono-md text-light-on-surface-variant">404</span>
      <h1 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface">Page not found</h1>
      <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose">
        The page you are looking for has moved or no longer exists.
      </p>
      <Link
        href="/shop"
        className="mt-gutter-sm px-gutter-xl py-gutter-md bg-light-primary text-light-on-primary rounded-sm font-body text-label-lg uppercase tracking-widest"
      >
        Explore the Collection
      </Link>
    </div>
  );
}
