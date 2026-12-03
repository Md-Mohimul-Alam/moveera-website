
import Link from "next/link";
import Image from "next/image";
import {
  ArrowDown,
  ArrowUpRight,
  MoveRight,
  Globe2,
} from "lucide-react";

import { primaryCTA } from "@/config/site";

export default function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden bg-[#102F46] text-white">
      {/* Background texture and decoration */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute -left-48 top-20 size-[480px] rounded-full border border-white/[0.06]"
        aria-hidden="true"
      />

      <div className="page-container relative">
        <div className="grid min-h-[720px] items-center gap-12 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:py-20">

          {/* Left: Editorial content */}
          <div className="relative z-20 max-w-2xl">
            {/* Eyebrow */}
            <div className="mb-9 flex items-center gap-4">
              <span className="h-px w-12 bg-brand-gold" />

              <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#D7BC8B] sm:text-xs">
                MOVEERA LIMITED
              </span>

              <span className="rounded-full border border-white/15 px-3 py-1 text-[9px] font-semibold uppercase tracking-wider text-white/55">
                Transportation
              </span>
            </div>

            {/* Main headline */}
            <h1 className="font-heading text-[clamp(3.5rem,7vw,6.8rem)] font-extrabold leading-[0.91] tracking-[-0.065em]">
              Moving
              <span className="block">Business</span>

              <span className="relative mt-2 block text-[#C4A36A]">
                Beyond
                <span
                  className="absolute -bottom-2 left-1 h-[3px] w-24 bg-[#C4A36A]"
                  aria-hidden="true"
                />
              </span>

              <span className="mt-2 block">Borders<span className="text-[#C4A36A]">.</span></span>
            </h1>

            {/* Description */}
            <p className="mt-10 max-w-lg border-l-2 border-brand-gold/70 pl-5 text-sm leading-8 text-slate-300 sm:text-base">
              Connecting China and Bangladesh through transportation
              solutions, with domestic door-to-door delivery to support
              the movement of goods.
            </p>

            {/* Actions */}
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Link
                href={primaryCTA.href}
                className="group inline-flex min-h-14 items-center justify-center gap-5 bg-brand-gold px-7 py-4 text-sm font-bold text-brand-navy transition-all duration-300 hover:bg-white"
              >
                Request a Quote

                <span className="flex size-7 items-center justify-center rounded-full bg-brand-navy/10 transition-transform duration-300 group-hover:translate-x-1">
                  <ArrowUpRight size={17} />
                </span>
              </Link>

              <Link
                href="/services"
                className="group inline-flex min-h-14 items-center justify-center gap-4 border border-white/25 px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:border-brand-gold hover:bg-white/[0.06]"
              >
                Explore Our Services
                <MoveRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </div>

            {/* Route identity */}
            <div className="mt-16 border-t border-white/15 pt-7">
              <div className="flex flex-wrap items-center gap-x-8 gap-y-5">
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-white/40">
                    Origin
                  </p>
                  <p className="mt-2 font-heading text-xl font-bold">
                    China
                  </p>
                </div>

                <div className="flex items-center gap-3 text-brand-gold">
                  <span className="h-px w-8 bg-brand-gold/60" />
                  <Globe2 size={23} strokeWidth={1.5} />
                  <span className="h-px w-8 bg-brand-gold/60" />
                </div>

                <div>
                  <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-white/40">
                    Destination
                  </p>
                  <p className="mt-2 font-heading text-xl font-bold">
                    Bangladesh
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Visual composition */}
          <div className="relative mx-auto w-full max-w-[620px] lg:ml-auto">

            {/* Image frame */}
            <div className="relative aspect-[4/5] max-h-[680px] overflow-hidden rounded-tl-[150px] rounded-br-[90px] bg-[#1D4A65]">
              <Image
                src="/images/hero/cargo-port.jpg"
                alt="Cargo containers and international shipping port"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover object-center"
              />

              {/* Cinematic overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#102F46]/90 via-[#102F46]/10 to-[#102F46]/20" />

              <div className="absolute inset-0 bg-gradient-to-r from-[#102F46]/20 to-transparent" />

              {/* Image caption */}
              <div className="absolute bottom-9 left-8 right-8 sm:bottom-12 sm:left-10">
                <div className="flex items-center gap-3">
                  <span className="h-px w-8 bg-brand-gold" />
                  <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#D7BC8B]">
                    Connected by Purpose
                  </p>
                </div>

                <p className="mt-4 max-w-sm font-heading text-3xl font-bold leading-tight text-white sm:text-4xl">
                  Every Journey Begins with a Connection.
                </p>
              </div>

              {/* Vertical image label */}
              <div className="absolute right-5 top-1/2 hidden -translate-y-1/2 rotate-90 origin-right md:block">
                <span className="text-[9px] font-semibold uppercase tracking-[0.3em] text-white/65">
                  International Transportation
                </span>
              </div>
            </div>

            {/* Floating route card */}
            <div className="absolute -bottom-8 -left-4 z-20 w-[245px] border border-slate-200/80 bg-white p-6 text-brand-navy shadow-2xl sm:-left-12 sm:w-[275px] sm:p-7">
              <div className="flex items-center justify-between">
                <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-brand-gold">
                  Our Connection
                </p>

                <Globe2 size={18} className="text-brand-gold" />
              </div>

              <div className="mt-5 flex items-center justify-between">
                <span className="font-heading text-lg font-extrabold">
                  CN
                </span>

                <div className="mx-3 flex flex-1 items-center gap-1">
                  <span className="h-px flex-1 bg-brand-gold" />
                  <MoveRight size={16} className="shrink-0 text-brand-gold" />
                </div>

                <span className="font-heading text-lg font-extrabold">
                  BD
                </span>
              </div>

              <div className="mt-2 flex justify-between text-[10px] font-medium text-slate-500">
                <span>China</span>
                <span>Bangladesh</span>
              </div>

              <div className="mt-5 border-t border-slate-100 pt-4">
                <p className="text-xs leading-5 text-slate-500">
                  International transportation and domestic delivery solutions.
                </p>
              </div>
            </div>

            {/* Decorative gold frame */}
            <div
              className="pointer-events-none absolute -right-5 -top-5 -z-10 size-32 border-r border-t border-brand-gold/60"
              aria-hidden="true"
            />

            <div
              className="pointer-events-none absolute -bottom-12 right-8 -z-10 size-36 rounded-full border border-brand-gold/20"
              aria-hidden="true"
            />

            {/* Side index */}
            <div className="absolute -right-2 top-8 hidden translate-x-full lg:block">
              <span className="text-[10px] font-bold tracking-[0.25em] text-white/35">
                01 / MOVEERA
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom discovery strip */}
      <div className="relative border-t border-white/10">
        <div className="page-container flex flex-col justify-between gap-4 py-5 sm:flex-row sm:items-center">
          <p className="text-[9px] font-semibold uppercase tracking-[0.25em] text-white/45">
            Moving Business Beyond Borders
          </p>

          <Link
            href="#homepage-introduction"
            className="group inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.15em] text-[#D7BC8B] transition-colors hover:text-white"
          >
            Discover MOVEERA

            <span className="flex size-7 items-center justify-center rounded-full border border-brand-gold/40 transition-all group-hover:border-brand-gold group-hover:bg-brand-gold group-hover:text-brand-navy">
              <ArrowDown size={14} />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
