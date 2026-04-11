import Link from "next/link";
import { Compass, HeartHandshake, MapPinned, Sparkles } from "lucide-react";

const VALUES = [
  {
    icon: MapPinned,
    title: "Local-First Discovery",
    description:
      "We spotlight places that deserve attention, from iconic landmarks to hidden local gems.",
  },
  {
    icon: HeartHandshake,
    title: "Community-Driven Trips",
    description:
      "Rihla is built for people who want to explore together, safely and with shared trust.",
  },
  {
    icon: Compass,
    title: "Purposeful Exploration",
    description:
      "Every feature is designed to move you from inspiration to real-world adventures.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen py-10">
      <section className="rihla-shell rihla-panel overflow-hidden border-[#d8ccaf] p-6 sm:p-10">
        <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#d8cab0] bg-[#fff8ea] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#87662f]">
          <Sparkles className="h-3.5 w-3.5" />
          About Rihla
        </p>

        <h1 className="max-w-3xl text-4xl font-bold leading-tight text-[#1f3b37] sm:text-5xl">
          Built to make Algerian travel more social, trusted, and unforgettable.
        </h1>

        <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#526866] sm:text-lg">
          Rihla brings discovery and trip coordination into one experience. Instead of jumping
          between chat groups and map apps, travelers can find places, create group trips, and join
          a community journey in minutes.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          {VALUES.map((value) => {
            const Icon = value.icon;
            return (
              <article
                key={value.title}
                className="rihla-card-hover rounded-2xl border border-[#d8ccaf] bg-[#fffdf6] p-5"
              >
                <span className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#eaf4f2] text-[#1f6d60]">
                  <Icon className="h-5 w-5" />
                </span>
                <h2 className="text-lg font-bold text-[#1f3b37]">{value.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-[#5a6765]">{value.description}</p>
              </article>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/spots" className="rihla-btn rihla-btn-primary text-sm">
            Explore Spots
          </Link>
          <Link href="/trips" className="rihla-btn rihla-btn-secondary text-sm">
            Browse Trips
          </Link>
        </div>
      </section>
    </div>
  );
}
