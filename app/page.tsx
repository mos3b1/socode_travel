"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { PlaceCard } from "@/components/PlaceCard";
import { TripCard } from "@/components/TripCard";
import { EmptyState } from "@/components/EmptyState";
import { LoadingSkeleton } from "@/components/LoadingSkeleton";
import { mockPlaces, mockStates, mockTrips } from "@/lib/mockData";

export default function HomePage() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-[#f8f8f5]">
      <section className="relative h-[65vh] min-h-[420px] w-full overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1920&q=80"
          alt="Algeria landscape"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/45 to-black/20" />
        <div className="relative mx-auto flex h-full max-w-7xl items-end px-4 pb-12 sm:px-6">
          <div className="max-w-2xl text-white">
            <p className="mb-3 inline-block rounded-full border border-white/30 bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.2em]">
              Rihla Community
            </p>
            <h1 className="text-4xl font-bold leading-tight md:text-6xl">Find your next adventure in Algeria</h1>
            <p className="mt-4 max-w-xl text-sm text-white/85 md:text-base">
              Discover hidden places, join authentic trips, and explore Algeria with travelers who love nature and culture.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/spots" className="rounded-full bg-[#AAFF00] px-5 py-3 text-sm font-semibold text-[#1A3A2A] transition hover:bg-[#97e600]">
                Explore Spots
              </Link>
              <Link href="/trips" className="rounded-full border border-white/40 px-5 py-3 text-sm font-medium transition hover:bg-white/10">
                Browse Trips
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-3xl font-bold text-[#1A3A2A]">Popular Spots</h2>
          <Link href="/spots" className="inline-flex items-center gap-1 text-sm font-semibold text-[#1A3A2A] hover:text-[#5f8a00]">
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        {loading ? (
          <LoadingSkeleton count={3} />
        ) : mockPlaces.length ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {mockPlaces.slice(0, 3).map((place) => (
              <PlaceCard key={place.id} place={place} />
            ))}
          </div>
        ) : (
          <EmptyState title="No spots yet" message="Spots will appear here as soon as they are available." icon="map" />
        )}
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-3xl font-bold text-[#1A3A2A]">Upcoming Trips</h2>
            <Link href="/trips" className="inline-flex items-center gap-1 text-sm font-semibold text-[#1A3A2A] hover:text-[#5f8a00]">
              View all <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          {loading ? (
            <LoadingSkeleton count={3} />
          ) : mockTrips.length ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {mockTrips.slice(0, 3).map((trip) => (
                <TripCard key={trip.id} trip={trip} />
              ))}
            </div>
          ) : (
            <EmptyState title="No trips planned" message="Create the first community trip now." icon="compass" />
          )}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <h2 className="mb-6 text-3xl font-bold text-[#1A3A2A]">Explore By Wilaya</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {mockStates.map((state) => (
            <Link
              key={state.id}
              href={`/spots?state=${encodeURIComponent(state.name)}`}
              className="rounded-xl border border-neutral-200 bg-white px-4 py-5 text-center text-sm font-semibold text-[#1A3A2A] transition hover:-translate-y-0.5 hover:border-[#AAFF00] hover:shadow-md"
            >
              {state.name}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
