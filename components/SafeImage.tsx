"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import Icon from "@/components/Icon";

/**
 * next/image with a fallback: if the photo is missing or fails to load,
 * show a quiet placeholder instead of a broken image.
 * Use with `fill` inside a positioned container.
 */
export default function SafeImage({ src, alt, className = "", ...rest }: ImageProps) {
  const [failed, setFailed] = useState(false);
  const isLocal = typeof src === "string" && src.startsWith("/");

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="absolute inset-0 flex items-center justify-center bg-light-surface-container text-light-outline"
      >
        <Icon name="watch" className="text-[40px]" />
      </div>
    );
  }

  return (
    <Image
      {...rest}
      src={src}
      alt={alt}
      className={className}
      unoptimized={rest.unoptimized ?? !isLocal}
      onError={() => setFailed(true)}
    />
  );
}
