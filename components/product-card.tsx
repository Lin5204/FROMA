import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/lib/data/types";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/products/${product.slug}`} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden bg-[#f6f6f6]">
        <Image
          src={product.images[0]}
          alt={product.title}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition duration-700 group-hover:scale-105 group-hover:opacity-0"
        />
        <Image
          src={product.images[1] ?? product.images[0]}
          alt=""
          aria-hidden="true"
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover opacity-0 transition duration-700 group-hover:scale-105 group-hover:opacity-100"
        />
        <span className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white px-5 py-3 text-xs font-medium uppercase tracking-[0.16em] opacity-0 transition group-hover:opacity-100">
          Quick View
        </span>
      </div>
      <div className="mt-4 flex items-start justify-between gap-4 text-sm">
        <div>
          <h3 className="font-medium">{product.title}</h3>
          <p className="mt-1 text-[#666666]">{product.category}</p>
        </div>
        <p className="font-medium">${product.price}</p>
      </div>
    </Link>
  );
}
