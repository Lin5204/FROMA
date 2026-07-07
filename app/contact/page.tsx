import { ContactForm } from "@/components/contact-form";
import { Footer } from "@/components/footer";
import { Navigation } from "@/components/navigation";

export default function ContactPage() {
  return (
    <>
      <Navigation />
      <main className="pt-[72px]">
        <section className="section-shell grid gap-12 py-16 md:grid-cols-[0.9fr_1.1fr] lg:py-24">
          <div>
            <h1 className="text-5xl font-semibold sm:text-7xl">Contact</h1>
            <p className="mt-7 max-w-md text-lg leading-8 text-[#666666]">
              Questions about the demo, collection, or future Supabase CMS integration?
              Send a note and it will be stored locally for the admin preview.
            </p>
            <div className="mt-10 grid gap-2 text-sm text-[#666666]">
              <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">
                Instagram
              </a>
              <a href="https://www.tiktok.com/" target="_blank" rel="noreferrer">
                TikTok
              </a>
              <span>hello@forma.demo</span>
            </div>
          </div>
          <ContactForm />
        </section>
      </main>
      <Footer />
    </>
  );
}
