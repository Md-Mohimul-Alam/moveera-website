
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

import {
  navigationLinks,
  trackingLink,
  siteConfig,
} from "@/config/site";

export default function Footer() {
  // Fixed year to avoid Next.js 16 prerendering errors.
  const currentYear = 2026;

  return (
    <footer className="bg-[#102F46] text-white">
      <div className="page-container">

        {/* Main Footer */}
        <div className="grid gap-12 border-b border-white/10 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_0.7fr_1fr] lg:gap-20 lg:py-16">

          {/* Brand */}
          <div>
            <Link
              href="/"
              aria-label="MOVEERA Limited homepage"
              className="inline-flex"
            >
              <Image
                src="/brand/moveera-logo-horizontal.png"
                alt="MOVEERA Limited - Moving Business Beyond Borders"
                width={240}
                height={75}
                className="h-auto w-[190px] object-contain sm:w-[210px]"
              />
            </Link>

            <p className="mt-6 max-w-sm text-sm leading-8 text-white/60">
              {siteConfig.description}
            </p>

            <Link
              href="/request-a-quote"
              className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#D7BC8B] transition-colors hover:text-white"
            >
              Request a Quote
              <ArrowUpRight size={17} />
            </Link>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#D7BC8B]">
              Explore
            </h3>

            <ul className="mt-7 space-y-4">
              {navigationLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-2 text-sm text-white/65 transition-colors hover:text-[#D7BC8B]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}

              <li>
                <Link
                  href={trackingLink.href}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#D7BC8B] transition-colors hover:text-white"
                >
                  {trackingLink.label}
                  <ArrowUpRight size={14} />
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#D7BC8B]">
              Contact
            </h3>

            <ul className="mt-7 space-y-6">

              {/* Email */}
              {siteConfig.contact.email && (
                <li className="flex items-start gap-4">
                  <Mail
                    size={18}
                    className="mt-1 shrink-0 text-[#B99559]"
                  />

                  <div>
                    <p className="text-xs text-white/40">
                      Email
                    </p>

                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="mt-1 block break-all text-sm text-white/75 hover:text-[#D7BC8B]"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </div>
                </li>
              )}

              {/* Phone */}
              {siteConfig.contact.phone && (
                <li className="flex items-start gap-4">
                  <Phone
                    size={18}
                    className="mt-1 shrink-0 text-[#B99559]"
                  />

                  <div>
                    <p className="text-xs text-white/40">
                      Phone
                    </p>

                    <a
                      href={`tel:${siteConfig.contact.phone.replace(/[^\d+]/g, "")}`}
                      className="mt-1 block text-sm text-white/75 hover:text-[#D7BC8B]"
                    >
                      {siteConfig.contact.phone}
                    </a>
                  </div>
                </li>
              )}

              {/* Address */}
              {siteConfig.contact.address && (
                <li className="flex items-start gap-4">
                  <MapPin
                    size={18}
                    className="mt-1 shrink-0 text-[#B99559]"
                  />

                  <div>
                    <p className="text-xs text-white/40">
                      Address
                    </p>

                    <p className="mt-1 text-sm leading-7 text-white/75">
                      {siteConfig.contact.address}
                    </p>
                  </div>
                </li>
              )}

              {/* Contact Placeholder */}
              {!siteConfig.contact.email &&
                !siteConfig.contact.phone &&
                !siteConfig.contact.address && (
                  <li className="text-sm leading-7 text-white/50">
                    Contact information will be updated after confirmation.
                  </li>
                )}

            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col gap-4 border-t border-white/10 py-7 sm:flex-row sm:items-center sm:justify-between">

          {/* Copyright */}
          <p className="text-xs text-white/45">
            © {currentYear} {siteConfig.name}. All rights reserved.
          </p>

          {/* Tagline */}
          <p className="text-xs font-medium tracking-wide text-white/60">
            Moving Business Beyond Borders.
          </p>

          {/* Contact & Developer Credit */}
          <div className="flex flex-col gap-3 sm:items-end">

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#D7BC8B] transition-colors hover:text-white"
            >
              Get in Touch
              <ArrowUpRight size={14} />
            </Link>

            <p className="text-xs text-white/40">
              Developed by{" "}
              <a
                href="https://mohim-portfolio.netlify.app"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#D7BC8B] transition-colors hover:text-white"
              >
                MD Mohimul Alam
              </a>
            </p>

          </div>
        </div>

      </div>
    </footer>
  );
}
