import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Footer } from "@/components/footer";
import { Navigation } from "@/components/navigation";
import { ProductCard } from "@/components/product-card";
import { getProductBySlug, getProducts } from "@/lib/data/repository";

export const dynamic = "force-dynamic";

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const related = (await getProducts({ category: product.category }))
    .filter((item) => item.id !== product.id)
    .slice(0, 4);

  return (
    <>
      <Navigation />
      <main className="pt-[72px]">
        <section className="section-shell grid gap-12 py-14 lg:grid-cols-[1.15fr_0.85fr] lg:py-24">
          <div className="grid gap-4 sm:grid-cols-2">
            {product.images.concat(product.images[0]).slice(0, 3).map((image, index) => (
              <div
                key={`${image}-${index}`}
                className={`relative aspect-[4/5] overflow-hidden bg-[#f6f6f6] ${
                  index === 0 ? "sm:col-span-2 sm:aspect-[9/8]" : ""
                }`}
              >
                <Image
                  src={image}
                  alt={index === 0 ? product.title : ""}
                  fill
                  sizes={index === 0 ? "(min-width: 1024px) 58vw, 100vw" : "(min-width: 1024px) 29vw, 50vw"}
                  className="object-cover"
                />
              </div>
            ))}
          </div>

          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="text-sm uppercase tracking-[0.18em] text-[#666666]">
              {product.gender} / {product.category}
            </p>
            <h1 className="mt-5 text-4xl font-semibold sm:text-6xl">{product.title}</h1>
            <p className="mt-5 text-2xl">${product.price}</p>
            <p className="mt-8 text-lg leading-8 text-[#666666]">{product.description}</p>

            <div className="mt-9">
              <p className="mb-3 text-sm uppercase tracking-[0.16em]">Color</p>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((color) => (
                  <span key={color} className="border border-[#d8d8d8] px-4 py-2 text-sm">
                    {color}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8">
              <p className="mb-3 text-sm uppercase tracking-[0.16em]">Size</p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <span key={size} className="border border-[#d8d8d8] px-4 py-2 text-sm">
                    {size}
                  </span>
                ))}
              </div>
            </div>

            <button className="mt-10 h-12 w-full bg-black text-sm font-medium uppercase tracking-[0.16em] text-white">
              Wishlist
            </button>
            <Link href="/products" className="mt-5 inline-flex text-sm text-[#666666] underline underline-offset-8">
              Back to products
            </Link>
          </div>
        </section>

        <section className="section-shell pb-24">
          <h2 className="mb-10 text-3xl font-semibold">You May Also Like</h2>
          <div className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
