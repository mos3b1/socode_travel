"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { EmptyState } from "@/components/EmptyState";
import { LoadingSkeleton } from "@/components/LoadingSkeleton";
import { TripCard, type TripCardData } from "@/components/TripCard";
import { getTripsPage, type ApiTripDto } from "@/lib/api";

function resolveTripPrice(rawBudgetLevel: string | undefined) {
  const normalized = (rawBudgetLevel ?? "").toLowerCase().trim();

  // If backend sends a numeric budget string like "2500" or "2500 DZD", prefer that value.
  const numericMatch = normalized.match(/\d+(?:\.\d+)?/);
  if (numericMatch) {
    const parsed = Number(numericMatch[0]);
    if (Number.isFinite(parsed) && parsed >= 0) {
      return parsed;
    }
  }

  if (normalized.includes("high")) return 6000;
  if (normalized.includes("medium")) return 3000;
  return 1000;
}

function parseMaxBudgetInput(rawInput: string) {
  const trimmed = rawInput.trim();
  const parsed = Number(trimmed);
  if (!Number.isFinite(parsed) || parsed <= 0) return null;

  // UX shorthand: 1-2 digits are interpreted as thousands (e.g. 10 => 10,000 DZD).
  if (/^\d{1,2}$/.test(trimmed)) {
    return parsed * 1000;
  }

  return parsed;
}

function toUiTrip(trip: ApiTripDto): TripCardData | null {
  const tripId = trip.tripId?.trim();
  if (!tripId || tripId === "undefined" || tripId === "null") {
    return null;
  }

  const price = resolveTripPrice(trip.budgetLevel);
  
  // Use matchTrip data if available, otherwise fall back to defaults
  const matchTrip = trip.matchTrip;
  const currentPeople = matchTrip?.currentPeople ?? trip.places?.length ?? 0;
  const maxPeople = matchTrip?.maxPeople ?? Math.max(currentPeople + 2, 6);

  return {
    id: tripId,
    title: matchTrip?.title || `${trip.tripType || "Community"} Trip`,
    description: matchTrip?.description || trip.preferences || "Community trip from trip-controller backend data.",
    date: matchTrip?.tripDate || trip.createdAt,
    departureCity: `City #${trip.city}`,
    currentParticipants: currentPeople,
    maxParticipants: maxPeople,
    price,
  };
}

export default function TripsPage() {
  const [search, setSearch] = useState("");
  const [maxBudget, setMaxBudget] = useState("");
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [trips, setTrips] = useState<TripCardData[]>([]);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const appliedMaxBudget = useMemo(() => parseMaxBudgetInput(maxBudget), [maxBudget]);

  const loadTrips = useCallback(async (nextPage = 0, isRefresh = false) => {
    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }

    try {
      setError("");
      const response = await getTripsPage({ page: nextPage, size: 12, sort: ["createdAt,desc"] });
      setTrips(
        (response.content ?? [])
          .map(toUiTrip)
          .filter((trip): trip is TripCardData => Boolean(trip)),
      );
      setPage(response.number ?? 0);
      setTotalPages(Math.max(response.totalPages ?? 1, 1));
    } catch (requestError) {
      console.error(requestError);
      setError("Failed to load trips from backend.");
      setTrips([]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  const filtered = useMemo(() => {
    const parsedBudget = parseMaxBudgetInput(maxBudget);
    const hasBudgetFilter = parsedBudget !== null;

    return trips.filter((trip) => {
      const byText =
        trip.title.toLowerCase().includes(search.toLowerCase()) ||
        trip.departureCity.toLowerCase().includes(search.toLowerCase()) ||
        trip.description.toLowerCase().includes(search.toLowerCase());

      const byBudget = hasBudgetFilter ? trip.price <= Number(parsedBudget) : true;
      return byText && byBudget;
    });
  }, [maxBudget, search, trips]);

  useEffect(() => {
    void loadTrips(0);
  }, [loadTrips]);

  return (
    <div className="min-h-screen">
      <div className="rihla-shell px-4 py-10 sm:px-6">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-4xl font-bold text-[#1f3b37]">Community Trips</h1>
            <p className="mt-2 text-[#556765]">Find a group and start your next journey.</p>
          </div>
          <Link href="/trips/create" className="rihla-btn rihla-btn-primary text-sm">
            Create Trip
          </Link>
        </div>

        <div className="rihla-panel mb-6 grid grid-cols-1 gap-3 p-4 md:grid-cols-3">
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search title, destination, city"
            className="rounded-xl border border-[#d7cebd] bg-[#fffef8] px-4 py-3 text-sm outline-none ring-[#1f6d60] transition focus:ring-2"
          />
          <input
            value={maxBudget}
            onChange={(event) => setMaxBudget(event.target.value)}
            placeholder="Max budget (DZD)"
            type="number"
            className="rounded-xl border border-[#d7cebd] bg-[#fffef8] px-4 py-3 text-sm outline-none ring-[#1f6d60] transition focus:ring-2"
          />
          <button type="button" onClick={() => void loadTrips(page, true)} className="rounded-xl bg-[#1f5e54] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#184d45]">
            {refreshing ? "Refreshing..." : "Refresh"}
          </button>
        </div>

        {error ? (
          <p className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>
        ) : null}

        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#ddd5c6] bg-[#fffdf8]/80 px-4 py-3">
          <p className="text-sm font-semibold text-[#1f3b37]">
            Showing {filtered.length} trips
          </p>
          {appliedMaxBudget ? (
            <p className="rounded-full border border-[#d4c6aa] bg-[#f8f1e4] px-3 py-1 text-xs font-semibold text-[#4d5f5c]">
              Max budget: {appliedMaxBudget.toLocaleString("en-US")} DZD
            </p>
          ) : (
            <p className="text-xs text-[#6a7573]">No budget limit</p>
          )}
        </div>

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

        <div className="mt-8 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => void loadTrips(Math.max(page - 1, 0))}
            disabled={page === 0 || loading || refreshing}
            className="rounded-full border border-[#ccbea2] bg-[#fffdf8] px-4 py-2 text-sm font-semibold text-[#1f4a43] disabled:opacity-40"
          >
            Prev
          </button>
          <span className="text-sm font-medium text-[#1f4a43]">
            Page {page + 1} / {totalPages}
          </span>
          <button
            type="button"
            onClick={() => void loadTrips(Math.min(page + 1, totalPages - 1))}
            disabled={page >= totalPages - 1 || loading || refreshing}
            className="rounded-full border border-[#ccbea2] bg-[#fffdf8] px-4 py-2 text-sm font-semibold text-[#1f4a43] disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
