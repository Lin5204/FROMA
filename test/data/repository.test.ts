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
  it("filters products by gender and category", () => {
    const products = getProducts({ gender: "Women", category: "Training" });

    expect(products.length).toBeGreaterThan(0);
    expect(products.every((product) => product.gender === "Women")).toBe(true);
    expect(products.every((product) => product.category === "Training")).toBe(true);
  });

  it("returns product details by slug", () => {
    const product = getProductBySlug("aero-sculpt-legging");

    expect(product?.title).toBe("Aero Sculpt Legging");
    expect(product?.images.length).toBeGreaterThanOrEqual(2);
  });

  it("creates, updates, and deletes a product", () => {
    const created = saveProduct({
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

    expect(getProductBySlug(created.slug)?.title).toBe("Tempo Shell Test");

    const updated = saveProduct({ ...created, price: 138, featured: true });

    expect(updated.id).toBe(created.id);
    expect(getProductBySlug(created.slug)?.price).toBe(138);

    deleteProduct(created.id);

    expect(getProductBySlug(created.slug)).toBeUndefined();
  });

  it("stores newsletter signups and contact messages", () => {
    const newsletter = saveNewsletter("athlete@example.com");
    const contact = saveContactMessage({
      name: "Avery",
      email: "avery@example.com",
      message: "Tell me when the line launches.",
    });

    expect(newsletter.email).toBe("athlete@example.com");
    expect(contact.message).toContain("launches");
  });

  it("updates editable site content", () => {
    const original = getSiteContent();
    const updated = updateSiteContent({
      hero: {
        ...original.hero,
        title: "Move With Intent",
      },
    });

    expect(updated.hero.title).toBe("Move With Intent");

    updateSiteContent({ hero: original.hero });
  });
});
