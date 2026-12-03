
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Globe2 } from "lucide-react";

import { primaryCTA } from "@/config/site";

export default function HeroSection() {
  return (
    <section className="relative isolate flex min-h-[650px] items-center overflow-hidden bg-brand-navy md:min-h-[720px]">
      {/* Background image and overlays */}
      <div
        className="absolute inset-0 -z-20 bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/hero/cargo-port.jpg')",
        }}
        aria-hidden="true"
      />

      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#102f46]/95 via-[#153b56]/85 to-[#153b56]/45" />

      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#102f46]/50 via-transparent to-transparent" />

      {/* Decorative grid */}
      <div
        className="absolute inset-0 -z-10 opacity-[0.08]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
        aria-hidden="true"
      />

      <div className="page-container w-full py-24 md:py-32">
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-sm">
            <Globe2 size={16} className="text-brand-gold" />

            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-white/90">
              Connecting China & Bangladesh
            </span>
          </div>

          {/* Main heading */}
          <h1 className="font-heading text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
            Moving Business
            <span className="block text-brand-gold">
              Beyond Borders.
            </span>
          </h1>

          {/* Description */}
          <p className="mt-7 max-w-2xl text-base leading-8 text-slate-200 sm:text-lg md:text-xl">
            Connecting businesses across borders with logistics and
            transportation solutions between China and Bangladesh,
            supported by domestic door-to-door delivery.
          </p>

          {/* CTA buttons */}
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link
              href={primaryCTA.href}
              className="inline-flex min-h-14 items-center justify-center gap-3 rounded-md bg-brand-gold px-7 py-4 text-sm font-bold text-brand-navy transition-all hover:-translate-y-0.5 hover:bg-[#c5a66f]"
            >
              Request a Quote
              <ArrowUpRight size={19} />
            </Link>

            <Link
              href="/services"
              className="inline-flex min-h-14 items-center justify-center gap-3 rounded-md border border-white/40 bg-white/5 px-7 py-4 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:border-brand-gold hover:bg-white/10"
            >
              Explore Our Services
              <ArrowRight size={18} />
            </Link>
          </div>

          {/* Brand signature */}
          <div className="mt-16 flex items-center gap-4">
            <span className="h-px w-12 bg-brand-gold" />

            <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/70">
              MOVEERA Limited
            </p>
          </div>
        </div>
      </div>

      {/* Bottom accent */}
      <div className="absolute bottom-0 left-0 h-1 w-1/3 bg-brand-gold" />
    </section>
  );
}
