
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  MessageSquareText,
  ClipboardList,
  Boxes,
  Truck,
  CheckCircle2,
} from "lucide-react";

export const metadata: Metadata = {
  title: "How It Works",
  description:
    "Learn how MOVEERA coordinates transportation from origin to destination.",
};

const steps = [
  {
    number: "01",
    title: "Share Your Requirements",
    description:
      "Tell us about your shipment, product details, origin, destination, and transportation requirements.",
    icon: MessageSquareText,
    details: [
      "Share your origin and destination",
      "Describe the goods you need to transport",
      "Provide estimated weight or volume if available",
    ],
  },
  {
    number: "02",
    title: "Discuss the Details",
    description:
      "Our team reviews your information and discusses the transportation arrangements suitable for your requirements.",
    icon: ClipboardList,
    details: [
      "Review shipment information",
      "Discuss available transportation arrangements",
      "Confirm the relevant requirements",
    ],
  },
  {
    number: "03",
    title: "Coordinate Transportation",
    description:
      "Once arrangements are agreed, transportation coordination proceeds according to the confirmed requirements.",
    icon: Boxes,
    details: [
      "Coordinate the agreed arrangements",
      "Communicate relevant shipment details",
      "Keep the process aligned with the agreed plan",
    ],
  },
  {
    number: "04",
    title: "Delivery to Destination",
    description:
      "Delivery is coordinated to the agreed destination in accordance with the confirmed transportation arrangements.",
    icon: Truck,
    details: [
      "Coordinate destination delivery",
      "Follow the agreed delivery arrangements",
      "Complete the transportation process",
    ],
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#153B56] py-24 text-white md:py-32">
        <div className="page-container relative z-10">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.25em] text-[#B99559]">
            Our Process
          </p>
          <h1 className="max-w-3xl font-heading text-4xl font-bold leading-tight md:text-6xl">
            A Clear Process.
            <span className="block text-[#B99559]">
              A Connected Journey.
            </span>
          </h1>
          <p className="mt-7 max-w-2xl text-base leading-8 text-white/75 md:text-lg">
            From your first inquiry to destination delivery, understand
            how MOVEERA approaches transportation coordination.
          </p>
        </div>
        <div className="absolute -right-24 -top-24 size-96 rounded-full border border-white/10" />
        <div className="absolute -right-12 -top-12 size-72 rounded-full border border-[#B99559]/20" />
      </section>

      <section className="section-padding bg-white">
        <div className="page-container">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B99559]">
              How We Work
            </p>
            <h2 className="mt-4 font-heading text-3xl font-bold text-[#153B56] md:text-4xl">
              Four Steps from Inquiry to Delivery
            </h2>
            <p className="mt-5 leading-8 text-slate-600">
              Every shipment has different requirements. We begin by
              understanding yours and discussing the appropriate arrangements.
            </p>
          </div>

          <div className="mx-auto mt-16 max-w-4xl">
            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <article
                  key={step.number}
                  className="relative grid gap-6 border-b border-slate-200 py-10 first:pt-0 last:border-0 md:grid-cols-[100px_1fr] md:gap-10"
                >
                  <div className="flex items-center gap-4 md:block">
                    <div className="flex size-16 items-center justify-center rounded-xl bg-[#153B56] text-[#B99559]">
                      <Icon size={28} strokeWidth={1.7} />
                    </div>
                    <span className="font-heading text-sm font-extrabold tracking-widest text-[#B99559] md:mt-4 md:block">
                      STEP {step.number}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-heading text-2xl font-bold text-[#153B56]">
                      {step.title}
                    </h3>
                    <p className="mt-4 leading-8 text-slate-600">
                      {step.description}
                    </p>

                    <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                      {step.details.map((detail) => (
                        <li
                          key={detail}
                          className="flex items-start gap-3 text-sm text-slate-600"
                        >
                          <CheckCircle2
                            size={17}
                            className="mt-0.5 shrink-0 text-[#B99559]"
                          />
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {index !== steps.length - 1 && (
                    <div className="absolute bottom-0 left-8 hidden h-5 w-px bg-[#B99559]/40 md:block" />
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#F4F6F8] py-20">
        <div className="page-container flex flex-col items-center justify-between gap-8 md:flex-row">
          <div>
            <h2 className="font-heading text-2xl font-bold text-[#153B56] md:text-3xl">
              Have a shipment to discuss?
            </h2>
            <p className="mt-3 text-slate-600">
              Tell us what you need to move.
            </p>
          </div>

          <Link
            href="/request-a-quote"
            className="inline-flex items-center gap-3 rounded-md bg-[#153B56] px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#204e6d]"
          >
            Request a Quote
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
