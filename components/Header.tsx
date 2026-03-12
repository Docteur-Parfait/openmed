"use client";

import Link from "next/link";
import { useState } from "react";
import { Logo } from "./Logo";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/doctors", label: "Find Doctor" },
  { href: "/#how-it-works", label: "How It Works" },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-openmed-muted-border bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Logo />

        <nav className="hidden md:flex md:items-center md:gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-base font-medium text-openmed-secondary hover:text-openmed-primary transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden md:flex md:items-center md:gap-3">
            <Link
              href="/login"
              className="rounded-xl px-5 py-2.5 text-base font-medium text-openmed-secondary hover:bg-openmed-muted transition-colors"
            >
              Log In
            </Link>
            <Link
              href="/signup"
              className="rounded-xl bg-openmed-primary px-5 py-2.5 text-base font-medium text-white hover:bg-openmed-primary-hover transition-colors shadow-sm"
            >
              Sign Up
            </Link>
          </div>

          <button
            type="button"
            className="rounded-xl p-2.5 text-openmed-secondary hover:bg-openmed-muted md:hidden transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-openmed-muted-border bg-white px-4 py-4 md:hidden animate-fade-in">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-xl px-4 py-3 text-base font-medium text-openmed-secondary hover:bg-openmed-muted transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-3 pt-3 border-t border-openmed-muted-border flex flex-col gap-2">
              <Link
                href="/login"
                className="rounded-xl px-4 py-3 text-base font-medium text-openmed-secondary hover:bg-openmed-muted text-center transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Log In
              </Link>
              <Link
                href="/signup"
                className="rounded-xl bg-openmed-primary px-4 py-3 text-base font-medium text-white text-center hover:bg-openmed-primary-hover transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Sign Up
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
