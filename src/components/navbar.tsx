"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ShoppingBag, Menu } from "lucide-react";
import { navLinks } from "@/lib/data/navigation";
import { cn } from "@/lib/utils";
import { MobileNav } from "@/components/mobile-nav";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 50);
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 z-50 w-full transition-all duration-300",
          scrolled
            ? "bg-white/95 shadow-sm backdrop-blur-md"
            : "bg-transparent",
        )}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <Link href="/" className="text-xl font-bold text-foreground">
            Sneakify
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-foreground transition-colors hover:text-muted-foreground"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <Link
              href="/login"
              className="hidden text-sm font-medium text-foreground transition-colors hover:text-accent md:block"
            >
              Login
            </Link>
            <button
              type="button"
              className="rounded-lg p-2 transition-colors hover:bg-muted"
              aria-label="Shopping bag"
            >
              <ShoppingBag className="h-5 w-5" />
            </button>
            <button
              type="button"
              className="rounded-lg p-2 transition-colors hover:bg-muted md:hidden"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <MobileNav open={mobileOpen} onOpenChange={setMobileOpen} />
    </>
  );
}
