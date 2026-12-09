
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-[75vh] items-center justify-center bg-[#F4F6F8] px-5 py-20">
      <div className="w-full max-w-2xl text-center">
        <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-[#153B56] text-[#B99559]">
          <Compass size={30} />
        </div>

        <p className="mt-8 text-sm font-bold uppercase tracking-[0.25em] text-[#B99559]">
          MOVEERA Limited
        </p>

        <h1 className="mt-4 font-heading text-7xl font-extrabold tracking-tight text-[#153B56] sm:text-8xl">
          404
        </h1>

        <h2 className="mt-5 font-heading text-2xl font-bold text-[#263746] sm:text-3xl">
          This page is off the map.
        </h2>

        <p className="mx-auto mt-4 max-w-md text-base leading-7 text-slate-500">
          The page you&apos;re looking for may have moved, been removed,
          or is temporarily unavailable.
        </p>

        <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-md bg-[#153B56] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#204e6d]"
          >
            <ArrowLeft size={17} />
            Back to Homepage
          </Link>

          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-md border border-[#153B56]/20 bg-white px-6 py-3.5 text-sm font-semibold text-[#153B56] transition-colors hover:bg-slate-50"
          >
            Contact Us
            <ArrowUpRight size={17} />
          </Link>
        </div>

        <p className="mt-16 text-xs font-medium uppercase tracking-[0.18em] text-slate-400">
          Moving Business Beyond Borders
        </p>
      </div>
    </main>
  );
}
