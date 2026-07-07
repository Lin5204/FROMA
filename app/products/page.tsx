import { Suspense } from "react";
import { Footer } from "@/components/footer";
import { Navigation } from "@/components/navigation";
import { ProductsView } from "@/components/products-view";
import { getProducts } from "@/lib/data/repository";

export const dynamic = "force-dynamic";

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <>
      <Navigation />
      <Suspense>
        <ProductsView products={products} />
      </Suspense>
      <Footer />
    </>
  );
}
