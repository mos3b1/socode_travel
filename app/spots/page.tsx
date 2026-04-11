"use client";

import Link from "next/link";
import { Suspense, useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { EmptyState } from "@/components/EmptyState";
import { LoadingSkeleton } from "@/components/LoadingSkeleton";
import { PlaceCard, type PlaceCardData } from "@/components/PlaceCard";
import { getPlacesPage, getCitiesPage, type ApiPlaceDto, type ApiCityDto } from "@/lib/api";

const PLACEHOLDER_IMAGE =
  "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1200&q=80";

function toUiPlace(place: ApiPlaceDto, cities: ApiCityDto[]): PlaceCardData {
  const image = place.imgs?.[0] && place.imgs[0] !== "string" ? place.imgs[0] : PLACEHOLDER_IMAGE;
  const cityName = cities.find(c => c.id === place.city)?.name || `City #${place.city}`;

  return {
    id: place.id,
    name: place.name,
    city: cityName,
    state: cityName,
    category: place.category,
    rating: Number(place.grade ?? 0),
    description: place.description,
    image,
  };
}

function SpotsContent() {
  const searchParams = useSearchParams();
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [places, setPlaces] = useState<PlaceCardData[]>([]);
  const [cities, setCities] = useState<ApiCityDto[]>([]);
  const [query, setQuery] = useState("");
  const [selectedState, setSelectedState] = useState("");

  const readLocalDraftSpots = (): PlaceCardData[] => {
    if (typeof window === "undefined") return [];

    try {
      const raw = window.localStorage.getItem("rihla_local_spots");
      if (!raw) return [];

      const parsed = JSON.parse(raw) as Array<{
        id: string;
        name: string;
        description: string;
        city: number;
        category: string;
        grade: number;
        image: string;
      }>;

      return parsed.map((item) => ({
        id: item.id,
        name: item.name,
        city: `City #${item.city}`,
        state: "Local Draft",
        category: item.category,
        rating: Number(item.grade ?? 0),
        description: item.description,
        image: item.image || PLACEHOLDER_IMAGE,
      }));
    } catch {
      return [];
    }
  };

  const fetchPlaces = useCallback(async (nextPage: number, refresh = false) => {
    if (refresh) {
      setIsRefreshing(true);
    } else {
      setIsLoading(true);
    }

    try {
      setError("");
      
      let fetchedCities = cities;
      if (fetchedCities.length === 0) {
        const citiesRes = await getCitiesPage({ size: 100 });
        fetchedCities = citiesRes.content || [];
        setCities(fetchedCities);
      }

      const response = await getPlacesPage({ page: nextPage, size: 12 });
      setPage(response.number);
      setTotalPages(Math.max(response.totalPages, 1));
      const backendPlaces = response.content.map(p => toUiPlace(p, fetchedCities));
      const localDraftPlaces = readLocalDraftSpots();
      setPlaces([...localDraftPlaces, ...backendPlaces]);
    } catch (fetchError) {
      setError("Failed to load places from backend.");
      setPlaces(readLocalDraftSpots());
      console.error(fetchError);
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, [cities]);

  useEffect(() => {
    void fetchPlaces(0);
  }, [fetchPlaces]);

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
    <div className="min-h-screen">
      <div className="rihla-shell px-4 py-10 sm:px-6">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-4xl font-bold text-[#1f3b37]">Explore Spots</h1>
            <p className="mt-2 text-[#556765]">Browse beautiful places across Algeria with instant filters.</p>
          </div>
          <Link href="/spots/create" className="rihla-btn rihla-btn-primary text-sm">
            Add Spot
          </Link>
        </div>

        <div className="rihla-panel mb-6 grid grid-cols-1 gap-3 p-4 md:grid-cols-3">
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search spots, cities, categories"
            className="rounded-xl border border-[#d7cebd] bg-[#fffef8] px-4 py-3 text-sm outline-none ring-[#1f6d60] transition focus:ring-2"
          />
          <select
            value={selectedState}
            onChange={(event) => setSelectedState(event.target.value)}
            className="rounded-xl border border-[#d7cebd] bg-[#fffef8] px-4 py-3 text-sm outline-none ring-[#1f6d60] transition focus:ring-2"
          >
            <option value="">All Wilayas</option>
            {cities.map((city) => (
              <option key={city.id} value={city.name}>
                {city.name}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => void fetchPlaces(page, true)}
            disabled={isRefreshing}
            className="rounded-xl bg-[#1f5e54] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#184d45]"
          >
            {isRefreshing ? "Refreshing..." : "Refresh"}
          </button>
        </div>

        {error ? (
          <p className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>
        ) : null}

        {searchParams.get("created") === "local" ? (
          <p className="mb-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
            Backend create is failing right now, so your spot was saved locally for testing and appears in this list.
          </p>
        ) : null}

        <div className="mb-4">
          <h2 className="text-xl font-bold text-[#1f3b37]">Spots Results</h2>
          <p className="mt-1 text-sm text-[#5a6765]">{filtered.length} spots found</p>
        </div>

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
          <span className="text-sm font-medium text-[#1f4a43]">
            Page {page + 1} / {totalPages}
          </span>
          <button
            type="button"
            onClick={() => void fetchPlaces(Math.min(page + 1, totalPages - 1))}
            disabled={page >= totalPages - 1 || isLoading || isRefreshing}
            className="rounded-full border border-[#ccbea2] bg-[#fffdf8] px-4 py-2 text-sm font-semibold text-[#1f4a43] disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}

export default function SpotsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen"><div className="rihla-shell px-4 py-10 sm:px-6"><LoadingSkeleton count={6} /></div></div>}>
      <SpotsContent />
    </Suspense>
  );
}
