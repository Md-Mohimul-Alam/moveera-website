
"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";

import { navigationLinks, primaryCTA, siteConfig } from "@/config/site";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="page-container">
        <div className="flex h-20 items-center justify-between gap-6">
          {/* Brand */}
          <Link
            href="/"
            aria-label="MOVEERA Limited homepage"
            className="flex shrink-0 flex-col justify-center"
            onClick={closeMenu}
          >
            <span className="font-heading text-2xl font-extrabold tracking-[0.12em] text-brand-navy">
              {siteConfig.shortName}
              <span className="text-brand-gold">.</span>
            </span>

            <span className="mt-0.5 text-[9px] font-medium uppercase tracking-[0.16em] text-slate-500">
              Moving Business Beyond Borders
            </span>
          </Link>

          {/* Desktop navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-6 lg:flex xl:gap-8"
          >
            {navigationLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-slate-600 transition-colors hover:text-brand-gold"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <Link
            href={primaryCTA.href}
            className="hidden shrink-0 items-center gap-2 rounded-md bg-brand-gold px-5 py-3 text-sm font-semibold text-brand-navy transition-all hover:bg-[#a9864c] lg:inline-flex"
          >
            {primaryCTA.label}
            <ArrowUpRight size={17} />
          </Link>

          {/* Mobile menu button */}
          <button
            type="button"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsOpen((previous) => !previous)}
            className="inline-flex size-11 items-center justify-center rounded-md border border-slate-200 text-brand-navy transition-colors hover:bg-brand-light lg:hidden"
          >
            {isOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>

        {/* Mobile navigation */}
        {isOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="border-t border-slate-200 py-5 lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {navigationLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  className="rounded-md px-3 py-3 text-sm font-medium text-slate-700 transition-colors hover:bg-brand-light hover:text-brand-navy"
                >
                  {item.label}
                </Link>
              ))}

              <Link
                href={primaryCTA.href}
                onClick={closeMenu}
                className="mt-3 flex items-center justify-center gap-2 rounded-md bg-brand-gold px-5 py-3.5 text-sm font-semibold text-brand-navy transition-colors hover:bg-[#a9864c]"
              >
                {primaryCTA.label}
                <ArrowUpRight size={17} />
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
