"use client";

import { useState } from "react";
import Link from "next/link";
import { Phone, Menu, X } from "lucide-react";
import { BUYER_PHONE_DISPLAY, BUYER_PHONE_TEL } from "@/lib/config";

const navLinks = [
  { href: "/#how-it-works", label: "How It Works" },
  { href: "/pricing", label: "What We Pay" },
  { href: "/compare", label: "Compare" },
  { href: "/#faq", label: "FAQ" },
  { href: "/blog", label: "Blog" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <nav className="container-wide">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 no-underline">
            <span className="text-2xl md:text-3xl font-serif font-bold text-navy">
              Cash<span className="text-money">4</span>Shirts
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-lg text-navy hover:text-money transition-colors no-underline"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Click-to-call — always visible, including on mobile */}
          <div className="flex items-center gap-2">
            <a
              href={`tel:${BUYER_PHONE_TEL}`}
              className="flex items-center gap-2 bg-money text-white px-3 py-2 md:px-5 md:py-3 rounded-lg font-bold no-underline hover:bg-money-dark transition-colors"
              aria-label={`Call us at ${BUYER_PHONE_DISPLAY}`}
            >
              <Phone size={20} />
              <span className="hidden sm:inline">{BUYER_PHONE_DISPLAY}</span>
              <span className="sm:hidden">Call</span>
            </a>

            {/* Mobile Menu Button */}
            <button
              type="button"
              className="md:hidden p-2 text-navy"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-100">
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-xl text-navy hover:text-money transition-colors no-underline py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/quote"
                className="text-xl font-bold text-money no-underline py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Get Free Quote
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
