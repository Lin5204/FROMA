import { Footer } from "@/components/footer";
import { HomeSections } from "@/components/home-sections";
import { Navigation } from "@/components/navigation";
import { getFeaturedProducts, getSiteContent } from "@/lib/data/repository";

export default function Home() {
  const siteContent = getSiteContent();
  const products = getFeaturedProducts();

  return (
    <>
      <Navigation />
      <HomeSections siteContent={siteContent} products={products} />
      <Footer />
    </>
  );
}
