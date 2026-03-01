import Link from "next/link";
import { Instagram, Twitter, Facebook } from "lucide-react";

const exploreLinks = [
  { label: "Home", href: "/" },
  { label: "Featured", href: "/#featured" },
  { label: "Women", href: "/#women" },
  { label: "New", href: "/#new" },
];

const supportLinks = [
  { label: "Product Help", href: "#" },
  { label: "Customer Care", href: "#" },
  { label: "Authorized Services", href: "#" },
];

export function Footer() {
  return (
    <footer className="bg-[#141414] text-white">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="mb-4 text-xl font-bold">Sneakify</h3>
            <p className="text-sm text-white/60">
              Premium sneaker store with the latest collections from top brands
              worldwide.
            </p>
          </div>

          <div>
            <h4 className="mb-4 font-semibold">Explore</h4>
            <ul className="space-y-2">
              {exploreLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-semibold">Support</h4>
            <ul className="space-y-2">
              {supportLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-semibold">Social</h4>
            <div className="flex gap-4">
              <a
                href="#"
                aria-label="Instagram"
                className="rounded-lg p-2 text-white/60 transition-colors hover:bg-white/10 hover:text-white"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                aria-label="Twitter"
                className="rounded-lg p-2 text-white/60 transition-colors hover:bg-white/10 hover:text-white"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="#"
                aria-label="Facebook"
                className="rounded-lg p-2 text-white/60 transition-colors hover:bg-white/10 hover:text-white"
              >
                <Facebook className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8 text-center text-sm text-white/40">
          &copy; 2026 Sneakify. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
