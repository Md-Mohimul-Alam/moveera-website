
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  ClipboardList,
  MessageSquareText,
  Boxes,
  Truck,
} from "lucide-react";

const processSteps = [
  {
    number: "01",
    title: "Share Your Requirements",
    description:
      "Tell us about your shipment, transportation needs, origin and destination.",
    icon: MessageSquareText,
    label: "YOUR ENQUIRY",
  },
  {
    number: "02",
    title: "Discuss the Details",
    description:
      "Our team can review your requirements and discuss the appropriate transportation arrangements.",
    icon: ClipboardList,
    label: "REQUIREMENTS",
  },
  {
    number: "03",
    title: "Coordinate Transportation",
    description:
      "Transportation arrangements are coordinated according to the agreed requirements.",
    icon: Boxes,
    label: "COORDINATION",
  },
  {
    number: "04",
    title: "Delivery to Destination",
    description:
      "Delivery is coordinated to the agreed destination according to the confirmed arrangements.",
    icon: Truck,
    label: "DESTINATION",
  },
];

export default function ProcessSection() {
  return (
    <section className="relative overflow-hidden bg-white py-24 md:py-32">
      <div className="page-container">
        {/* Editorial heading */}
        <div className="grid gap-8 lg:grid-cols-[1fr_0.75fr] lg:items-end">
          <div>
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-10 bg-brand-gold" />
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-brand-gold">
                How It Works
              </span>
            </div>

            <h2 className="max-w-2xl font-heading text-3xl font-bold leading-tight text-brand-navy sm:text-4xl lg:text-5xl">
              From First Conversation
              <span className="block text-brand-gold">
                to Final Destination.
              </span>
            </h2>
          </div>

          <p className="max-w-xl text-base leading-8 text-slate-600 lg:pb-2">
            Every shipment starts with understanding your requirements.
            MOVEERA works with you to discuss and coordinate the
            transportation arrangements from origin to destination.
          </p>
        </div>

        {/* Process timeline */}
        <div className="relative mt-20">
          {/* Desktop connecting line */}
          <div
            className="absolute left-[12.5%] right-[12.5%] top-[35px] hidden h-px bg-brand-gold/40 lg:block"
            aria-hidden="true"
          />

          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {processSteps.map((step) => {
              const Icon = step.icon;

              return (
                <article key={step.number} className="group relative">
                  {/* Step header */}
                  <div className="flex items-center justify-between lg:justify-start">
                    <span className="font-heading text-5xl font-extrabold tracking-tight text-slate-100 transition-colors duration-300 group-hover:text-brand-gold/30">
                      {step.number}
                    </span>

                    <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400 lg:hidden">
                      {step.label}
                    </span>
                  </div>

                  {/* Icon marker */}
                  <div className="relative z-10 mt-4 flex size-[70px] items-center justify-center rounded-2xl border border-brand-gold/40 bg-white text-brand-navy shadow-sm transition-all duration-300 group-hover:border-brand-navy group-hover:bg-brand-navy group-hover:text-brand-gold group-hover:shadow-lg lg:mt-0">
                    <Icon size={27} strokeWidth={1.6} />
                  </div>

                  <p className="mt-7 hidden text-[10px] font-bold uppercase tracking-[0.18em] text-brand-gold lg:block">
                    {step.label}
                  </p>

                  <h3 className="mt-4 max-w-xs font-heading text-xl font-bold leading-snug text-brand-navy">
                    {step.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-slate-600">
                    {step.description}
                  </p>

                  {/* Step number accent */}
                  <div className="mt-7 h-1 w-10 bg-brand-gold transition-all duration-300 group-hover:w-20" />
                </article>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA panel */}
        <div className="relative mt-24 overflow-hidden rounded-2xl bg-brand-light p-8 md:p-12">
          <div
            className="pointer-events-none absolute -right-16 -top-28 size-72 rounded-full border border-brand-navy/10"
            aria-hidden="true"
          />

          <div
            className="pointer-events-none absolute -right-8 -top-20 size-52 rounded-full border border-brand-navy/10"
            aria-hidden="true"
          />

          <div className="relative flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-xl">
              <div className="mb-4 flex items-center gap-3">
                <span className="h-px w-8 bg-brand-gold" />
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-gold">
                  Start Your Journey
                </span>
              </div>

              <h3 className="font-heading text-2xl font-bold text-brand-navy md:text-3xl">
                Have a shipment in mind?
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                Share your transportation requirements and start a
                conversation with the MOVEERA team.
              </p>
            </div>

            <Link
              href="/request-a-quote"
              className="inline-flex min-h-14 shrink-0 items-center justify-center gap-3 rounded-md bg-brand-navy px-7 py-4 text-sm font-bold text-white transition-all duration-300 hover:bg-[#204e6d]"
            >
              Request a Quote
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>

        {/* Process disclaimer */}
        <div className="mt-6 flex items-center justify-center gap-2 text-center text-xs leading-6 text-slate-400">
          <ClipboardList size={14} className="shrink-0" />
          <span>
            Process overview; specific arrangements are confirmed with the
            customer.
          </span>
        </div>
      </div>
    </section>
  );
}
