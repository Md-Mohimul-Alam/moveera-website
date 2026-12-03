
import {
  Globe2,
  Route,
  Headset,
  PackageCheck,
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
      "International transportation and domestic delivery under one service offering.",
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
    <section className="relative overflow-hidden bg-brand-navy py-20 md:py-28">
      {/* Decorative background elements */}
      <div
        className="pointer-events-none absolute -right-40 -top-40 size-[500px] rounded-full border border-white/10"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute -right-24 -top-24 size-[340px] rounded-full border border-white/10"
        aria-hidden="true"
      />

      <div className="page-container relative">
        {/* Section heading */}
        <div className="max-w-3xl">
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-brand-gold" />

            <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">
              The MOVEERA Approach
            </span>
          </div>

          <h2 className="mt-6 font-heading text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            Moving Goods with
            <span className="block text-brand-gold">
              Purpose and Direction.
            </span>
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300">
            Every business has different transportation requirements.
            MOVEERA brings its international and domestic logistics
            focus together to support the movement of goods.
          </p>
        </div>

        {/* Feature grid */}
        <div className="mt-16 grid gap-x-12 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {advantages.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.number}
                className="group border-t border-white/20 pt-7 transition-colors hover:border-brand-gold"
              >
                <div className="flex items-center justify-between">
                  <span className="font-heading text-sm font-bold tracking-widest text-brand-gold">
                    {item.number}
                  </span>

                  <div className="flex size-12 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-brand-gold transition-colors group-hover:border-brand-gold group-hover:bg-brand-gold group-hover:text-brand-navy">
                    <Icon size={23} strokeWidth={1.7} />
                  </div>
                </div>

                <h3 className="mt-8 font-heading text-xl font-bold text-white">
                  {item.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-300">
                  {item.description}
                </p>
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
