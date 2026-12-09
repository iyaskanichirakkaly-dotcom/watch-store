type Props = {
  eyebrow: string;
  title: string;
  description?: string;
  children?: React.ReactNode;
};

export default function PageHeader({ eyebrow, title, description, children }: Props) {
  return (
    <div className="mb-gutter-xl border-b border-light-outline-variant pb-gutter-xl flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md">
      <div className="flex flex-col gap-gutter-sm">
        <span className="font-body text-label-md uppercase tracking-widest text-light-on-surface-variant">{eyebrow}</span>
        <h1 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface">{title}</h1>
        {description && <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose">{description}</p>}
      </div>
      {children}
    </div>
  );
}
