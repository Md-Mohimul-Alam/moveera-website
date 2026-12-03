
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  ArrowUpRight,
  Globe2,
  PackageCheck,
  Truck,
  Warehouse,
  MessageCircle,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Explore MOVEERA Limited's China-to-Bangladesh transportation and domestic door-to-door delivery services.",
};

const internationalFeatures = [
  "China to Bangladesh cargo movement",
  "Cross-border transportation coordination",
  "Shipment requirement discussions",
  "Business-focused logistics support",
];

const domesticFeatures = [
  "Door-to-door delivery within Bangladesh",
  "Domestic goods transportation",
  "Collection and destination coordination",
  "Delivery arrangement discussions",
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate flex min-h-[420px] items-center overflow-hidden bg-[#153B56]">
        <div className="absolute inset-0 -z-10">
          <Image
            src="/images/gallery/international-cargo.jpg"
            alt="International cargo transportation"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#102B3D] via-[#153B56]/90 to-[#153B56]/50" />
        </div>

        <div className="page-container py-24">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#D7BC8B]">
              Our Services
            </p>

            <h1 className="mt-5 font-heading text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              Logistics Solutions
              <span className="block text-[#D7BC8B]">
                For Your Business
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-white/75 md:text-lg">
              Connecting China and Bangladesh through transportation
              solutions, with domestic door-to-door delivery within
              Bangladesh.
            </p>

            <Link
              href="/request-a-quote"
              className="mt-9 inline-flex items-center gap-3 rounded-md bg-[#B99559] px-7 py-4 text-sm font-bold text-[#153B56] transition-colors hover:bg-[#D7BC8B]"
            >
              Request a Quote
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="section-padding bg-white">
        <div className="page-container mx-auto max-w-4xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#B99559]">
            What We Offer
          </p>

          <h2 className="mt-4 font-heading text-3xl font-bold leading-tight text-[#153B56] sm:text-4xl">
            Transportation That Connects Your Business
          </h2>

          <p className="mt-6 text-base leading-8 text-slate-600">
            MOVEERA focuses on international transportation between
            China and Bangladesh and domestic goods delivery within
            Bangladesh. We begin by understanding your shipment
            requirements and discussing suitable arrangements.
          </p>
        </div>
      </section>

      {/* International Transportation */}
      <section className="section-padding bg-[#F4F6F8]">
        <div className="page-container grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="relative min-h-[350px] overflow-hidden rounded-xl sm:min-h-[450px]">
            <Image
              src="/images/gallery/international-cargo.jpg"
              alt="Cargo ship and international shipping containers"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div>
            <div className="flex size-14 items-center justify-center rounded-xl bg-[#153B56] text-[#B99559]">
              <Globe2 size={28} />
            </div>

            <p className="mt-7 text-sm font-bold uppercase tracking-[0.2em] text-[#B99559]">
              Service 01
            </p>

            <h2 className="mt-3 font-heading text-3xl font-bold leading-tight text-[#153B56] sm:text-4xl">
              China to Bangladesh
            </h2>

            <h3 className="mt-2 text-lg font-semibold text-slate-500">
              Cross-Border Transportation
            </h3>

            <p className="mt-6 text-base leading-8 text-slate-600">
              Transportation solutions for businesses moving goods
              between China and Bangladesh. MOVEERA can discuss your
              shipment details, origin, destination and transportation
              requirements.
            </p>

            <ul className="mt-7 space-y-4">
              {internationalFeatures.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-3 text-sm text-slate-600"
                >
                  <span className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full bg-[#B99559]/20 text-[#153B56]">
                    <ArrowRight size={12} />
                  </span>
                  {feature}
                </li>
              ))}
            </ul>

            <Link
              href="/request-a-quote"
              className="mt-9 inline-flex items-center gap-3 rounded-md bg-[#153B56] px-6 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#204e6d]"
            >
              Discuss International Shipping
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Domestic Delivery */}
      <section className="section-padding bg-white">
        <div className="page-container grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="order-2 lg:order-1">
            <div className="flex size-14 items-center justify-center rounded-xl bg-[#153B56] text-[#B99559]">
              <Truck size={28} />
            </div>

            <p className="mt-7 text-sm font-bold uppercase tracking-[0.2em] text-[#B99559]">
              Service 02
            </p>

            <h2 className="mt-3 font-heading text-3xl font-bold leading-tight text-[#153B56] sm:text-4xl">
              Domestic Delivery
            </h2>

            <h3 className="mt-2 text-lg font-semibold text-slate-500">
              Door-to-Door Transportation
            </h3>

            <p className="mt-6 text-base leading-8 text-slate-600">
              Domestic transportation solutions for moving goods
              between collection points and destinations within
              Bangladesh. Share your delivery requirements so the
              appropriate arrangements can be discussed.
            </p>

            <ul className="mt-7 space-y-4">
              {domesticFeatures.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-3 text-sm text-slate-600"
                >
                  <span className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full bg-[#B99559]/20 text-[#153B56]">
                    <ArrowRight size={12} />
                  </span>
                  {feature}
                </li>
              ))}
            </ul>

            <Link
              href="/request-a-quote"
              className="mt-9 inline-flex items-center gap-3 rounded-md bg-[#153B56] px-6 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#204e6d]"
            >
              Discuss Domestic Delivery
              <ArrowUpRight size={18} />
            </Link>
          </div>

          <div className="relative order-1 min-h-[350px] overflow-hidden rounded-xl lg:order-2 sm:min-h-[450px]">
            <Image
              src="/images/gallery/domestic-transport.jpg"
              alt="Domestic freight transportation"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Supporting Logistics */}
      <section className="section-padding bg-[#F4F6F8]">
        <div className="page-container">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#B99559]">
              Our Approach
            </p>

            <h2 className="mt-4 font-heading text-3xl font-bold text-[#153B56] sm:text-4xl">
              Understanding Every Shipment
            </h2>

            <p className="mt-5 text-base leading-8 text-slate-600">
              Every transportation inquiry starts with understanding
              what needs to move and where it needs to go.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <article className="rounded-xl border border-slate-200 bg-white p-8">
              <Warehouse size={30} className="text-[#B99559]" />

              <h3 className="mt-5 font-heading text-xl font-bold text-[#153B56]">
                Shipment Requirements
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                Shipment details, cargo description, origin and
                destination help establish the transportation
                requirements.
              </p>
            </article>

            <article className="rounded-xl border border-slate-200 bg-white p-8">
              <PackageCheck size={30} className="text-[#B99559]" />

              <h3 className="mt-5 font-heading text-xl font-bold text-[#153B56]">
                Delivery Coordination
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                Transportation and delivery arrangements are discussed
                according to the agreed requirements.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-[#153B56] py-16 md:py-20">
        <div className="page-container flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#D7BC8B]">
              Get Started
            </p>

            <h2 className="mt-4 font-heading text-3xl font-bold text-white sm:text-4xl">
              Have Goods to Transport?
            </h2>

            <p className="mt-4 text-sm leading-7 text-white/70">
              Tell MOVEERA about your shipment and transportation
              requirements.
            </p>
          </div>

          <Link
            href="/request-a-quote"
            className="inline-flex shrink-0 items-center gap-3 rounded-md bg-[#B99559] px-7 py-4 text-sm font-bold text-[#153B56] transition-colors hover:bg-[#D7BC8B]"
          >
            Request a Quote
            <MessageCircle size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
