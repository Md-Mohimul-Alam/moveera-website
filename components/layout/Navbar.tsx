
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";

import {
  navigationLinks,
  primaryCTA,
  siteConfig,
} from "@/config/site";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const closeMenu = () => setIsOpen(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/95 backdrop-blur-xl">
      <div className="page-container">
        <div className="flex h-[76px] items-center justify-between gap-6 md:h-20">
          {/* Brand */}
          <Link
            href="/"
            aria-label="MOVEERA Limited homepage"
            className="group flex shrink-0 flex-col justify-center"
            onClick={closeMenu}
          >
            <span className="font-heading text-2xl font-extrabold tracking-[0.12em] text-brand-navy transition-colors group-hover:text-[#204e6d]">
              {siteConfig.shortName}
              <span className="text-brand-gold">.</span>
            </span>

            <span className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-slate-500">
              Moving Business Beyond Borders
            </span>
          </Link>

          {/* Desktop navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-5 lg:flex xl:gap-7"
          >
            {navigationLinks.map((item) => {
              const active = isActive(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative py-3 text-[13px] font-semibold transition-colors duration-200 ${
                    active
                      ? "text-brand-navy"
                      : "text-slate-500 hover:text-brand-navy"
                  }`}
                >
                  {item.label}

                  <span
                    className={`absolute bottom-0 left-0 h-[2px] bg-brand-gold transition-all duration-300 ${
                      active ? "w-full" : "w-0"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <Link
            href={primaryCTA.href}
            className="hidden min-h-11 shrink-0 items-center gap-2 rounded-md bg-brand-gold px-5 py-3 text-sm font-bold text-brand-navy transition-all duration-300 hover:bg-[#a9864c] hover:shadow-lg hover:shadow-brand-gold/20 lg:inline-flex"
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
            className="inline-flex size-11 items-center justify-center rounded-md border border-slate-200 text-brand-navy transition-colors hover:border-brand-gold hover:bg-brand-light lg:hidden"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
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
              {navigationLinks.map((item) => {
                const active = isActive(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={closeMenu}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center justify-between rounded-md px-4 py-3.5 text-sm font-semibold transition-colors ${
                      active
                        ? "bg-brand-light text-brand-navy"
                        : "text-slate-600 hover:bg-brand-light hover:text-brand-navy"
                    }`}
                  >
                    {item.label}

                    {active && (
                      <span className="size-1.5 rounded-full bg-brand-gold" />
                    )}
                  </Link>
                );
              })}

              <Link
                href={primaryCTA.href}
                onClick={closeMenu}
                className="mt-4 flex min-h-12 items-center justify-center gap-2 rounded-md bg-brand-gold px-5 py-3.5 text-sm font-bold text-brand-navy transition-colors hover:bg-[#a9864c]"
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
