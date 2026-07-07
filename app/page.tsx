import { Footer } from "@/components/footer";
import { HomeSections } from "@/components/home-sections";
import { Navigation } from "@/components/navigation";
import { getFeaturedProducts, getSiteContent } from "@/lib/data/repository";

export const dynamic = "force-dynamic";

export default async function Home() {
  const siteContent = await getSiteContent();
  const products = await getFeaturedProducts();

  return (
    <>
      <Navigation />
      <HomeSections siteContent={siteContent} products={products} />
      <Footer />
    </>
  );
}
