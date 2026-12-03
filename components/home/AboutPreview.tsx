
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Globe2, PackageCheck } from "lucide-react";

export default function AboutPreview() {
  return (
    <section className="section-padding overflow-hidden bg-white">
      <div className="page-container">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Image */}
          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-brand-light">
              <Image
                src="/images/about/warehouse-operations.jpg"
                alt="Logistics and cargo handling operations"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>

            {/* Decorative accent */}
            <div className="absolute -bottom-5 -right-5 -z-10 h-32 w-32 rounded-xl bg-brand-gold/20" />
            <div className="absolute -left-4 -top-4 -z-10 h-28 w-28 rounded-xl border border-brand-gold/50" />
          </div>

          {/* Content */}
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-brand-gold" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">
                About MOVEERA
              </span>
            </div>

            <h2 className="mt-6 font-heading text-3xl font-bold leading-tight text-brand-navy sm:text-4xl lg:text-5xl">
              Connecting Businesses.
              <span className="block text-brand-gold">
                Moving Opportunities.
              </span>
            </h2>

            <p className="mt-6 text-base leading-8 text-slate-600">
              MOVEERA Limited focuses on transportation and logistics
              solutions connecting China and Bangladesh, with domestic
              door-to-door delivery services within Bangladesh.
            </p>

            <p className="mt-4 text-base leading-8 text-slate-600">
              Our goal is to make the movement of goods clearer and
              more convenient for businesses through a coordinated
              logistics experience.
            </p>

            {/* Service highlights */}
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-brand-light text-brand-navy">
                  <Globe2 size={21} />
                </div>

                <div>
                  <h3 className="font-heading text-sm font-bold text-brand-navy">
                    Cross-Border Logistics
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-slate-500">
                    China to Bangladesh transportation.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-brand-light text-brand-navy">
                  <PackageCheck size={21} />
                </div>

                <div>
                  <h3 className="font-heading text-sm font-bold text-brand-navy">
                    Domestic Delivery
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-slate-500">
                    Door-to-door delivery within Bangladesh.
                  </p>
                </div>
              </div>
            </div>

            <Link
              href="/about"
              className="mt-10 inline-flex items-center gap-3 border-b-2 border-brand-gold pb-2 text-sm font-bold text-brand-navy transition-colors hover:text-brand-gold"
            >
              Discover MOVEERA
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
