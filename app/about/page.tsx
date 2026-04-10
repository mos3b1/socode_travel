"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Compass, Heart, Map, Sparkles, Star, Target, Users } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#f8f8f5]">
      <section className="relative h-[50vh] min-h-96 w-full overflow-hidden">
        <Image src="/home.png" alt="About hero" fill priority className="object-cover" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(12,136,166,0.35),transparent_38%),linear-gradient(180deg,rgba(6,38,64,0.18)_0%,rgba(3,22,36,0.58)_55%,rgba(2,12,24,0.8)_100%)]" />
        <div className="relative mx-auto flex h-full max-w-7xl flex-col items-center justify-center px-4 pb-12 pt-16 text-center text-white sm:px-6">
          <h1 className="max-w-4xl text-5xl font-bold leading-[0.95] text-white drop-shadow-[0_6px_18px_rgba(0,0,0,0.45)]">
            About Rihla
          </h1>
          <p className="mt-4 max-w-2xl text-base text-white/90 md:text-xl">
            Your smart e-tourism platform for exploring Algeria.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
        <div className="rounded-2xl border border-neutral-200 bg-white p-8 shadow-sm">
          <h2 className="text-2xl font-bold text-[#1A3A2A]">Platform Overview</h2>
          <p className="mt-4 text-neutral-600 leading-relaxed">
            Rihla is a smart e-tourism platform dedicated to showcasing the beauty, history, and culture of Algeria. 
            From the golden sands of the Sahara Desert to the Mediterranean coast, we help travelers discover 
            incredible destinations across the country — effortlessly.
          </p>
          <p className="mt-4 text-neutral-600 leading-relaxed">
            Our mission is simple: make travel planning smarter, faster, and more personalized. 
            Whether you&apos;re seeking ancient Roman ruins in Timgad, the stunning M&apos;Zab valleys, or the vibrant 
            streets of Algiers, Rihla connects you with experiences that truly matter.
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#AAFF00]/20">
              <Sparkles className="h-6 w-6 text-[#1A3A2A]" />
            </div>
            <h3 className="mt-4 text-lg font-bold text-[#1A3A2A]">Smart Itinerary Generator</h3>
            <p className="mt-2 text-sm text-neutral-600">
              Our AI-powered engine creates personalized travel plans tailored to your preferences, 
              budget, and timeframe.
            </p>
            <p className="mt-2 text-sm font-medium text-[#1A3A2A]">Save hours of research and get a plan that fits perfectly.</p>
          </div>

          <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#AAFF00]/20">
              <Map className="h-6 w-6 text-[#1A3A2A]" />
            </div>
            <h3 className="mt-4 text-lg font-bold text-[#1A3A2A]">Destination Discovery</h3>
            <p className="mt-2 text-sm text-neutral-600">
              Explore Algeria&apos;s diverse destinations — from coastal cities to mountain villages 
              and desert oases.
            </p>
            <p className="mt-2 text-sm font-medium text-[#1A3A2A]">Find exactly what you&apos;re looking for with powerful filters.</p>
          </div>

          <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#AAFF00]/20">
              <Compass className="h-6 w-6 text-[#1A3A2A]" />
            </div>
            <h3 className="mt-4 text-lg font-bold text-[#1A3A2A]">Interactive Travel Experience</h3>
            <p className="mt-2 text-sm text-neutral-600">
              Navigate our platform with ease. Search, filter, and explore destinations 
              with a smooth, intuitive interface.
            </p>
            <p className="mt-2 text-sm font-medium text-[#1A3A2A]">Find your next adventure in just a few clicks.</p>
          </div>

          <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#AAFF00]/20">
              <Heart className="h-6 w-6 text-[#1A3A2A]" />
            </div>
            <h3 className="mt-4 text-lg font-bold text-[#1A3A2A]">Local Insights & Recommendations</h3>
            <p className="mt-2 text-sm text-neutral-600">
              Get cultural tips, best times to visit, hidden gems, and authentic experiences 
              that guidebooks often miss.
            </p>
            <p className="mt-2 text-sm font-medium text-[#1A3A2A]">Travel like a local, not a tourist.</p>
          </div>

          <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#AAFF00]/20">
              <Target className="h-6 w-6 text-[#1A3A2A]" />
            </div>
            <h3 className="mt-4 text-lg font-bold text-[#1A3A2A]">User-Friendly Planning Tools</h3>
            <p className="mt-2 text-sm text-neutral-600">
              Save your favorite spots, organize trips, and access all your travel plans 
              in one convenient place.
            </p>
            <p className="mt-2 text-sm font-medium text-[#1A3A2A]">Everything you need, always at hand.</p>
          </div>
        </div>

        <div className="mt-12 rounded-2xl border border-neutral-200 bg-white p-8 shadow-sm">
          <h2 className="text-2xl font-bold text-[#1A3A2A]">Why Choose Rihla</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            <div>
              <h3 className="font-bold text-[#1A3A2A]">Simplicity</h3>
              <p className="mt-2 text-sm text-neutral-600">
                Clean interface designed for fast, hassle-free trip planning.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-[#1A3A2A]">Personalization</h3>
              <p className="mt-2 text-sm text-neutral-600">
                Every recommendation tailored to your unique travel style.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-[#1A3A2A]">Local Expertise</h3>
              <p className="mt-2 text-sm text-neutral-600">
                Deep knowledge of Algeria&apos;s destinations, culture, and hidden gems.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 rounded-2xl border border-neutral-200 bg-white p-8 shadow-sm">
          <h2 className="text-2xl font-bold text-[#1A3A2A]">User Experience</h2>
          <p className="mt-4 text-neutral-600 leading-relaxed">
            We&apos;ve built Rihla with speed and clarity in mind. From the moment you land on our platform, 
            finding and booking your perfect trip is straightforward. No overwhelming options, no confusion — 
            just a modern, smooth experience that gets you from inspiration to adventure.
          </p>
        </div>

        <div className="mt-12 rounded-2xl border border-neutral-200 bg-white p-8 shadow-sm">
          <h2 className="text-2xl font-bold text-[#1A3A2A]">Future Vision & Expansion</h2>
          <p className="mt-4 text-neutral-600 leading-relaxed">
            Rihla is just getting started. We&apos;re working on exciting updates including AI-powered trip 
            optimization, expanded destination coverage, partner integrations with local guides and hotels, 
            and community features that let travelers connect and share experiences.
          </p>
          <p className="mt-4 text-neutral-600 leading-relaxed">
            Our goal is to become the definitive platform for exploring Algeria — and eventually beyond.
          </p>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-[#1A3A2A] md:text-lg">
          <span className="inline-flex items-center gap-2">
            <Star className="h-5 w-5" />
            4.9 stars (541k reviews)
          </span>
          <span className="inline-flex items-center gap-2">
            <Users className="h-5 w-5" />
            50k travellers
          </span>
        </div>

        <div className="mt-10 flex justify-center gap-3">
          <Link
            href="/trips"
            className="inline-flex items-center gap-2 rounded-full bg-[#AAFF00] px-6 py-3 text-base font-semibold text-[#1A3A2A] shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl"
          >
            Book a trip
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#f3f6f8]">
              <ArrowRight className="h-4 w-4" />
            </span>
          </Link>
          <Link
            href="/spots"
            className="rounded-full border border-neutral-300 bg-white px-6 py-3 text-base font-medium text-[#1A3A2A] shadow-sm transition hover:bg-[#f8f8f5]"
          >
            Explore spots
          </Link>
        </div>
      </section>
    </div>
  );
}