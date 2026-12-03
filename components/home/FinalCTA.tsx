
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  MessageCircle,
  MoveRight,
} from "lucide-react";

export default function FinalCTA() {
  return (
    <section className="relative isolate overflow-hidden bg-[#153B56] py-20 md:py-24">
      {/* Background Decorations */}
      <div
        className="pointer-events-none absolute -right-32 -top-40 size-[450px] rounded-full border border-white/10"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute -right-20 -top-28 size-[320px] rounded-full border border-white/10"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute -bottom-40 -left-20 size-[350px] rounded-full bg-[#B99559]/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="page-container relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_auto]">
          {/* Main Content */}
          <div className="max-w-3xl">
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-10 bg-[#B99559]" />

              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D7BC8B]">
                Let's Move Forward
              </span>
            </div>

            <h2 className="font-heading text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
              Ready to Move Your Business
              <span className="block text-[#D7BC8B]">
                Beyond Borders?
              </span>
            </h2>

            <p className="mt-6 max-w-2xl text-base leading-8 text-white/75">
              Whether you need transportation from China to Bangladesh
              or domestic delivery within Bangladesh, start a conversation
              with MOVEERA about your requirements.
            </p>

            {/* CTA Buttons */}
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/request-a-quote"
                className="inline-flex items-center justify-center gap-3 rounded-md bg-[#B99559] px-7 py-4 text-sm font-bold text-[#153B56] transition-all duration-300 hover:bg-[#D7BC8B]"
              >
                Request a Quote
                <ArrowRight size={18} />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-3 rounded-md border border-white/30 px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:border-[#B99559] hover:bg-white/10"
              >
                Contact Our Team
                <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>

          {/* Supporting Card */}
          <div className="w-full max-w-sm rounded-xl border border-white/15 bg-white/5 p-7 backdrop-blur-sm lg:justify-self-end">
            <div className="flex size-12 items-center justify-center rounded-xl bg-[#B99559] text-[#153B56]">
              <MessageCircle size={24} />
            </div>

            <h3 className="mt-6 font-heading text-xl font-bold text-white">
              Let's Discuss Your Shipment
            </h3>

            <p className="mt-3 text-sm leading-7 text-white/65">
              Tell us what you need to transport. Our team can discuss
              the requirements and possible arrangements with you.
            </p>

            <Link
              href="/request-a-quote"
              className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#D7BC8B] transition-colors hover:text-white"
            >
              Get Started
              <MoveRight size={18} />
            </Link>
          </div>
        </div>

        {/* Bottom Brand Line */}
        <div className="mt-16 border-t border-white/15 pt-7">
          <p className="text-center font-heading text-sm font-semibold tracking-wide text-white/65 md:text-base">
            MOVEERA Limited
            <span className="mx-3 text-[#B99559]">•</span>
            <span className="text-[#D7BC8B]">
              Moving Business Beyond Borders.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
