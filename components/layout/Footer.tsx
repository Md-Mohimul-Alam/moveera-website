
import Link from "next/link";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

import {
  navigationLinks,
  primaryCTA,
  siteConfig,
} from "@/config/site";

export default function Footer() {
  const currentYear = 2026;

  return (
    <footer className="bg-brand-navy text-white">
      {/* Main footer */}
      <div className="page-container py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {/* Brand information */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex flex-col">
              <span className="font-heading text-3xl font-extrabold tracking-[0.12em]">
                {siteConfig.shortName}
                <span className="text-brand-gold">.</span>
              </span>

              <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.2em] text-slate-300">
                Moving Business Beyond Borders
              </span>
            </Link>

            <p className="mt-6 max-w-md text-sm leading-7 text-slate-300">
              {siteConfig.description} We aim to make every business
              movement simpler, more connected and more reliable.
            </p>

            <Link
              href={primaryCTA.href}
              className="mt-7 inline-flex items-center gap-2 rounded-md bg-brand-gold px-5 py-3 text-sm font-semibold text-brand-navy transition-colors hover:bg-[#a9864c]"
            >
              {primaryCTA.label}
              <ArrowUpRight size={17} />
            </Link>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-heading text-base font-semibold">
              Quick Links
            </h3>

            <ul className="mt-6 space-y-4">
              {navigationLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-slate-300 transition-colors hover:text-brand-gold"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact information */}
          <div>
            <h3 className="font-heading text-base font-semibold">
              Contact Information
            </h3>

            <ul className="mt-6 space-y-5">
              {siteConfig.contact.email && (
                <li className="flex items-start gap-3">
                  <Mail
                    size={18}
                    className="mt-0.5 shrink-0 text-brand-gold"
                  />
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="break-all text-sm text-slate-300 transition-colors hover:text-white"
                  >
                    {siteConfig.contact.email}
                  </a>
                </li>
              )}

              {siteConfig.contact.phone && (
                <li className="flex items-start gap-3">
                  <Phone
                    size={18}
                    className="mt-0.5 shrink-0 text-brand-gold"
                  />
                  <a
                    href={`tel:${siteConfig.contact.phone}`}
                    className="text-sm text-slate-300 transition-colors hover:text-white"
                  >
                    {siteConfig.contact.phone}
                  </a>
                </li>
              )}

              {siteConfig.contact.address && (
                <li className="flex items-start gap-3">
                  <MapPin
                    size={18}
                    className="mt-0.5 shrink-0 text-brand-gold"
                  />
                  <span className="text-sm leading-6 text-slate-300">
                    {siteConfig.contact.address}
                  </span>
                </li>
              )}

              {!siteConfig.contact.email &&
                !siteConfig.contact.phone &&
                !siteConfig.contact.address && (
                  <li className="text-sm leading-6 text-slate-400">
                    Contact details will be added after confirmation.
                  </li>
                )}
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/10">
        <div className="page-container flex flex-col gap-3 py-6 text-center text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:text-left">
          <p>
            © {currentYear} {siteConfig.name}. All rights reserved.
          </p>

          <p>Moving Business Beyond Borders.</p>
        </div>
      </div>
    </footer>
  );
}
