
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Globe2,
  Package,
  Truck,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Request a Quote",
  description:
    "Share your transportation requirements with MOVEERA Limited and request a shipping quote.",
};

const benefits = [
  "Share your shipment requirements",
  "Discuss suitable transportation arrangements",
  "Receive a response from the MOVEERA team",
];

export default function RequestAQuotePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-[#153B56] py-24 text-white md:py-28">
        <div className="page-container">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#B99559]">
            Let's Get Started
          </p>

          <h1 className="mt-5 max-w-3xl font-heading text-4xl font-bold leading-tight md:text-6xl">
            Request a
            <span className="block text-[#B99559]">
              Transportation Quote
            </span>
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-8 text-white/75 md:text-lg">
            Tell us about your shipment, origin, destination, and
            transportation requirements. Our team can review your inquiry
            and discuss the next steps.
          </p>
        </div>
      </section>

      {/* Quote Form Section */}
      <section className="section-padding bg-[#F4F6F8]">
        <div className="page-container">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">

            {/* Information Sidebar */}
            <aside>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B99559]">
                Your Shipment
              </p>

              <h2 className="mt-4 font-heading text-3xl font-bold leading-tight text-[#153B56] md:text-4xl">
                Let's understand what you need to move.
              </h2>

              <p className="mt-6 leading-8 text-slate-600">
                Every shipment is different. Providing accurate details
                helps us understand your requirements before discussing
                transportation arrangements.
              </p>

              <div className="mt-9 space-y-6">
                {benefits.map((benefit) => (
                  <div key={benefit} className="flex items-start gap-3">
                    <CheckCircle2
                      size={20}
                      className="mt-0.5 shrink-0 text-[#B99559]"
                    />

                    <span className="text-sm leading-6 text-slate-600">
                      {benefit}
                    </span>
                  </div>
                ))}
              </div>

              {/* Service Information */}
              <div className="mt-12 rounded-xl bg-[#153B56] p-7 text-white">
                <Globe2 size={28} className="text-[#B99559]" />

                <h3 className="mt-5 font-heading text-xl font-bold">
                  China to Bangladesh
                </h3>

                <p className="mt-3 text-sm leading-7 text-white/70">
                  Share your cross-border transportation requirements
                  and shipment details.
                </p>

                <div className="my-6 h-px bg-white/15" />

                <Truck size={28} className="text-[#B99559]" />

                <h3 className="mt-5 font-heading text-xl font-bold">
                  Domestic Delivery
                </h3>

                <p className="mt-3 text-sm leading-7 text-white/70">
                  Tell us your collection and delivery locations within
                  Bangladesh.
                </p>
              </div>
            </aside>

            {/* Form Card */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
              <div className="mb-8">
                <h2 className="font-heading text-2xl font-bold text-[#153B56]">
                  Shipment Inquiry
                </h2>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Complete the form below to share your requirements.
                </p>
              </div>

              <form
                action="/api/quote"
                method="POST"
                className="space-y-7"
              >
                {/* Honeypot: leave empty */}
                <div
                  aria-hidden="true"
                  className="absolute -left-[9999px] h-px w-px overflow-hidden"
                >
                  <label htmlFor="website">
                    Leave this field empty
                  </label>

                  <input
                    id="website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                {/* Contact Information */}
                <div>
                  <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-[#153B56]">
                    Contact Information
                  </h3>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="name"
                        className="mb-2 block text-sm font-semibold text-slate-700"
                      >
                        Full Name *
                      </label>

                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        maxLength={100}
                        placeholder="Your full name"
                        className="w-full rounded-md border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-[#B99559] focus:ring-2 focus:ring-[#B99559]/20"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="mb-2 block text-sm font-semibold text-slate-700"
                      >
                        Email Address *
                      </label>

                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        maxLength={254}
                        placeholder="you@example.com"
                        className="w-full rounded-md border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-[#B99559] focus:ring-2 focus:ring-[#B99559]/20"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="phone"
                        className="mb-2 block text-sm font-semibold text-slate-700"
                      >
                        Phone / WhatsApp *
                      </label>

                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        maxLength={30}
                        placeholder="+880 1XXXXXXXXX"
                        className="w-full rounded-md border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-[#B99559] focus:ring-2 focus:ring-[#B99559]/20"
                      />
                    </div>
                  </div>
                </div>

                <div className="h-px bg-slate-100" />

                {/* Shipment Information */}
                <div>
                  <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-[#153B56]">
                    Shipment Information
                  </h3>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="origin"
                        className="mb-2 block text-sm font-semibold text-slate-700"
                      >
                        Origin *
                      </label>

                      <input
                        id="origin"
                        name="origin"
                        type="text"
                        required
                        maxLength={150}
                        placeholder="e.g. Guangzhou, China"
                        className="w-full rounded-md border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-[#B99559] focus:ring-2 focus:ring-[#B99559]/20"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="destination"
                        className="mb-2 block text-sm font-semibold text-slate-700"
                      >
                        Destination *
                      </label>

                      <input
                        id="destination"
                        name="destination"
                        type="text"
                        required
                        maxLength={150}
                        placeholder="e.g. Dhaka, Bangladesh"
                        className="w-full rounded-md border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-[#B99559] focus:ring-2 focus:ring-[#B99559]/20"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="shippingMethod"
                        className="mb-2 block text-sm font-semibold text-slate-700"
                      >
                        Transportation Method *
                      </label>

                      <select
                        id="shippingMethod"
                        name="shippingMethod"
                        required
                        defaultValue=""
                        className="w-full rounded-md border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#B99559] focus:ring-2 focus:ring-[#B99559]/20"
                      >
                        <option value="" disabled>
                          Select a transportation method
                        </option>

                        <option value="Air">Air Freight</option>
                        <option value="Sea">Sea Freight</option>
                        <option value="Domestic">Domestic Delivery</option>
                        <option value="Not Sure">Not Sure Yet</option>
                      </select>
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="productDescription"
                        className="mb-2 block text-sm font-semibold text-slate-700"
                      >
                        Product / Goods Description *
                      </label>

                      <textarea
                        id="productDescription"
                        name="productDescription"
                        required
                        rows={4}
                        maxLength={3000}
                        placeholder="Describe the goods you want to transport..."
                        className="w-full resize-y rounded-md border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-[#B99559] focus:ring-2 focus:ring-[#B99559]/20"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="weight"
                        className="mb-2 block text-sm font-semibold text-slate-700"
                      >
                        Estimated Weight / Volume
                      </label>

                      <input
                        id="weight"
                        name="weight"
                        type="text"
                        maxLength={100}
                        placeholder="e.g. 100 kg or 2 CBM"
                        className="w-full rounded-md border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-[#B99559] focus:ring-2 focus:ring-[#B99559]/20"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="additionalInfo"
                        className="mb-2 block text-sm font-semibold text-slate-700"
                      >
                        Additional Information
                      </label>

                      <input
                        id="additionalInfo"
                        name="additionalInfo"
                        type="text"
                        maxLength={500}
                        placeholder="Any special requirements?"
                        className="w-full rounded-md border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-[#B99559] focus:ring-2 focus:ring-[#B99559]/20"
                      />
                    </div>
                  </div>
                </div>

                {/* Notice */}
                <div className="flex items-start gap-3 rounded-md bg-[#F4F6F8] p-4">
                  <Package
                    size={19}
                    className="mt-0.5 shrink-0 text-[#B99559]"
                  />

                  <p className="text-xs leading-6 text-slate-500">
                    Submitting this form sends your inquiry to MOVEERA
                    for review. Transportation availability and
                    arrangements must be confirmed by the team.
                  </p>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-3 rounded-md bg-[#153B56] px-7 py-4 text-sm font-bold text-white transition-colors hover:bg-[#204e6d]"
                >
                  Submit Quote Request
                  <ArrowRight size={18} />
                </button>

                <p className="text-center text-xs text-slate-400">
                  By submitting, you agree that MOVEERA may contact you
                  about this inquiry.
                </p>
              </form>

              {/* Contact Link */}
              <p className="mt-6 text-center text-sm text-slate-500">
                Prefer to speak with us?{" "}
                <Link
                  href="/contact"
                  className="font-semibold text-[#153B56] underline decoration-[#B99559] underline-offset-4"
                >
                  Contact our team
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
