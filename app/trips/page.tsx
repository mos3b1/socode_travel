"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useMemo, useState } from "react";
import { EmptyState } from "@/components/EmptyState";
import { LoadingSkeleton } from "@/components/LoadingSkeleton";
import { TripCard } from "@/components/TripCard";
import { mockTrips } from "@/lib/mockData";

export default function TripsPage() {
  const [search, setSearch] = useState("");
  const [maxBudget, setMaxBudget] = useState("");
  const [loading, setLoading] = useState(false);

  const filtered = useMemo(() => {
    const budget = Number(maxBudget || 0);
    return mockTrips.filter((trip) => {
      const byText =
        trip.title.toLowerCase().includes(search.toLowerCase()) ||
        trip.departureCity.toLowerCase().includes(search.toLowerCase()) ||
        trip.placeName.toLowerCase().includes(search.toLowerCase());
      const byBudget = budget > 0 ? trip.price <= budget : true;
      return byText && byBudget;
    });
  }, [search, maxBudget]);

  useEffect(() => {
    if (!loading) return;
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, [loading]);

  return (
    <div className="min-h-screen bg-[#f8f8f5]">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-4xl font-bold text-[#1A3A2A]">Community Trips</h1>
            <p className="mt-2 text-neutral-600">Find a group and start your next journey.</p>
          </div>
          <Link href="/trips/create" className="rounded-full bg-[#AAFF00] px-5 py-3 text-sm font-semibold text-[#1A3A2A] transition hover:bg-[#97e600]">
            Create Trip
          </Link>
        </div>

        <div className="mb-6 grid grid-cols-1 gap-3 rounded-2xl border border-neutral-200 bg-white p-4 md:grid-cols-3">
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search title, destination, city"
            className="rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none ring-[#AAFF00] transition focus:ring-2"
          />
          <input
            value={maxBudget}
            onChange={(event) => setMaxBudget(event.target.value)}
            placeholder="Max budget (DZD)"
            type="number"
            className="rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none ring-[#AAFF00] transition focus:ring-2"
          />
          <button type="button" onClick={() => setLoading(true)} className="rounded-xl bg-[#1A3A2A] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#274b37]">
            Refresh
          </button>
        </div>

        <p className="mb-4 text-sm text-neutral-600">{filtered.length} trips found</p>

        {loading ? (
          <LoadingSkeleton count={6} />
        ) : filtered.length ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((trip) => (
              <TripCard key={trip.id} trip={trip} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="No trips match your search"
            message="Try a wider budget or another departure city."
            icon="compass"
            action={
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setMaxBudget("");
                }}
                className="rounded-full bg-[#AAFF00] px-4 py-2 text-sm font-semibold text-[#1A3A2A] transition hover:bg-[#97e600]"
              >
                Clear filters
              </button>
            }
          />
        )}
      </div>
    </div>
  );
}
