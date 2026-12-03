
import Link from "next/link";
import {
  ArrowRight,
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
  },
  {
    number: "02",
    title: "Discuss the Details",
    description:
      "Our team can review your requirements and discuss the appropriate transportation arrangements.",
    icon: ClipboardList,
  },
  {
    number: "03",
    title: "Coordinate Transportation",
    description:
      "The transportation arrangements are coordinated according to the agreed requirements.",
    icon: Boxes,
  },
  {
    number: "04",
    title: "Delivery to Destination",
    description:
      "Delivery is coordinated to the agreed destination according to the confirmed transportation arrangements.",
    icon: Truck,
  },
];

export default function ProcessSection() {
  return (
    <section className="section-padding overflow-hidden bg-white">
      <div className="page-container">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-brand-gold" />

            <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">
              How It Works
            </span>

            <span className="h-px w-10 bg-brand-gold" />
          </div>

          <h2 className="font-heading text-3xl font-bold leading-tight text-brand-navy sm:text-4xl lg:text-5xl">
            A Clearer Way to
            <span className="block text-brand-gold">
              Move Your Goods
            </span>
          </h2>

          <p className="mt-6 text-base leading-8 text-slate-600">
            Start with your transportation requirements. MOVEERA
            will help discuss the arrangements for moving your goods
            from origin to destination.
          </p>
        </div>

        {/* Process Timeline */}
        <div className="relative mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
          {/* Connecting Line on Desktop */}
          <div
            className="absolute left-[12%] right-[12%] top-7 hidden h-px bg-brand-gold/40 lg:block"
            aria-hidden="true"
          />

          {processSteps.map((step) => {
            const Icon = step.icon;

            return (
              <article key={step.number} className="relative">
                <div className="flex items-center gap-4 lg:flex-col lg:items-start">
                  <div className="relative z-10 flex size-14 shrink-0 items-center justify-center rounded-xl border border-brand-gold/40 bg-white text-brand-navy shadow-sm transition-colors hover:bg-brand-navy hover:text-brand-gold">
                    <Icon size={24} strokeWidth={1.7} />
                  </div>

                  <span className="font-heading text-sm font-extrabold tracking-widest text-brand-gold">
                    STEP {step.number}
                  </span>
                </div>

                <h3 className="mt-6 font-heading text-xl font-bold text-brand-navy">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {step.description}
                </p>
              </article>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-16 flex flex-col items-center justify-between gap-6 rounded-xl bg-brand-light p-8 md:flex-row md:px-10">
          <div>
            <h3 className="font-heading text-xl font-bold text-brand-navy md:text-2xl">
              Have a shipment in mind?
            </h3>

            <p className="mt-2 text-sm leading-7 text-slate-600">
              Share your requirements with the MOVEERA team.
            </p>
          </div>

          <Link
            href="/request-a-quote"
            className="inline-flex shrink-0 items-center justify-center gap-3 rounded-md bg-brand-navy px-6 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#204e6d]"
          >
            Request a Quote
            <ArrowRight size={18} />
          </Link>
        </div>

        {/* Process Disclaimer */}
        <div className="mt-5 flex items-center justify-center gap-2 text-xs text-slate-400">
          <ClipboardList size={14} />

          <span>
            Process overview; specific arrangements are confirmed with the customer.
          </span>
        </div>
      </div>
    </section>
  );
}
