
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
    <section className="section-padding bg-brand-light">
      <div className="page-container">
        {/* Section Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-brand-gold" />

            <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">
              What We Do
            </span>

            <span className="h-px w-10 bg-brand-gold" />
          </div>

          <h2 className="font-heading text-3xl font-bold leading-tight text-brand-navy sm:text-4xl lg:text-5xl">
            Logistics Solutions
            <span className="block text-brand-gold">
              Built Around Your Business
            </span>
          </h2>

          <p className="mt-6 text-base leading-8 text-slate-600">
            From cross-border transportation between China and Bangladesh
            to domestic door-to-door delivery, MOVEERA helps businesses
            coordinate the movement of goods with clarity and care.
          </p>
        </div>

        {/* Service Cards */}
        <div className="mt-14 grid gap-7 lg:grid-cols-2">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article
                key={service.number}
                className="group relative overflow-hidden rounded-xl border border-slate-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brand-gold/60 hover:shadow-xl hover:shadow-brand-navy/5 md:p-10"
              >
                {/* Decorative Number */}
                <span className="absolute right-7 top-5 font-heading text-6xl font-extrabold text-slate-100 transition-colors group-hover:text-brand-gold/10">
                  {service.number}
                </span>

                {/* Icon */}
                <div className="relative flex size-14 items-center justify-center rounded-xl bg-brand-navy text-brand-gold transition-colors group-hover:bg-brand-gold group-hover:text-brand-navy">
                  <Icon size={27} strokeWidth={1.8} />
                </div>

                {/* Content */}
                <div className="relative mt-8">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-gold">
                    {service.subtitle}
                  </p>

                  <h3 className="mt-3 font-heading text-2xl font-bold text-brand-navy md:text-3xl">
                    {service.title}
                  </h3>

                  <p className="mt-5 max-w-xl text-sm leading-7 text-slate-600 md:text-base">
                    {service.description}
                  </p>

                  {/* Features */}
                  <ul className="mt-7 space-y-4">
                    {service.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm text-slate-600"
                      >
                        <span className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-gold/15 text-brand-navy">
                          <ArrowRight size={12} />
                        </span>

                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* Service Link */}
                  <Link
                    href="/services"
                    className="mt-9 inline-flex items-center gap-3 border-b-2 border-brand-gold pb-2 text-sm font-bold text-brand-navy transition-colors hover:text-brand-gold"
                  >
                    Explore Services
                    <ArrowUpRight size={17} />
                  </Link>
                </div>

                {/* Bottom Accent */}
                <div className="absolute bottom-0 left-0 h-1 w-0 bg-brand-gold transition-all duration-300 group-hover:w-full" />
              </article>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <Link
            href="/request-a-quote"
            className="inline-flex items-center gap-3 rounded-md bg-brand-navy px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#204e6d]"
          >
            Discuss Your Requirements
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
