
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Explore illustrative visuals representing cargo transportation, warehouse operations, and domestic logistics.",
};

const galleryItems = [
  {
    title: "International Cargo",
    category: "Cross-Border Transportation",
    image: "/images/gallery/international-cargo.jpg",
    description:
      "Visual representation of international cargo transportation.",
  },
  {
    title: "Warehouse Operations",
    category: "Cargo Handling",
    image: "/images/gallery/warehouse-operations.jpg",
    description:
      "Visual representation of warehouse and cargo handling activities.",
  },
  {
    title: "Domestic Transportation",
    category: "Door-to-Door Delivery",
    image: "/images/gallery/domestic-transport.jpg",
    description:
      "Visual representation of domestic goods transportation.",
  },
  {
    title: "Cargo Coordination",
    category: "Logistics Coordination",
    image: "/images/gallery/cargo-coordination.jpg",
    description:
      "Visual representation of cargo coordination and logistics.",
  },
];

export default function GalleryPage() {
  return (
    <>
      <section className="bg-[#153B56] py-24 text-white md:py-32">
        <div className="page-container">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#B99559]">
            Our Gallery
          </p>
          <h1 className="mt-5 max-w-3xl font-heading text-4xl font-bold leading-tight md:text-6xl">
            A Closer Look at
            <span className="block text-[#B99559]">
              the World of Logistics
            </span>
          </h1>
          <p className="mt-7 max-w-2xl text-base leading-8 text-white/75 md:text-lg">
            Explore visual representations of cargo transportation,
            warehouse activities, and domestic delivery.
          </p>
        </div>
      </section>

      <section className="section-padding bg-[#F4F6F8]">
        <div className="page-container">
          <div className="mb-12 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B99559]">
              Visual Collection
            </p>
            <h2 className="mt-4 font-heading text-3xl font-bold text-[#153B56] md:text-4xl">
              Transportation in Focus
            </h2>
            <p className="mt-5 leading-8 text-slate-600">
              A selection of illustrative images reflecting the
              transportation and logistics services represented on this website.
            </p>
          </div>

          <div className="grid gap-7 sm:grid-cols-2">
            {galleryItems.map((item, index) => (
              <article
                key={item.title}
                className="group overflow-hidden rounded-xl border border-slate-200 bg-white"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-200">
                  <Image
                    src={item.image}
                    alt={item.description}
                    fill
                    priority={index < 2}
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#153B56]/50 to-transparent opacity-70" />
                  <span className="absolute bottom-5 left-5 text-xs font-bold uppercase tracking-[0.15em] text-white">
                    {item.category}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-4 p-6">
                  <div>
                    <h3 className="font-heading text-xl font-bold text-[#153B56]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-500">
                      {item.description}
                    </p>
                  </div>
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#F4F6F8] text-[#153B56] transition-colors group-hover:bg-[#B99559]">
                    <ArrowUpRight size={19} />
                  </span>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-14 rounded-xl bg-[#153B56] p-8 text-center text-white md:p-12">
            <h2 className="font-heading text-2xl font-bold md:text-3xl">
              Looking for transportation solutions?
            </h2>
            <p className="mx-auto mt-4 max-w-xl leading-7 text-white/70">
              Share your requirements with MOVEERA and discuss your
              transportation needs.
            </p>
            <Link
              href="/request-a-quote"
              className="mt-8 inline-flex items-center gap-3 rounded-md bg-[#B99559] px-7 py-4 text-sm font-bold text-[#153B56] transition-colors hover:bg-white"
            >
              Request a Quote
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
