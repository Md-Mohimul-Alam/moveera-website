
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  MoveRight,
} from "lucide-react";

export default function FinalCTA() {
  return (
    <section className="bg-[#F4F6F8] py-20 md:py-28">
      <div className="page-container">
        <div className="relative isolate overflow-hidden rounded-2xl bg-[#153B56]">
          <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
            {/* Content */}
            <div className="relative z-10 flex flex-col justify-center px-7 py-14 sm:px-12 lg:px-16 lg:py-20">
              <div className="mb-7 flex items-center gap-3">
                <span className="h-px w-9 bg-[#B99559]" />
                <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#D7BC8B]">
                  Your Next Move Starts Here
                </span>
              </div>

              <h2 className="font-heading text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl xl:text-6xl">
                Let’s Move Your
                <span className="block text-[#D7BC8B]">
                  Business Forward.
                </span>
              </h2>

              <p className="mt-7 max-w-xl text-base leading-8 text-white/75">
                From China to Bangladesh and across domestic
                destinations, let’s discuss a transportation
                arrangement that fits your business requirements.
              </p>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Link
                  href="/request-a-quote"
                  className="inline-flex min-h-14 items-center justify-center gap-3 rounded-md bg-[#B99559] px-7 py-4 text-sm font-bold text-[#153B56] transition-colors hover:bg-[#D7BC8B]"
                >
                  Request a Quote
                  <ArrowUpRight size={18} />
                </Link>

                <Link
                  href="/contact"
                  className="inline-flex min-h-14 items-center justify-center gap-3 rounded-md border border-white/30 px-7 py-4 text-sm font-semibold text-white transition-colors hover:border-[#D7BC8B] hover:bg-white/10"
                >
                  Talk to Our Team
                  <MoveRight size={18} />
                </Link>
              </div>
            </div>

            {/* Image */}
            <div className="relative min-h-[320px] lg:min-h-[570px]">
              <Image
                src="/images/gallery/international-cargo.jpg"
                alt="International cargo transportation"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#102F46]/70 via-[#102F46]/10 to-transparent lg:bg-gradient-to-r lg:from-[#153B56]/40 lg:via-transparent lg:to-transparent" />

              <div className="absolute bottom-7 left-7 right-7 rounded-lg border border-white/20 bg-[#102F46]/80 p-5 backdrop-blur-md sm:bottom-10 sm:left-10 sm:right-10">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D7BC8B]">
                  MOVEERA Limited
                </p>
                <p className="mt-2 font-heading text-xl font-semibold text-white">
                  Moving Business Beyond Borders.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
