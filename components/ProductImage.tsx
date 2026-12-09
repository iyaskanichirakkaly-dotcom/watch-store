import SafeImage from "@/components/SafeImage";
import Icon from "@/components/Icon";
import { fullName, imageSrc, type Product } from "@/lib/products";

type Props = { product: Pick<Product, "brand" | "name" | "image">; sizes: string; priority?: boolean; className?: string };

/** Product photo shown whole on white (the photos are shot on white), or a placeholder when there is none. */
export default function ProductImage({ product, sizes, priority, className = "" }: Props) {
  const src = imageSrc(product.image);
  if (!src) {
    return (
      <div
        role="img"
        aria-label={`${fullName(product)} (photo coming soon)`}
        className="absolute inset-0 flex items-center justify-center bg-light-surface-container text-light-outline"
      >
        <Icon name="watch" className="text-[40px]" />
      </div>
    );
  }
  return (
    <SafeImage
      src={src}
      alt={fullName(product)}
      fill
      priority={priority}
      sizes={sizes}
      className={`object-contain p-gutter-md ${className}`}
    />
  );
}
