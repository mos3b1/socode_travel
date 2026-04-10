"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { EmptyState } from "@/components/EmptyState";
import { LoadingSkeleton } from "@/components/LoadingSkeleton";
import { PlaceCard } from "@/components/PlaceCard";
import { TripCard } from "@/components/TripCard";
import { useRequireAuth } from "@/lib/auth";
import { mockPlaces, mockTrips } from "@/lib/mockData";

export default function DashboardPage() {
  const { user, isChecking } = useRequireAuth();
  const [tab, setTab] = useState<"trips" | "spots">("trips");

  const organizedTrips = useMemo(() => mockTrips.filter((trip) => trip.organizerName.toLowerCase().includes(".") || Boolean(trip.organizerName)), []);
  const featuredSpots = useMemo(() => mockPlaces.slice(0, 4), []);

  if (isChecking) {
    return <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6"><LoadingSkeleton count={3} /></div>;
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-[#f8f8f5]">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="mb-8 rounded-2xl border border-neutral-200 bg-white p-6">
          <p className="text-sm text-neutral-600">Welcome back</p>
          <h1 className="text-3xl font-bold text-[#1A3A2A]">{user.name}</h1>
          <p className="mt-1 text-sm text-neutral-600">Manage your trips and favorite places from your dashboard.</p>
        </div>

        <div className="mb-6 flex gap-2">
          <button onClick={() => setTab("trips")} className={`rounded-full px-4 py-2 text-sm font-semibold transition ${tab === "trips" ? "bg-[#AAFF00] text-[#1A3A2A]" : "bg-white text-[#1A3A2A]"}`}>
            My Trips
          </button>
          <button onClick={() => setTab("spots")} className={`rounded-full px-4 py-2 text-sm font-semibold transition ${tab === "spots" ? "bg-[#AAFF00] text-[#1A3A2A]" : "bg-white text-[#1A3A2A]"}`}>
            My Spots
          </button>
        </div>

        {tab === "trips" ? (
          organizedTrips.length ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {organizedTrips.map((trip) => (
                <TripCard key={trip.id} trip={trip} />
              ))}
            </div>
          ) : (
            <EmptyState title="No trips yet" message="You have not created any trips yet." icon="compass" action={<Link href="/trips/create" className="rounded-full bg-[#AAFF00] px-4 py-2 text-sm font-semibold text-[#1A3A2A]">Create Trip</Link>} />
          )
        ) : featuredSpots.length ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredSpots.map((place) => (
              <PlaceCard key={place.id} place={place} />
            ))}
          </div>
        ) : (
          <EmptyState title="No spots yet" message="You have not saved or created any spots." icon="map" action={<Link href="/spots/create" className="rounded-full bg-[#AAFF00] px-4 py-2 text-sm font-semibold text-[#1A3A2A]">Add Spot</Link>} />
        )}
      </div>
    </div>
  );
}
