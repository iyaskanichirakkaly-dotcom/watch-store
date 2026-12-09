"use client";

import SafeImage from "@/components/SafeImage";
import { useState } from "react";

export default function ProductGallery({ images }: { images: { src: string; alt: string }[] }) {
  const [active, setActive] = useState(0);
  const current = images[active];

  return (
    <div className="flex flex-col gap-gutter-md">
      <div className="relative bg-light-surface-container-low border border-light-outline-variant rounded-sm aspect-[4/5] overflow-hidden">
        <SafeImage
          key={current.src}
          src={current.src}
          alt={current.alt}
          fill
          priority
          sizes="(min-width: 1024px) 58vw, 100vw"
          className="object-cover transition-transform duration-[450ms] ease-card-hover hover:scale-105"
        />
      </div>

      {images.length > 1 && (
        <div className="grid grid-cols-3 gap-gutter-md">
          {images.map((img, i) => (
            <button
              key={img.src}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Show image: ${img.alt}`}
              aria-pressed={i === active}
              className={`relative bg-light-surface-container-low rounded-sm aspect-square overflow-hidden transition-colors duration-200 ${
                i === active ? "border-2 border-light-primary" : "border border-light-outline-variant hover:border-light-primary"
              }`}
            >
              <SafeImage src={img.src} alt="" fill sizes="(min-width: 1024px) 18vw, 33vw" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
