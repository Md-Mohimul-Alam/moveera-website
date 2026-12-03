import {
  Globe2,
  Route,
  Headset,
  PackageCheck,
  ArrowUpRight,
} from "lucide-react";

const advantages = [
  {
    number: "01",
    title: "Cross-Border Focus",
    description:
      "A business focus on transportation connecting China and Bangladesh.",
    icon: Globe2,
  },
  {
    number: "02",
    title: "Connected Logistics",
    description:
      "International transportation and domestic delivery brought together through one service offering.",
    icon: Route,
  },
  {
    number: "03",
    title: "Business-Oriented Approach",
    description:
      "Logistics coordination shaped around the transportation requirements of businesses.",
    icon: Headset,
  },
  {
    number: "04",
    title: "Door-to-Door Delivery",
    description:
      "Domestic delivery solutions designed to connect collection points with destinations across Bangladesh.",
    icon: PackageCheck,
  },
];

export default function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden bg-brand-navy py-24 text-white md:py-32">
      {/* Background decoration */}
      <div
        className="pointer-events-none absolute -right-40 -top-40 size-[500px] rounded-full border border-white/10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 -top-24 size-[340px] rounded-full border border-white/10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-48 -left-32 size-[450px] rounded-full bg-brand-gold/5 blur-3xl"
        aria-hidden="true"
      />

      <div className="page-container relative">
        {/* Heading */}
        <div className="grid gap-10 lg:grid-cols-[1fr_0.7fr] lg:items-end">
          <div>
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-10 bg-brand-gold" />
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-brand-gold">
                The MOVEERA Approach
              </span>
            </div>

            <h2 className="max-w-3xl font-heading text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
              Moving Goods with
              <span className="block text-brand-gold">
                Purpose and Direction.
              </span>
            </h2>
          </div>

          <p className="max-w-xl text-base leading-8 text-slate-300 lg:pb-2">
            Every business has different transportation requirements.
            MOVEERA brings its international and domestic logistics focus
            together to support the movement of goods.
          </p>
        </div>

        {/* Advantages */}
        <div className="mt-20 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {advantages.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.number}
                className="group border-t border-white/20 pt-7 transition-colors duration-300 hover:border-brand-gold"
              >
                <div className="flex items-center justify-between">
                  <span className="font-heading text-sm font-bold tracking-[0.2em] text-brand-gold">
                    {item.number}
                  </span>

                  <div className="flex size-12 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-brand-gold transition-all duration-300 group-hover:border-brand-gold group-hover:bg-brand-gold group-hover:text-brand-navy">
                    <Icon size={23} strokeWidth={1.7} />
                  </div>
                </div>

                <h3 className="mt-8 font-heading text-xl font-bold text-white">
                  {item.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-300">
                  {item.description}
                </p>

                <div className="mt-7 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-gold opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  MOVEERA
                  <ArrowUpRight size={15} />
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Bottom accent */}
      <div className="absolute bottom-0 left-0 h-1 w-1/3 bg-brand-gold" />
    </section>
  );
}