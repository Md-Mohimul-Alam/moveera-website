
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";

import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact MOVEERA Limited to discuss your transportation and logistics requirements. Reach our team by phone, email or at our Dhaka office.",
};

export default function ContactPage() {
  const { contact, social } = siteConfig;

  return (
    <>
      {/* Hero Section */}
      <section className="bg-[#153B56] py-24 text-white md:py-28">
        <div className="page-container">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#B99559]">
            Get in Touch
          </p>

          <h1 className="mt-5 max-w-3xl font-heading text-4xl font-bold leading-tight md:text-6xl">
            Let&apos;s Start a
            <span className="block text-[#B99559]">
              Conversation.
            </span>
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-8 text-white/75 md:text-lg">
            Have a question or need help with a transportation
            requirement? Send us a message and let us know how
            we can assist.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section-padding bg-[#F4F6F8]">
        <div className="page-container">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">

            {/* Contact Information */}
            <aside>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B99559]">
                Contact Information
              </p>

              <h2 className="mt-4 font-heading text-3xl font-bold text-[#153B56] md:text-4xl">
                We&apos;re here to discuss your needs.
              </h2>

              <p className="mt-5 leading-8 text-slate-600">
                Whether you&apos;re exploring China–Bangladesh
                transportation or domestic delivery, share
                your requirements with our team.
              </p>

              <div className="mt-9 space-y-4">

                {/* Email */}
                <a
                  href={`mailto:${contact.email}`}
                  className="group flex gap-4 rounded-xl border border-slate-200 bg-white p-5 transition-all hover:-translate-y-1 hover:border-[#B99559] hover:shadow-md"
                >
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-[#153B56] text-[#B99559]">
                    <Mail size={21} />
                  </div>

                  <div className="min-w-0">
                    <h3 className="font-semibold text-[#153B56]">
                      Email
                    </h3>

                    <p className="mt-1 break-all text-sm leading-6 text-slate-500 transition-colors group-hover:text-[#153B56]">
                      {contact.email}
                    </p>
                  </div>

                  <ArrowUpRight
                    size={17}
                    className="ml-auto shrink-0 text-slate-400 transition-colors group-hover:text-[#B99559]"
                  />
                </a>

                {/* Phone */}
                <a
                  href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`}
                  className="group flex gap-4 rounded-xl border border-slate-200 bg-white p-5 transition-all hover:-translate-y-1 hover:border-[#B99559] hover:shadow-md"
                >
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-[#153B56] text-[#B99559]">
                    <Phone size={21} />
                  </div>

                  <div>
                    <h3 className="font-semibold text-[#153B56]">
                      Phone
                    </h3>

                    <p className="mt-1 text-sm leading-6 text-slate-500 transition-colors group-hover:text-[#153B56]">
                      {contact.phone}
                    </p>
                  </div>

                  <ArrowUpRight
                    size={17}
                    className="ml-auto shrink-0 text-slate-400 transition-colors group-hover:text-[#B99559]"
                  />
                </a>

                {/* Office Address */}
                <div className="flex gap-4 rounded-xl border border-slate-200 bg-white p-5">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-[#153B56] text-[#B99559]">
                    <MapPin size={21} />
                  </div>

                  <div>
                    <h3 className="font-semibold text-[#153B56]">
                      Office Location
                    </h3>

                    <p className="mt-1 text-sm leading-7 text-slate-500">
                      {contact.address}
                    </p>
                  </div>
                </div>

                {/* Facebook */}
                {social.facebook && (
                  <a
                    href={social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex gap-4 rounded-xl border border-slate-200 bg-white p-5 transition-all hover:-translate-y-1 hover:border-[#B99559] hover:shadow-md"
                  >
                    <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-[#153B56] text-[#B99559]">
                      <svg
                        viewBox="0 0 24 24"
                        width="21"
                        height="21"
                        fill="currentColor"
                        aria-hidden="true"
                        >
                        <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.098 4.388 23.093 10.125 24v-8.437H7.078v-3.49h3.047V9.413c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.977h-1.513c-1.491 0-1.956.93-1.956 1.886v2.258h3.328l-.532 3.49h-2.796V24C19.612 23.093 24 18.098 24 12.073Z" />
                        </svg>
                    </div>

                    <div>
                      <h3 className="font-semibold text-[#153B56]">
                        Facebook
                      </h3>

                      <p className="mt-1 text-sm leading-6 text-slate-500 transition-colors group-hover:text-[#153B56]">
                        Connect with MOVEERA Limited
                      </p>
                    </div>

                    <ArrowUpRight
                      size={17}
                      className="ml-auto shrink-0 text-slate-400 transition-colors group-hover:text-[#B99559]"
                    />
                  </a>
                )}
              </div>

              {/* Shipment CTA */}
              <div className="mt-8 rounded-xl bg-[#153B56] p-7 text-white">
                <div className="flex size-12 items-center justify-center rounded-lg bg-[#B99559] text-[#153B56]">
                  <MessageCircle size={23} />
                </div>

                <h3 className="mt-5 font-heading text-xl font-bold">
                  Have a shipment to discuss?
                </h3>

                <p className="mt-3 text-sm leading-7 text-white/70">
                  Send your shipment details and request a
                  transportation quote.
                </p>

                <Link
                  href="/request-a-quote"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#B99559] transition-colors hover:text-white"
                >
                  Request a Quote
                  <ArrowUpRight size={17} />
                </Link>
              </div>
            </aside>

            {/* Contact Form */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
              <div className="mb-8">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B99559]">
                  Send a Message
                </p>

                <h2 className="mt-3 font-heading text-2xl font-bold text-[#153B56] md:text-3xl">
                  How can we help?
                </h2>

                <p className="mt-3 text-sm leading-7 text-slate-500">
                  Complete the form and share your inquiry with MOVEERA.
                </p>
              </div>

              <form
                action="/api/contact"
                method="POST"
                className="space-y-6"
              >
                <div className="grid gap-5 sm:grid-cols-2">

                  {/* Name */}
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

                  {/* Email */}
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

                  {/* Phone */}
                  <div>
                    <label
                      htmlFor="phone"
                      className="mb-2 block text-sm font-semibold text-slate-700"
                    >
                      Phone / WhatsApp
                    </label>

                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      maxLength={30}
                      placeholder="+880 1XXXXXXXXX"
                      className="w-full rounded-md border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-[#B99559] focus:ring-2 focus:ring-[#B99559]/20"
                    />
                  </div>

                  {/* Subject */}
                  <div>
                    <label
                      htmlFor="subject"
                      className="mb-2 block text-sm font-semibold text-slate-700"
                    >
                      Subject *
                    </label>

                    <select
                      id="subject"
                      name="subject"
                      required
                      defaultValue=""
                      className="w-full rounded-md border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#B99559] focus:ring-2 focus:ring-[#B99559]/20"
                    >
                      <option value="" disabled>
                        Select a subject
                      </option>

                      <option value="China to Bangladesh">
                        China to Bangladesh
                      </option>

                      <option value="Domestic Delivery">
                        Domestic Delivery
                      </option>

                      <option value="General Inquiry">
                        General Inquiry
                      </option>

                      <option value="Business Partnership">
                        Business Partnership
                      </option>

                      <option value="Other">
                        Other
                      </option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Your Message *
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    maxLength={3000}
                    placeholder="Tell us how we can help..."
                    className="w-full resize-y rounded-md border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-[#B99559] focus:ring-2 focus:ring-[#B99559]/20"
                  />
                </div>

                {/* Privacy Notice */}
                <div className="rounded-md bg-[#F4F6F8] p-4">
                  <p className="text-xs leading-6 text-slate-500">
                    By submitting this form, you agree that
                    MOVEERA may contact you regarding your inquiry.
                  </p>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-3 rounded-md bg-[#153B56] px-7 py-4 text-sm font-bold text-white transition-colors hover:bg-[#204e6d]"
                >
                  Send Message
                  <ArrowRight size={18} />
                </button>
              </form>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
