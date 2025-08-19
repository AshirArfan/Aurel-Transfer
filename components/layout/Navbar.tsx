"use client";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { LanguageSwitcher } from "@/components/i18n/LanguageSwitcher";

const navItems = [
  { href: "/services", label: "Services" },
  { href: "/fleet", label: "Fleet" },
  { href: "/cities", label: "Cities" },
  { href: "/corporate", label: "Corporate" },
  { href: "/book", label: "Book" },
];

export function Navbar() {
  return (
    <header className="fixed top-0 inset-x-0 h-20 z-50 backdrop-blur bg-black/70 border-b border-brand-gray/40 flex items-center">
      <nav className="container-custom flex items-center justify-between w-full">
        <Link href="/" className="font-bold text-lg tracking-wide">
          Aurel<span className="text-electric-blue">Transfers</span>
        </Link>
        <ul className="hidden md:flex gap-8">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="nav-link">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-4">
          <LanguageSwitcher />
          <Link
            href="/quote"
            className={cn("btn-secondary hidden md:inline-flex")}
          >
            Get a Quote
          </Link>
          <Link href="/book" className="btn-primary">
            Book
          </Link>
        </div>
      </nav>
    </header>
  );
}
