import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Globe2,
  PackageCheck,
} from "lucide-react";

const services = [
  {
    number: "01",
    title: "China to Bangladesh",
    subtitle: "Cross-Border Transportation",
    description:
      "Transportation solutions connecting businesses in China and Bangladesh, helping move goods across international borders.",
    image: "/images/gallery/international-cargo.jpg",
    alt: "International cargo transportation at a shipping port",
    icon: Globe2,
    features: [
      "China to Bangladesh cargo movement",
      "Cross-border transportation coordination",
      "Business-focused logistics support",
    ],
  },
  {
    number: "02",
    title: "Domestic Delivery",
    subtitle: "Door-to-Door Transportation",
    description:
      "Domestic transportation solutions designed to move goods from their collection point to the intended destination within Bangladesh.",
    image: "/images/gallery/domestic-transport.jpg",
    alt: "Heavy goods truck transporting cargo on a highway",
    icon: PackageCheck,
    features: [
      "Door-to-door delivery within Bangladesh",
      "Domestic goods transportation",
      "Convenient delivery coordination",
    ],
  },
];

export default function ServicesSection() {
  return (
    <section className="overflow-hidden bg-brand-light py-24 md:py-32">
      <div className="page-container">
        {/* Section heading */}
        <div className="grid gap-8 lg:grid-cols-[1fr_0.7fr] lg:items-end">
          <div>
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-10 bg-brand-gold" />

              <span className="text-xs font-bold uppercase tracking-[0.22em] text-brand-gold">
                What We Do
              </span>
            </div>

            <h2 className="max-w-2xl font-heading text-3xl font-bold leading-tight text-brand-navy sm:text-4xl lg:text-5xl">
              Logistics Solutions
              <span className="block text-brand-gold">
                Built Around Your Business.
              </span>
            </h2>
          </div>

          <p className="max-w-xl text-base leading-8 text-slate-600 lg:pb-2">
            From cross-border transportation between China and Bangladesh
            to domestic door-to-door delivery, MOVEERA helps businesses
            coordinate the movement of goods with clarity and care.
          </p>
        </div>

        {/* Service panels */}
        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article
                key={service.number}
                className="group overflow-hidden border border-slate-200 bg-white transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-brand-navy/10"
              >
                {/* Image */}
                <div className="relative aspect-[16/9] overflow-hidden bg-slate-200">
                  <Image
                    src={service.image}
                    alt={service.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#102F46]/80 via-[#102F46]/10 to-transparent" />

                  <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D7BC8B]">
                        {service.subtitle}
                      </p>

                      <h3 className="mt-2 font-heading text-2xl font-bold text-white sm:text-3xl">
                        {service.title}
                      </h3>
                    </div>

                    <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[#B99559] text-[#153B56]">
                      <Icon size={23} strokeWidth={1.8} />
                    </div>
                  </div>

                  <span className="absolute right-6 top-5 font-heading text-5xl font-extrabold text-white/30">
                    {service.number}
                  </span>
                </div>

                {/* Content */}
                <div className="p-7 md:p-9">
                  <p className="max-w-xl text-sm leading-7 text-slate-600 md:text-base">
                    {service.description}
                  </p>

                  <ul className="mt-7 grid gap-4 sm:grid-cols-2">
                    {service.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm leading-6 text-slate-600"
                      >
                        <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-gold/15 text-brand-navy">
                          <ArrowRight size={12} />
                        </span>

                        {feature}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-9 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-6">
                    <Link
                      href="/services"
                      className="inline-flex items-center gap-3 text-sm font-bold text-brand-navy transition-colors hover:text-brand-gold"
                    >
                      Explore Services
                      <ArrowUpRight size={17} />
                    </Link>

                    <span className="h-px w-16 bg-brand-gold transition-all duration-300 group-hover:w-28" />
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 flex flex-col items-center justify-between gap-6 border-t border-slate-200 pt-9 sm:flex-row">
          <p className="max-w-lg text-sm leading-7 text-slate-600">
            Have a transportation requirement? Tell us about your shipment
            and discuss the available arrangements.
          </p>

          <Link
            href="/request-a-quote"
            className="inline-flex min-h-14 shrink-0 items-center gap-3 rounded-md bg-brand-navy px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#204e6d]"
          >
            Discuss Your Requirements
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}