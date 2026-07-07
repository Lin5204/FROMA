import { Suspense } from "react";
import { Footer } from "@/components/footer";
import { Navigation } from "@/components/navigation";
import { ProductsView } from "@/components/products-view";
import { getProducts } from "@/lib/data/repository";

export default function ProductsPage() {
  const products = getProducts();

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
