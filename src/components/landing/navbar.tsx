"use client";

import { useState } from "react";
import Link from "next/link";
import { BRAND, NAV_LINKS, ROUTES } from "@/constants";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Button } from "@/components/ui/button";
import { Menu, X, Search } from "lucide-react";

export function LandingNavbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="border-border/40 bg-background/95 supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50 w-full border-b backdrop-blur">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <div className="bg-primary text-primary-foreground flex h-8 w-8 items-center justify-center rounded-lg">
            <span className="text-sm font-bold">AH</span>
          </div>
          <span className="text-lg font-semibold tracking-tight">{BRAND.name}</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-muted-foreground hover:text-foreground text-sm font-medium transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href={ROUTES.PRODUCTS}
            className="text-muted-foreground hover:text-foreground text-sm font-medium transition-colors"
          >
            Products
          </Link>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <button
            className="text-muted-foreground hover:bg-muted inline-flex items-center justify-center rounded-lg p-2 transition-colors"
            aria-label="Search"
          >
            <Search className="h-5 w-5" />
          </button>
          <ThemeToggle />
          <Link
            href={ROUTES.LOGIN}
            className="text-muted-foreground hover:text-foreground text-sm font-medium transition-colors"
          >
            Sign in
          </Link>
          <Link href={ROUTES.REGISTER}>
            <Button size="sm">Get Started</Button>
          </Link>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-muted-foreground hover:bg-muted inline-flex items-center justify-center rounded-lg p-2 transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-border border-t md:hidden">
          <div className="container mx-auto space-y-3 px-4 py-4">
            <Link
              href={ROUTES.PRODUCTS}
              className="text-muted-foreground hover:text-foreground block text-sm font-medium"
            >
              Products
            </Link>
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-muted-foreground hover:text-foreground block text-sm font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="border-border space-y-2 border-t pt-3">
              <Link
                href={ROUTES.LOGIN}
                className="text-muted-foreground hover:text-foreground block text-sm font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                Sign in
              </Link>
              <Link href={ROUTES.REGISTER} onClick={() => setMobileMenuOpen(false)}>
                <Button size="sm" className="w-full">
                  Get Started
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
