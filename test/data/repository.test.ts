import { describe, expect, it } from "vitest";
import {
  deleteProduct,
  getProductBySlug,
  getProducts,
  getSiteContent,
  saveContactMessage,
  saveNewsletter,
  saveProduct,
  updateSiteContent,
} from "@/lib/data/repository";

describe("local data repository", () => {
  it("filters products by gender and category", async () => {
    const products = await getProducts({ gender: "Women", category: "Training" });

    expect(products.length).toBeGreaterThan(0);
    expect(products.every((product) => product.gender === "Women")).toBe(true);
    expect(products.every((product) => product.category === "Training")).toBe(true);
  });

  it("returns product details by slug", async () => {
    const product = await getProductBySlug("aero-sculpt-legging");

    expect(product?.title).toBe("Aero Sculpt Legging");
    expect(product?.images.length).toBeGreaterThanOrEqual(2);
  });

  it("creates, updates, and deletes a product", async () => {
    const created = await saveProduct({
      slug: "tempo-shell-test",
      title: "Tempo Shell Test",
      description: "A test shell for cool morning miles.",
      price: 128,
      gender: "Men",
      category: "Running",
      colors: ["Black"],
      sizes: ["S", "M"],
      images: ["https://images.unsplash.com/photo-1518611012118-696072aa579a"],
      featured: false,
    });

    expect((await getProductBySlug(created.slug))?.title).toBe("Tempo Shell Test");

    const updated = await saveProduct({ ...created, price: 138, featured: true });

    expect(updated.id).toBe(created.id);
    expect((await getProductBySlug(created.slug))?.price).toBe(138);

    await deleteProduct(created.id);

    expect(await getProductBySlug(created.slug)).toBeUndefined();
  });

  it("stores newsletter signups and contact messages", async () => {
    const newsletter = await saveNewsletter("athlete@example.com");
    const contact = await saveContactMessage({
      name: "Avery",
      email: "avery@example.com",
      message: "Tell me when the line launches.",
    });

    expect(newsletter.email).toBe("athlete@example.com");
    expect(contact.message).toContain("launches");
  });

  it("updates editable site content", async () => {
    const original = await getSiteContent();
    const updated = await updateSiteContent({
      hero: {
        ...original.hero,
        title: "Move With Intent",
      },
    });

    expect(updated.hero.title).toBe("Move With Intent");

    await updateSiteContent({ hero: original.hero });
  });
});
