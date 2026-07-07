import { describe, expect, it } from "vitest";

describe("Supabase-backed routes", () => {
  it("forces dynamic rendering so database changes appear after deploy", async () => {
    const home = await import("@/app/page");
    const products = await import("@/app/products/page");
    const detail = await import("@/app/products/[slug]/page");
    const about = await import("@/app/about/page");

    expect(home.dynamic).toBe("force-dynamic");
    expect(products.dynamic).toBe("force-dynamic");
    expect(detail.dynamic).toBe("force-dynamic");
    expect(about.dynamic).toBe("force-dynamic");
  });
});
