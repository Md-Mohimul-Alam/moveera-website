
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight, PackageSearch } from "lucide-react";

import {
  navigationLinks,
  primaryCTA,
  trackingLink,
} from "@/config/site";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const closeMenu = () => setIsOpen(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const trackActive = isActive(trackingLink.href);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#102F46]">
      <div className="page-container">
        <div className="flex h-[76px] items-center justify-between gap-6 md:h-20">

          {/* Brand Logo */}
          <Link
            href="/"
            aria-label="MOVEERA Limited homepage"
            className="group flex shrink-0 items-center"
            onClick={closeMenu}
          >
            <Image
              src="/brand/moveera-logo-horizontal.png"
              alt="MOVEERA Limited - Moving Business Beyond Borders"
              width={220}
              height={70}
              priority
              className="h-auto w-[155px] object-contain transition-opacity group-hover:opacity-80 sm:w-[175px] md:w-[195px]"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-5 lg:flex xl:gap-6"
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
                      ? "text-brand-gold"
                      : "text-white/80 hover:text-brand-gold"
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

            {/* Public Shipment Tracking */}
            <Link
              href={trackingLink.href}
              aria-current={trackActive ? "page" : undefined}
              className={`inline-flex items-center gap-2 rounded-md border px-3 py-2 text-[13px] font-semibold transition-colors ${
                trackActive
                  ? "border-brand-gold bg-brand-gold/10 text-brand-gold"
                  : "border-white/20 text-white hover:border-brand-gold hover:text-brand-gold"
              }`}
            >
              <PackageSearch size={16} />
              {trackingLink.label}
            </Link>
          </nav>

          {/* Desktop CTA */}
          <Link
            href={primaryCTA.href}
            className="hidden min-h-11 shrink-0 items-center gap-2 rounded-md bg-brand-gold px-5 py-3 text-sm font-bold text-brand-navy transition-all duration-300 hover:bg-[#a9864c] hover:shadow-lg hover:shadow-brand-gold/20 lg:inline-flex"
          >
            {primaryCTA.label}
            <ArrowUpRight size={17} />
          </Link>

          {/* Mobile Menu Button */}
          <button
            type="button"
            aria-label={
              isOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsOpen((previous) => !previous)}
            className="inline-flex size-11 items-center justify-center rounded-md border border-white/20 text-white transition-colors hover:border-brand-gold hover:bg-white/10 lg:hidden"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="border-t border-white/10 bg-[#102F46]/95 py-5 backdrop-blur-xl lg:hidden"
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
                        ? "bg-white/10 text-brand-gold"
                        : "text-white/80 hover:bg-white/10 hover:text-brand-gold"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}

              {/* Mobile Shipment Tracking */}
              <Link
                href={trackingLink.href}
                onClick={closeMenu}
                aria-current={trackActive ? "page" : undefined}
                className={`mt-2 flex items-center gap-3 rounded-md border px-4 py-3.5 text-sm font-semibold transition-colors ${
                  trackActive
                    ? "border-brand-gold bg-white/10 text-brand-gold"
                    : "border-white/20 text-white hover:border-brand-gold hover:text-brand-gold"
                }`}
              >
                <PackageSearch size={18} />
                {trackingLink.label}
              </Link>

              {/* Mobile CTA */}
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
