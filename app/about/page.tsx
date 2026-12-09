
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  ArrowUpRight,
  Globe2,
  Handshake,
  PackageCheck,
  Target,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about MOVEERA Limited and its focus on China–Bangladesh transportation and domestic delivery solutions.",
};

const businessFocus = [
  {
    icon: Globe2,
    title: "Cross-Border Transportation",
    description:
      "Connecting businesses in China and Bangladesh through coordinated international goods transportation.",
  },
  {
    icon: PackageCheck,
    title: "Domestic Delivery",
    description:
      "Supporting the movement of goods between collection points and destinations within Bangladesh.",
  },
  {
    icon: Handshake,
    title: "Business-Focused Service",
    description:
      "Understanding each customer's transportation requirements and discussing suitable arrangements.",
  },
];

const principles = [
  {
    number: "01",
    title: "Clear Communication",
    description:
      "Keeping transportation requirements and arrangements clear through direct communication.",
  },
  {
    number: "02",
    title: "Practical Coordination",
    description:
      "Considering shipment requirements, origin and destination when discussing transportation arrangements.",
  },
  {
    number: "03",
    title: "Customer Focus",
    description:
      "Approaching each inquiry with attention to the customer's specific business and delivery needs.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="relative isolate flex min-h-[440px] items-center overflow-hidden bg-[#153B56]">
        <div className="absolute inset-0 -z-10">
          <Image
            src="/images/gallery/warehouse-operations.jpg"
            alt="Logistics warehouse and cargo handling"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#102B3D] via-[#153B56]/90 to-[#153B56]/55" />
        </div>

        <div className="page-container py-24">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#D7BC8B]">
              About MOVEERA
            </p>

            <h1 className="mt-5 font-heading text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              Moving Business
              <span className="block text-[#D7BC8B]">
                Beyond Borders.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-white/75 md:text-lg">
              Transportation solutions connecting China and Bangladesh,
              alongside domestic door-to-door delivery within Bangladesh.
            </p>

            <Link
              href="/request-a-quote"
              className="mt-9 inline-flex items-center gap-3 rounded-md bg-[#B99559] px-7 py-4 text-sm font-bold text-[#153B56] transition-colors hover:bg-[#D7BC8B]"
            >
              Discuss Your Requirements
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Company Introduction */}
      <section className="section-padding overflow-hidden bg-white">
        <div className="page-container grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="relative">
            <div className="relative min-h-[380px] overflow-hidden rounded-xl sm:min-h-[480px]">
              <Image
                src="/images/gallery/warehouse-operations.jpg"
                alt="Warehouse cargo handling and logistics operations"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div className="absolute -bottom-5 -right-4 hidden rounded-xl border border-[#B99559]/30 bg-white p-6 shadow-xl sm:block">
              <p className="font-heading text-lg font-bold text-[#153B56]">
                MOVEERA Limited
              </p>
              <p className="mt-1 text-xs font-medium tracking-wide text-[#B99559]">
                Moving Business Beyond Borders.
              </p>
            </div>
          </div>

          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#B99559]">
              Who We Are
            </p>

            <h2 className="mt-4 font-heading text-3xl font-bold leading-tight text-[#153B56] sm:text-4xl">
              Connecting Markets Through Transportation
            </h2>

            <div className="mt-6 space-y-5 text-base leading-8 text-slate-600">
              <p>
                MOVEERA Limited focuses on transportation and logistics
                solutions that support the movement of goods between
                China and Bangladesh, as well as delivery within
                Bangladesh.
              </p>

              <p>
                We understand that every shipment has its own requirements.
                Origin, destination, cargo details and delivery expectations
                all matter when considering a transportation arrangement.
              </p>

              <p>
                Our approach begins with understanding those requirements
                and discussing suitable arrangements to help businesses
                move their goods.
              </p>
            </div>

            <Link
              href="/services"
              className="mt-8 inline-flex items-center gap-3 border-b-2 border-[#B99559] pb-2 text-sm font-bold text-[#153B56] transition-colors hover:text-[#B99559]"
            >
              Explore Our Services
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* Business Focus */}
      <section className="section-padding bg-[#F4F6F8]">
        <div className="page-container">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#B99559]">
              Our Business Focus
            </p>

            <h2 className="mt-4 font-heading text-3xl font-bold leading-tight text-[#153B56] sm:text-4xl">
              Transportation Built Around Business Needs
            </h2>

            <p className="mt-5 text-base leading-8 text-slate-600">
              Our services are focused on two key transportation areas
              and a practical, customer-oriented approach.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {businessFocus.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className="rounded-xl border border-slate-200 bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[#B99559]/60 hover:shadow-xl hover:shadow-[#153B56]/5"
                >
                  <div className="flex size-14 items-center justify-center rounded-xl bg-[#153B56] text-[#B99559]">
                    <Icon size={27} strokeWidth={1.7} />
                  </div>

                  <h3 className="mt-7 font-heading text-xl font-bold text-[#153B56]">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-slate-600">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Working Principles */}
      <section className="section-padding bg-white">
        <div className="page-container grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div>
            <div className="flex size-14 items-center justify-center rounded-xl bg-[#153B56] text-[#B99559]">
              <Target size={28} />
            </div>

            <p className="mt-7 text-sm font-bold uppercase tracking-[0.2em] text-[#B99559]">
              How We Approach Our Work
            </p>

            <h2 className="mt-4 font-heading text-3xl font-bold leading-tight text-[#153B56] sm:text-4xl">
              A Practical Approach to Moving Goods
            </h2>

            <p className="mt-5 text-base leading-8 text-slate-600">
              Understanding the shipment comes first. We focus on
              communication, coordination and the transportation
              requirements agreed with each customer.
            </p>
          </div>

          <div className="space-y-8">
            {principles.map((principle) => (
              <article
                key={principle.number}
                className="flex gap-6 border-b border-slate-200 pb-8 last:border-0"
              >
                <span className="font-heading text-2xl font-extrabold text-[#B99559]">
                  {principle.number}
                </span>

                <div>
                  <h3 className="font-heading text-xl font-bold text-[#153B56]">
                    {principle.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {principle.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-[#153B56] py-16 md:py-20">
        <div className="page-container flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#D7BC8B]">
              Work With MOVEERA
            </p>

            <h2 className="mt-4 font-heading text-3xl font-bold text-white sm:text-4xl">
              Let&apos;s Discuss Your Transportation Needs.
            </h2>

            <p className="mt-4 text-sm leading-7 text-white/70">
              Tell us about your shipment and destination.
              Let&apos;s start with a conversation.
            </p>
          </div>

          <Link
            href="/request-a-quote"
            className="inline-flex shrink-0 items-center gap-3 rounded-md bg-[#B99559] px-7 py-4 text-sm font-bold text-[#153B56] transition-colors hover:bg-[#D7BC8B]"
          >
            Request a Quote
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
