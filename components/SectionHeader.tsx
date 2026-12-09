import Link from "next/link";
import Icon from "@/components/Icon";

type Props = {
  eyebrow: string;
  title: string;
  linkHref?: string;
  linkLabel?: string;
  arrow?: boolean;
};

export default function SectionHeader({ eyebrow, title, linkHref, linkLabel, arrow = true }: Props) {
  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
      <div>
        <span className="font-body text-label-md uppercase tracking-widest text-light-on-surface-variant block mb-gutter-xs">
          {eyebrow}
        </span>
        <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface">{title}</h2>
      </div>
      {linkHref && linkLabel && (
        <Link
          href={linkHref}
          className="inline-flex items-center gap-gutter-xs font-body text-label-lg uppercase tracking-widest text-light-on-surface hover:text-light-on-surface-variant transition-colors duration-200"
        >
          <span>{linkLabel}</span>
          {arrow && <Icon name="arrow_forward" className="text-[18px]" />}
        </Link>
      )}
    </div>
  );
}
