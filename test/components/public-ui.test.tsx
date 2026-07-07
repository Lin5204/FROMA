import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ContactForm } from "@/components/contact-form";
import { Navigation } from "@/components/navigation";
import { NewsletterForm } from "@/components/newsletter-form";
import { seedSiteContent } from "@/lib/data/seed";

describe("public UI", () => {
  it("renders the Gymshark-inspired navigation and coming soon cart affordance", () => {
    render(<Navigation />);

    expect(screen.getByRole("link", { name: "FORMA" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Men" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Women" })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /cart/i }));

    expect(screen.getByText("Cart is coming soon.")).toBeInTheDocument();
  });

  it("stores newsletter signups with a branded success state", async () => {
    render(<NewsletterForm />);

    fireEvent.change(screen.getByLabelText("Email"), {
      target: { value: "runner@example.com" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Subscribe" }));

    await waitFor(() =>
      expect(screen.getByText("Thanks for joining FORMA.")).toBeInTheDocument(),
    );
  });

  it("stores contact messages with a success state", async () => {
    render(<ContactForm />);

    fireEvent.change(screen.getByLabelText("Name"), { target: { value: "Avery" } });
    fireEvent.change(screen.getByLabelText("Email"), {
      target: { value: "avery@example.com" },
    });
    fireEvent.change(screen.getByLabelText("Message"), {
      target: { value: "I want to preview the collection." },
    });
    fireEvent.click(screen.getByRole("button", { name: "Submit" }));

    await waitFor(() =>
      expect(screen.getByText("Message received. We will be in touch soon.")).toBeInTheDocument(),
    );
  });

  it("renders editable hero content copy when passed into the page sections", async () => {
    const { HomeSections } = await import("@/components/home-sections");

    render(<HomeSections siteContent={seedSiteContent} products={[]} />);

    expect(screen.getByRole("heading", { name: "Move Beyond Limits" })).toBeInTheDocument();
    expect(screen.getByText("Built for Movement.")).toBeInTheDocument();
  });
});
