"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Globe, Star, Users } from "lucide-react";
import { FaqSection } from "@/components/FaqSection";
import { OurServices } from "@/components/OurServices";
import { WhyChooseUs } from "@/components/WhyChooseUs";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#f8f8f5]">
      <section className="relative h-[76vh] min-h-130 w-full overflow-hidden">
        <Image
          src="/home.png"
          alt="Aerial ocean travel view"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(12,136,166,0.35),transparent_38%),linear-gradient(180deg,rgba(6,38,64,0.18)_0%,rgba(3,22,36,0.58)_55%,rgba(2,12,24,0.8)_100%)]" />
        <div className="relative mx-auto flex h-full max-w-7xl flex-col items-center justify-center px-4 pb-12 pt-16 text-center text-white sm:px-6">
          <p className="mb-5 inline-block rounded-full border border-white/25 bg-[#fdcb28]/65 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-white/90 backdrop-blur-sm">
            Rihla Community
          </p>
          <h1 className="max-w-4xl text-6xl font-bold leading-[0.95] text-white drop-shadow-[0_6px_18px_rgba(0,0,0,0.45)]" style={{ fontFamily: 'var(--font-lexend-deca)' }}>
            Experience the World,
            <br className="hidden md:block" /> Not Just the Map
          </h1>
          <p className="mt-6 max-w-2xl text-base text-white/90 md:text-2xl">
            Curated journeys designed to be felt, not rushed.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link
              href="/trips"
              className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-base font-semibold text-[#10223a] shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl"
            >
              Book a trip
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#f3f6f8] transition group-hover:bg-[#e8eef2]">
                <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
            <Link
              href="/spots"
              className="rounded-full border border-white/45 bg-white/10 px-6 py-3 text-base font-medium backdrop-blur-sm transition hover:bg-white/20"
            >
              Explore spots
            </Link>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-white/95 md:text-lg">
            <span className="inline-flex items-center gap-2">
              <Star className="h-5 w-5" />
              4.9 stars (541k reviews)
            </span>
            <span className="inline-flex items-center gap-2">
              <Users className="h-5 w-5" />
              50k travellers
            </span>
            <span className="inline-flex items-center gap-2">
              <Globe className="h-5 w-5" />
              1+ million followers
            </span>
          </div>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-[#f8f8f5] via-[#f8f8f5]/65 to-transparent" />
        </div>
        <div className="relative mx-auto -mt-4 max-w-7xl px-4 pb-4 sm:px-6">
          <div className="h-0 w-full" />
        </div>
      </section>

      <OurServices />
      <WhyChooseUs />
      <FaqSection />

    </div>
  );
}
