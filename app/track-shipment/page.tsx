
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Globe2,
  Package,
  PackageCheck,
  PackageSearch,
  Plane,
  Warehouse,
  MapPin,
  Clock,
} from "lucide-react";

type TrackingRecord = {
  status: string;
  changedAt: string;
};

type TrackingResult = {
  trackingNumber: string;
  status: string;
  origin: { name: string; code: string; city?: string } | null;
  destination: { name: string; code: string; city?: string } | null;
  createdAt: string;
  updatedAt: string;
  statusHistory: TrackingRecord[];
};

const API_URL = (
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000"
).replace(/\/+$/, "");

const STATUS_LABELS: Record<string, string> = {
  QUOTATION_REQUESTED: "Quotation Requested",
  QUOTATION_PREPARED: "Quotation Prepared",
  ORDER_CONFIRMED: "Order Confirmed",
  RECEIVED_AT_CHINA_WAREHOUSE: "Received at China Warehouse",
  PROCESSING: "Processing",
  IN_TRANSIT: "In Transit",
  ARRIVED_IN_BANGLADESH: "Arrived in Bangladesh",
  OUT_FOR_DELIVERY: "Out for Delivery",
  DELIVERED: "Delivered",
  CANCELLED: "Cancelled",
  DELAYED: "Delayed",
  RETURNED: "Returned",
  HELD: "Held",
  FAILED_DELIVERY: "Failed Delivery",
};

function formatDate(value: string) {
  if (!value) return "Not available";

  return new Intl.DateTimeFormat("en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

function statusLabel(status: string) {
  return STATUS_LABELS[status] || status.replaceAll("_", " ");
}

export default function TrackShipmentPage() {
  const [parcelId, setParcelId] = useState("");
  const [tracking, setTracking] = useState<TrackingResult | null>(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const cleanedId = parcelId.trim().toUpperCase();

    if (!cleanedId) {
      setMessage("Please enter your Parcel ID.");
      setTracking(null);
      return;
    }

    setLoading(true);
    setMessage("");
    setTracking(null);

    try {
      const response = await fetch(
        `${API_URL}/shipments/track/${encodeURIComponent(cleanedId)}`,
        {
          method: "GET",
          headers: { Accept: "application/json" },
          cache: "no-store",
        }
      );

      const result = await response.json().catch(() => null);

      if (!response.ok || !result?.success || !result?.data) {
        if (response.status === 404) {
          throw new Error("No shipment was found with this Parcel ID. Please check the number and try again.");
        }

        throw new Error(
          result?.message || "Unable to retrieve tracking information. Please try again."
        );
      }

      setTracking(result.data as TrackingResult);
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "A network error occurred. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-white">
      <section className="relative isolate overflow-hidden bg-[#102F46]">
        <div className="absolute inset-0 -z-10 opacity-20">
          <div className="absolute -right-32 -top-40 h-[500px] w-[500px] rounded-full border border-white/20" />
          <div className="absolute -right-16 -top-24 h-[370px] w-[370px] rounded-full border border-white/20" />
          <div className="absolute bottom-0 left-0 h-64 w-64 rounded-full bg-[#B99559]/20 blur-3xl" />
        </div>

        <div className="page-container relative py-20 text-center md:py-28">
          <div className="mx-auto flex size-16 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-[#D7BC8B]">
            <PackageSearch size={30} />
          </div>

          <p className="mt-7 text-xs font-bold uppercase tracking-[0.25em] text-[#D7BC8B]">
            MOVEERA Shipment Tracking
          </p>

          <h1 className="mx-auto mt-5 max-w-3xl text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl">
            Track Your Shipment
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/65 md:text-lg">
            Stay informed about your parcel. Track its journey from our China
            warehouse to its destination in Bangladesh.
          </p>

          <div className="mx-auto mt-12 max-w-2xl rounded-2xl bg-white p-5 text-left shadow-2xl shadow-black/20 sm:p-8">
            <form onSubmit={handleSubmit}>
              <label
                htmlFor="parcelId"
                className="mb-3 block text-sm font-bold text-[#263746]"
              >
                Enter your Parcel ID
              </label>

              <div className="flex flex-col gap-3 sm:flex-row">
                <input
                  id="parcelId"
                  name="parcelId"
                  type="text"
                  value={parcelId}
                  onChange={(event) => {
                    setParcelId(event.target.value);
                    setMessage("");
                    setTracking(null);
                  }}
                  placeholder="Example: MVR-20261211-A1B2C3D4"
                  autoComplete="off"
                  required
                  className="min-h-14 min-w-0 flex-1 rounded-lg border border-slate-200 bg-slate-50 px-4 text-sm text-[#263746] outline-none transition placeholder:text-slate-400 focus:border-[#B99559] focus:bg-white focus:ring-2 focus:ring-[#B99559]/15"
                />

                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex min-h-14 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#B99559] px-7 text-sm font-bold text-[#153B56] transition-colors hover:bg-[#a9864c] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? "Searching..." : "Track Shipment"}
                  {!loading && <ArrowRight size={18} />}
                </button>
              </div>

              {message && (
                <div
                  role="alert"
                  className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900"
                >
                  {message}
                </div>
              )}

              <p className="mt-4 text-xs leading-6 text-slate-500">
                Enter the Parcel ID provided by MOVEERA. No account or login
                is required.
              </p>
            </form>

            {tracking && (
              <div className="mt-8 border-t border-slate-200 pt-7">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Tracking number
                    </p>
                    <h2 className="mt-1 break-all text-xl font-extrabold text-[#153B56]">
                      {tracking.trackingNumber}
                    </h2>
                  </div>
                  <span className="rounded-full bg-[#153B56]/10 px-4 py-2 text-xs font-bold text-[#153B56]">
                    {statusLabel(tracking.status)}
                  </span>
                </div>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl bg-slate-50 p-4">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                      <MapPin size={15} />
                      Origin
                    </div>
                    <p className="mt-2 font-bold text-[#153B56]">
                      {tracking.origin?.name || "Not available"}
                    </p>
                    <p className="mt-1 text-sm text-slate-500">
                      {[tracking.origin?.code, tracking.origin?.city]
                        .filter(Boolean)
                        .join(" · ")}
                    </p>
                  </div>

                  <div className="rounded-xl bg-slate-50 p-4">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                      <MapPin size={15} />
                      Destination
                    </div>
                    <p className="mt-2 font-bold text-[#153B56]">
                      {tracking.destination?.name || "Not available"}
                    </p>
                    <p className="mt-1 text-sm text-slate-500">
                      {[tracking.destination?.code, tracking.destination?.city]
                        .filter(Boolean)
                        .join(" · ")}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-xs text-slate-500">
                  <span>
                    Created: {formatDate(tracking.createdAt)}
                  </span>
                  <span>
                    Last updated: {formatDate(tracking.updatedAt)}
                  </span>
                </div>

                <div className="mt-8">
                  <h3 className="text-base font-bold text-[#153B56]">
                    Shipment History
                  </h3>

                  <div className="mt-5 space-y-0">
                    {[...tracking.statusHistory]
                      .reverse()
                      .map((entry, index) => (
                        <div
                          key={`${entry.status}-${entry.changedAt}-${index}`}
                          className="relative flex gap-4 pb-6 last:pb-0"
                        >
                          <div className="relative flex flex-col items-center">
                            <span className="z-10 flex size-8 items-center justify-center rounded-full bg-[#153B56]/10 text-[#B99559]">
                              <CheckCircle2 size={17} />
                            </span>
                            {index !== tracking.statusHistory.length - 1 && (
                              <span className="absolute top-8 h-full w-px bg-slate-200" />
                            )}
                          </div>

                          <div className="min-w-0 flex-1 pb-1">
                            <p className="text-sm font-bold text-[#153B56]">
                              {statusLabel(entry.status)}
                            </p>
                            <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                              <Clock size={12} />
                              {formatDate(entry.changedAt)}
                            </p>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-xs font-medium text-white/55">
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 size={15} className="text-[#D7BC8B]" />
              Public tracking
            </span>
            <span className="inline-flex items-center gap-2">
              <Package size={15} className="text-[#D7BC8B]" />
              Parcel ID lookup
            </span>
            <span className="inline-flex items-center gap-2">
              <Globe2 size={15} className="text-[#D7BC8B]" />
              China to Bangladesh
            </span>
          </div>
        </div>
      </section>

      <section className="bg-[#F4F6F8] py-20 md:py-24">
        <div className="page-container">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B99559]">
              Shipment Journey
            </p>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#153B56] md:text-4xl">
              Follow Every Step
            </h2>
            <p className="mt-5 text-sm leading-7 text-slate-500">
              Your shipment moves through several stages before reaching its
              final destination.
            </p>
          </div>

          <div className="mx-auto mt-14 grid max-w-5xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <JourneyCard
              icon={<Warehouse size={23} />}
              number="01"
              title="Warehouse Received"
              description="Your parcel is received and identified at the MOVEERA China warehouse."
            />
            <JourneyCard
              icon={<PackageCheck size={23} />}
              number="02"
              title="Processing & Dispatch"
              description="Your cargo is processed, prepared and dispatched for transportation."
            />
            <JourneyCard
              icon={<Plane size={23} />}
              number="03"
              title="In Transit"
              description="Your shipment is on its way from China to Bangladesh."
            />
            <JourneyCard
              icon={<CheckCircle2 size={23} />}
              number="04"
              title="Delivered"
              description="Your parcel reaches its final delivery destination."
            />
          </div>
        </div>
      </section>

      <section className="bg-white py-20 md:py-24">
        <div className="page-container">
          <div className="flex flex-col items-start justify-between gap-8 rounded-2xl bg-[#153B56] p-8 md:flex-row md:items-center md:p-12">
            <div className="max-w-xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D7BC8B]">
                Need assistance?
              </p>
              <h2 className="mt-4 text-2xl font-bold text-white md:text-3xl">
                Having trouble tracking your parcel?
              </h2>
              <p className="mt-4 text-sm leading-7 text-white/65">
                If you cannot find your Parcel ID or need assistance with your
                shipment, our team can help.
              </p>
            </div>

            <Link
              href="/contact"
              className="inline-flex min-h-12 shrink-0 items-center gap-3 rounded-lg bg-[#B99559] px-6 py-3 text-sm font-bold text-[#153B56] transition-colors hover:bg-[#a9864c]"
            >
              Contact MOVEERA
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

type JourneyCardProps = {
  icon: React.ReactNode;
  number: string;
  title: string;
  description: string;
};

function JourneyCard({
  icon,
  number,
  title,
  description,
}: JourneyCardProps) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#B99559]/50 hover:shadow-lg">
      <div className="flex items-center justify-between">
        <div className="flex size-12 items-center justify-center rounded-xl bg-[#153B56]/5 text-[#B99559]">
          {icon}
        </div>
        <span className="text-sm font-bold tracking-widest text-slate-300">
          {number}
        </span>
      </div>
      <h3 className="mt-7 text-lg font-bold text-[#153B56]">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-slate-500">{description}</p>
    </div>
  );
}
