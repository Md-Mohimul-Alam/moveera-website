
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const galleryItems = [
  {
    title: "International Cargo",
    category: "Cross-border logistics",
    image: "/images/gallery/international-cargo.jpg",
    alt: "Cargo ship carrying shipping containers at an international port",
  },
  {
    title: "Warehouse Operations",
    category: "Cargo handling",
    image: "/images/gallery/warehouse-operations.jpg",
    alt: "Forklift handling cargo inside a logistics warehouse",
  },
  {
    title: "Domestic Transportation",
    category: "Door-to-door delivery",
    image: "/images/gallery/domestic-transport.jpg",
    alt: "MOVEERA branded freight truck on a Bangladesh highway",
  },
  {
    title: "Cargo Coordination",
    category: "Logistics management",
    image: "/images/gallery/cargo-coordination.jpg",
    alt: "International container port with cargo handling operations",
  },
];

export default function GalleryPreview() {
  return (
    <section className="section-padding overflow-hidden bg-white">
      <div className="page-container">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#B99559]">
              Our Gallery
            </p>

            <h2 className="mt-4 font-heading text-3xl font-bold leading-tight text-[#153B56] sm:text-4xl">
              A Closer Look at Our Logistics Operations
            </h2>

            <p className="mt-4 max-w-xl text-base leading-7 text-slate-600">
              Explore the activities and transportation processes that help
              connect businesses across borders.
            </p>
          </div>

          <Link
            href="/gallery"
            className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-[#153B56] transition-colors hover:text-[#B99559]"
          >
            Explore Gallery
            <ArrowUpRight size={18} />
          </Link>
        </div>

        {/* Gallery Images */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {galleryItems.map((item) => (
            <Link
              key={item.title}
              href="/gallery"
              className="group relative isolate min-h-[320px] overflow-hidden rounded-xl bg-[#153B56] shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-xl"
            >
              {/* Image */}
              <Image
                src={item.image}
                alt={item.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* Image Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#102B3D]/95 via-[#102B3D]/25 to-transparent transition-opacity duration-500 group-hover:from-[#102B3D]/90" />

              {/* Content */}
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D7BC8B]">
                  {item.category}
                </p>

                <div className="mt-3 flex items-end justify-between gap-3">
                  <h3 className="font-heading text-xl font-semibold">
                    {item.title}
                  </h3>

                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-white/40 bg-white/10 backdrop-blur-sm transition-all duration-300 group-hover:border-[#B99559] group-hover:bg-[#B99559] group-hover:text-[#153B56]">
                    <ArrowUpRight size={20} />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Gallery CTA */}
        <div className="mt-10 flex justify-center">
          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 rounded-md bg-[#153B56] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#204e6d]"
          >
            View Full Gallery
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
