import Link from "next/link";
import { NewsletterForm } from "./newsletter-form";

export function Footer() {
  return (
    <footer className="border-t border-[#eeeeee] bg-white">
      <div className="section-shell grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Link href="/" className="text-2xl font-semibold tracking-[0.34em]">
            FORMA
          </Link>
          <p className="mt-6 max-w-sm text-sm leading-7 text-[#666666]">
            Premium performance wear for everyday athletes. Designed between movement,
            recovery, and modern life.
          </p>
        </div>
        <div className="grid gap-3 text-sm text-[#666666]">
          <Link href="/about" className="text-black">
            About
          </Link>
          <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">
            Instagram
          </a>
          <a href="https://www.tiktok.com/" target="_blank" rel="noreferrer">
            TikTok
          </a>
          <Link href="/contact">Contact</Link>
          <span>Privacy</span>
        </div>
        <div>
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.18em]">Newsletter</p>
          <NewsletterForm compact />
        </div>
      </div>
    </footer>
  );
}
