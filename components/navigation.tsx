"use client";

import { Heart, Menu, Search, ShoppingBag, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ComingSoonToast } from "./coming-soon-toast";

const navItems = [
  { label: "Men", href: "/products?gender=Men" },
  { label: "Women", href: "/products?gender=Women" },
  { label: "Collections", href: "/products" },
  { label: "About", href: "/about" },
];

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const showComingSoon = (label: string) => {
    setToast(`${label} is coming soon.`);
    window.setTimeout(() => setToast(null), 2600);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 h-[72px] transition-all duration-300 ${
          scrolled
            ? "border-b border-black/10 bg-white/82 text-black backdrop-blur-xl"
            : "bg-transparent text-white"
        }`}
      >
        <nav className="section-shell flex h-full items-center justify-between">
          <Link
            href="/"
            className={`font-semibold tracking-[0.34em] transition-all ${
              scrolled ? "text-xl" : "text-2xl"
            }`}
          >
            FORMA
          </Link>

          <div className="hidden items-center gap-10 text-sm font-medium uppercase tracking-[0.16em] md:flex">
            {navItems.map((item) => (
              <Link key={item.label} href={item.href} className="transition-opacity hover:opacity-60">
                {item.label}
              </Link>
            ))}
          </div>

          <div className="hidden items-center gap-5 md:flex">
            <button
              type="button"
              aria-label="Search"
              onClick={() => showComingSoon("Search")}
              className="transition-opacity hover:opacity-60"
            >
              <Search size={20} strokeWidth={1.7} />
            </button>
            <button
              type="button"
              aria-label="Wishlist"
              onClick={() => showComingSoon("Wishlist")}
              className="transition-opacity hover:opacity-60"
            >
              <Heart size={20} strokeWidth={1.7} />
            </button>
            <button
              type="button"
              aria-label="Cart"
              onClick={() => showComingSoon("Cart")}
              className="transition-opacity hover:opacity-60"
            >
              <ShoppingBag size={20} strokeWidth={1.7} />
            </button>
          </div>

          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setMenuOpen(true)}
            className="md:hidden"
          >
            <Menu size={25} strokeWidth={1.7} />
          </button>
        </nav>
      </header>

      {menuOpen ? (
        <div className="fixed inset-0 z-50 bg-white text-black md:hidden">
          <div className="flex h-[72px] items-center justify-between px-5">
            <Link href="/" className="font-semibold tracking-[0.34em]">
              FORMA
            </Link>
            <button type="button" aria-label="Close menu" onClick={() => setMenuOpen(false)}>
              <X size={25} strokeWidth={1.7} />
            </button>
          </div>
          <div className="flex flex-col gap-7 px-5 pt-12 text-3xl font-medium">
            {navItems.map((item) => (
              <Link key={item.label} href={item.href} onClick={() => setMenuOpen(false)}>
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      ) : null}

      {toast ? <ComingSoonToast message={toast} onClose={() => setToast(null)} /> : null}
    </>
  );
}
