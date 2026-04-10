"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { EmptyState } from "@/components/EmptyState";
import { LoadingSkeleton } from "@/components/LoadingSkeleton";
import { PlaceCard, type PlaceCardData } from "@/components/PlaceCard";
import { getPlacesPage, type ApiPlaceDto } from "@/lib/api";
import { mockStates } from "@/lib/mockData";

const PLACEHOLDER_IMAGE =
  "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1200&q=80";

function toUiPlace(place: ApiPlaceDto): PlaceCardData {
  const image = place.imgs?.[0] && place.imgs[0] !== "string" ? place.imgs[0] : PLACEHOLDER_IMAGE;

  return {
    id: place.id,
    name: place.name,
    city: `City #${place.city}`,
    state: "Unknown",
    category: place.category,
    rating: Number(place.grade ?? 0),
    description: place.description,
    image,
  };
}

export default function SpotsPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [places, setPlaces] = useState<PlaceCardData[]>([]);
  const [query, setQuery] = useState("");
  const [selectedState, setSelectedState] = useState("");

  const fetchPlaces = async (nextPage: number, refresh = false) => {
    if (refresh) {
      setIsRefreshing(true);
    } else {
      setIsLoading(true);
    }

    try {
      setError("");
      const response = await getPlacesPage({ page: nextPage, size: 12 });
      setPage(response.number);
      setTotalPages(Math.max(response.totalPages, 1));
      setPlaces(response.content.map(toUiPlace));
    } catch (fetchError) {
      setError("Failed to load places from backend.");
      setPlaces([]);
      console.error(fetchError);
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    void fetchPlaces(0);
  }, []);

  const filtered = useMemo(() => {
    return places.filter((item) => {
      const matchesQuery =
        item.name.toLowerCase().includes(query.toLowerCase()) ||
        item.description.toLowerCase().includes(query.toLowerCase()) ||
        item.city.toLowerCase().includes(query.toLowerCase());
      const matchesState = selectedState ? item.state === selectedState : true;
      return matchesQuery && matchesState;
    });
  }, [places, query, selectedState]);

  return (
    <div className="min-h-screen bg-[#f8f8f5]">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-4xl font-bold text-[#1A3A2A]">Explore Spots</h1>
            <p className="mt-2 text-neutral-600">Browse beautiful places across Algeria with instant filters.</p>
          </div>
          <Link href="/spots/create" className="rounded-full bg-[#AAFF00] px-5 py-3 text-sm font-semibold text-[#1A3A2A] transition hover:bg-[#97e600]">
            Add Spot
          </Link>
        </div>

        <div className="mb-6 grid grid-cols-1 gap-3 rounded-2xl border border-neutral-200 bg-white p-4 md:grid-cols-3">
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search spots, cities, categories"
            className="rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none ring-[#AAFF00] transition focus:ring-2"
          />
          <select
            value={selectedState}
            onChange={(event) => setSelectedState(event.target.value)}
            className="rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none ring-[#AAFF00] transition focus:ring-2"
          >
            <option value="">All Wilayas</option>
            {mockStates.map((state) => (
              <option key={state.id} value={state.name}>
                {state.name}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => void fetchPlaces(page, true)}
            disabled={isRefreshing}
            className="rounded-xl bg-[#1A3A2A] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#274b37]"
          >
            {isRefreshing ? "Refreshing..." : "Refresh"}
          </button>
        </div>

        {error ? (
          <p className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>
        ) : null}

        <p className="mb-4 text-sm text-neutral-600">{filtered.length} spots found</p>

        {isLoading ? (
          <LoadingSkeleton count={6} />
        ) : filtered.length ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((place) => (
              <PlaceCard key={place.id} place={place} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="No spots match your filters"
            message="Try another city, category, or wilaya and explore more destinations."
            icon="map"
            action={
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setSelectedState("");
                }}
                className="rounded-full bg-[#AAFF00] px-4 py-2 text-sm font-semibold text-[#1A3A2A] transition hover:bg-[#97e600]"
              >
                Reset filters
              </button>
            }
          />
        )}

        <div className="mt-8 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => void fetchPlaces(Math.max(page - 1, 0))}
            disabled={page === 0 || isLoading || isRefreshing}
            className="rounded-full border border-neutral-300 px-4 py-2 text-sm font-semibold text-[#1A3A2A] disabled:opacity-40"
          >
            Prev
          </button>
          <span className="text-sm font-medium text-[#1A3A2A]">
            Page {page + 1} / {totalPages}
          </span>
          <button
            type="button"
            onClick={() => void fetchPlaces(Math.min(page + 1, totalPages - 1))}
            disabled={page >= totalPages - 1 || isLoading || isRefreshing}
            className="rounded-full border border-neutral-300 px-4 py-2 text-sm font-semibold text-[#1A3A2A] disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
