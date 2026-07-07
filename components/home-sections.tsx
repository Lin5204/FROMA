import Link from "next/link";
import Image from "next/image";
import type { Product, SiteContent } from "@/lib/data/types";
import { NewsletterForm } from "./newsletter-form";
import { ProductCard } from "./product-card";

type HomeSectionsProps = {
  siteContent: SiteContent;
  products: Product[];
};

export function HomeSections({ siteContent, products }: HomeSectionsProps) {
  return (
    <main>
      <section className="relative min-h-screen overflow-hidden bg-black text-white">
        <Image
          src={siteContent.hero.image}
          alt=""
          aria-hidden="true"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-78"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/58 via-black/20 to-transparent" />
        <div className="section-shell relative z-10 flex min-h-screen items-center pt-[72px]">
          <div className="max-w-xl fade-in">
            <p className="mb-6 text-2xl font-semibold tracking-[0.36em]">FORMA</p>
            <h1 className="text-5xl font-semibold leading-[0.96] tracking-normal sm:text-7xl lg:text-8xl">
              {siteContent.hero.title}
            </h1>
            <p className="mt-7 max-w-md text-lg leading-8 text-white/82">
              {siteContent.hero.subtitle}
            </p>
            <Link
              href="/products"
              className="mt-9 inline-flex h-12 items-center bg-white px-8 text-sm font-medium uppercase tracking-[0.16em] text-black transition hover:bg-[#eeeeee]"
            >
              {siteContent.hero.buttonText}
            </Link>
          </div>
        </div>
      </section>

      <section className="section-shell grid gap-10 py-24 md:grid-cols-[1.25fr_0.85fr] md:items-center lg:py-32">
        <div className="relative aspect-[6/5] overflow-hidden bg-[#f6f6f6]">
          <Image
            src={siteContent.brandStory.image}
            alt="FORMA athlete in motion"
            fill
            sizes="(min-width: 768px) 60vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="mx-auto max-w-md">
          <h2 className="text-4xl font-semibold tracking-normal sm:text-5xl">
            {siteContent.brandStory.title}
          </h2>
          <p className="mt-7 text-lg leading-8 text-[#666666]">{siteContent.brandStory.body}</p>
          <Link
            href="/about"
            className="mt-8 inline-flex text-sm font-medium uppercase tracking-[0.16em] underline underline-offset-8"
          >
            Read the story
          </Link>
        </div>
      </section>

      <section className="section-shell py-8 md:py-14">
        <div className="mb-8 flex items-end justify-between gap-6">
          <h2 className="text-3xl font-semibold sm:text-5xl">Collections</h2>
          <Link href="/products" className="text-sm uppercase tracking-[0.16em] text-[#666666]">
            View all
          </Link>
        </div>
        <div className="grid gap-px bg-white md:grid-cols-2">
          {siteContent.collections.map((collection) => (
            <Link
              key={collection.title}
              href={`/products?category=${collection.title}`}
              className="group relative aspect-[5/3] overflow-hidden bg-black"
            >
              <Image
                src={collection.image}
                alt={collection.title}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover opacity-82 transition duration-700 group-hover:scale-105 group-hover:opacity-62"
              />
              <div className="absolute inset-0 flex flex-col justify-end p-7 text-white sm:p-10">
                <h3 className="text-3xl font-semibold transition duration-500 group-hover:-translate-y-2">
                  {collection.title}
                </h3>
                <p className="mt-3 max-w-xs text-sm leading-6 text-white/76">
                  {collection.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="section-shell py-20 lg:py-28">
        <div className="mb-10 flex items-end justify-between gap-6">
          <h2 className="text-3xl font-semibold sm:text-5xl">Featured Products</h2>
          <Link href="/products" className="text-sm uppercase tracking-[0.16em] text-[#666666]">
            Shop all
          </Link>
        </div>
        <div className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="relative min-h-[76vh] overflow-hidden bg-black text-white">
        <Image
          src={siteContent.lifestyleBanner.image}
          alt=""
          aria-hidden="true"
          fill
          sizes="100vw"
          className="object-cover opacity-76"
        />
        <div className="absolute inset-0 bg-black/20" />
        <div className="section-shell relative z-10 flex min-h-[76vh] items-center justify-center text-center">
          <div>
            <h2 className="max-w-3xl text-5xl font-semibold leading-none sm:text-7xl">
              {siteContent.lifestyleBanner.title}
            </h2>
            <p className="mx-auto mt-6 max-w-lg text-lg text-white/78">
              {siteContent.lifestyleBanner.subtitle}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#f6f6f6] py-20 text-center lg:py-24">
        <div className="section-shell">
          <h2 className="text-4xl font-semibold">Join FORMA</h2>
          <p className="mt-4 text-[#666666]">Get product updates.</p>
          <div className="mt-8">
            <NewsletterForm />
          </div>
        </div>
      </section>
    </main>
  );
}
