import Image from "next/image";
import { Footer } from "@/components/footer";
import { Navigation } from "@/components/navigation";
import { getSiteContent } from "@/lib/data/repository";

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const siteContent = await getSiteContent();

  return (
    <>
      <Navigation />
      <main className="pt-[72px]">
        <section className="section-shell grid gap-12 py-16 md:grid-cols-[0.9fr_1.1fr] md:items-end lg:py-24">
          <div>
            <h1 className="text-5xl font-semibold leading-none sm:text-7xl">FORMA is movement, edited.</h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-[#666666]">
              We build performance wear that feels composed in motion and calm after it.
              Every silhouette is stripped back, technical where it matters, and made to
              live beyond the gym.
            </p>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden bg-[#f6f6f6]">
            <Image
              src={siteContent.brandStory.image}
              alt="FORMA training lifestyle"
              fill
              sizes="(min-width: 768px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
        </section>

        <section className="bg-[#f6f6f6] py-20">
          <div className="section-shell grid gap-10 md:grid-cols-3">
            {[
              ["Purpose", "To make performance clothing feel quieter, sharper, and easier to live in."],
              ["Design", "Clean lines, stable fits, refined textures, and zero noise that does not serve movement."],
              ["Lifestyle", "Built for people moving between the studio, the trail, travel, and everyday work."],
            ].map(([title, body]) => (
              <div key={title}>
                <h2 className="text-2xl font-semibold">{title}</h2>
                <p className="mt-5 leading-7 text-[#666666]">{body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="section-shell grid gap-6 py-20 md:grid-cols-2">
          {siteContent.collections.slice(0, 2).map((collection) => (
            <div key={collection.title} className="relative aspect-[5/4] overflow-hidden bg-[#f6f6f6]">
              <Image
                src={collection.image}
                alt={collection.title}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          ))}
        </section>
      </main>
      <Footer />
    </>
  );
}
