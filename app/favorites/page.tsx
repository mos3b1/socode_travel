"use client";

import { useCallback, useEffect, useState } from "react";
import { Search, Trash2 } from "lucide-react";
import { EmptyState } from "@/components/EmptyState";
import { LoadingSkeleton } from "@/components/LoadingSkeleton";
import {
  deleteFavoriteById,
  getFavoriteById,
  getFavoritesPage,
  getCitiesPage,
  type ApiFavoriteDto,
  type ApiCityDto,
} from "@/lib/api";
import { TripCard, type TripCardData } from "@/components/TripCard";
import { ConfirmModal } from "@/components/ConfirmModal";

function FavoriteCard({
  favorite,
  onDelete,
  deleting,
  cities,
}: {
  favorite: ApiFavoriteDto;
  onDelete: (id: number) => void;
  deleting: boolean;
  cities: ApiCityDto[];
}) {
  const cityName = cities.find(c => c.id === favorite.city)?.name || `City #${favorite.city}`;
  
  // Attempt to link back to the trip using 'place' if it holds the Trip UUID (common in this app's payload setup)
  const targetId = favorite.place && favorite.place !== "string" ? favorite.place : favorite.id;

  const tripData: TripCardData = {
    id: targetId,
    title: `Favorite • ${favorite.tripType || "Community"}`,
    description: favorite.preferences || "Saved favorite trip.",
    date: new Date().toISOString(),
    departureCity: cityName,
    currentParticipants: 0,
    maxParticipants: favorite.places?.length ?? 5,
    price: (favorite.budgetLevel || "").toLowerCase().includes("high") ? 6000 : 3000,
  };

  return (
    <div className="relative isolate group h-full">
      <TripCard trip={tripData} />
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          onDelete(favorite.id);
        }}
        disabled={deleting}
        className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-red-500 shadow-sm backdrop-blur-sm transition-all hover:scale-105 hover:bg-red-50 hover:text-red-600 disabled:opacity-60"
        aria-label="Delete Favorite"
      >
        <Trash2 className="h-5 w-5" />
      </button>
    </div>
  );
}

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState<ApiFavoriteDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [deletePromptId, setDeletePromptId] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  const [favoriteIdQuery, setFavoriteIdQuery] = useState("");
  const [singleFavorite, setSingleFavorite] = useState<ApiFavoriteDto | null>(null);
  const [cities, setCities] = useState<ApiCityDto[]>([]);

  const loadFavorites = useCallback(async (nextPage: number, isRefresh = false) => {
    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }

    try {
      setError("");
      setSuccess("");

      const response = await getFavoritesPage({ page: nextPage, size: 12 });
      setFavorites(response.content ?? []);
      setPage(response.number ?? 0);
      setTotalPages(Math.max(response.totalPages ?? 1, 1));
    } catch (requestError) {
      console.error(requestError);
      setError("Failed to load favorites from backend.");
      setFavorites([]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    const loadCities = async () => {
      try {
        const citiesRes = await getCitiesPage({ size: 100 });
        setCities(citiesRes.content || []);
      } catch (requestError) {
        console.error(requestError);
      }
    };

    void loadCities();
  }, []);

  useEffect(() => {
    void loadFavorites(0);
  }, [loadFavorites]);

  const onSearchById = async () => {
    const numericId = Number(favoriteIdQuery);
    if (!Number.isFinite(numericId) || numericId <= 0) {
      setError("Enter a valid favorite ID (number > 0).");
      setSingleFavorite(null);
      return;
    }

    try {
      setError("");
      setSuccess("");
      const found = await getFavoriteById(numericId);
      setSingleFavorite(found);
    } catch (requestError) {
      console.error(requestError);
      setSingleFavorite(null);
      setError(`Favorite #${numericId} not found or failed to load.`);
    }
  };

  const promptDeleteFavorite = (id: number) => setDeletePromptId(id);

  const executeDeleteFavorite = async () => {
    if (deletePromptId === null) return;
    const id = deletePromptId;
    setDeletePromptId(null);

    try {
      setDeletingId(id);
      setError("");
      setSuccess("");
      await deleteFavoriteById(id);
      setFavorites((prev) => prev.filter((item) => item.id !== id));
      if (singleFavorite?.id === id) {
        setSingleFavorite(null);
      }
      setSuccess(`Favorite #${id} deleted successfully.`);
      await loadFavorites(page, true);
    } catch (requestError) {
      console.error(requestError);
      setError(requestError instanceof Error ? requestError.message : "Failed to delete favorite.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="min-h-screen">
      <div className="rihla-shell px-4 py-10 sm:px-6">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-[#1f3c38]">Favorites</h1>
          <p className="mt-2 text-[#586664]">Favorites are created from trip details and managed here.</p>
        </div>

        <section className="rihla-panel mb-6 p-4">
          <p className="mb-3 text-sm font-semibold text-[#1f3c38]">Get Favorite by ID</p>
          <div className="flex flex-wrap gap-3">
            <input
              type="number"
              min={1}
              value={favoriteIdQuery}
              onChange={(event) => setFavoriteIdQuery(event.target.value)}
              placeholder="Favorite ID"
              className="w-52 rounded-xl border border-[#d7cebd] bg-[#fffef8] px-4 py-3 text-sm outline-none ring-[#1f6d60] focus:ring-2"
            />
            <button
              type="button"
              onClick={() => void onSearchById()}
              className="inline-flex items-center gap-2 rounded-xl bg-[#1f5e54] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#184d45]"
            >
              <Search className="h-4 w-4" />
              Search
            </button>
          </div>
        </section>

        {error ? (
          <p className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>
        ) : null}

        {success ? (
          <p className="mb-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{success}</p>
        ) : null}

        {singleFavorite ? (
          <section className="mb-8">
            <h2 className="mb-3 text-xl font-bold text-[#1f3c38]">Single Favorite Result</h2>
            <FavoriteCard favorite={singleFavorite} onDelete={promptDeleteFavorite} deleting={deletingId === singleFavorite.id} cities={cities} />
          </section>
        ) : null}

        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-bold text-[#1f3c38]">Favorites List</h2>
            <button
              type="button"
              onClick={() => void loadFavorites(page, true)}
              disabled={refreshing}
              className="rounded-xl border border-[#ccbea2] bg-[#fffdf8] px-4 py-2 text-sm font-semibold text-[#1f4a43] disabled:opacity-50"
            >
              {refreshing ? "Refreshing..." : "Refresh"}
            </button>
          </div>

          {loading ? (
            <LoadingSkeleton count={3} />
          ) : favorites.length ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {favorites.map((favorite) => (
                <FavoriteCard key={favorite.id} favorite={favorite} onDelete={promptDeleteFavorite} deleting={deletingId === favorite.id} cities={cities} />
              ))}
            </div>
          ) : (
            <EmptyState
              title="No favorites found"
              message="No favorite records were returned by the backend."
              icon="map"
            />
          )}
        </section>

        <div className="mt-8 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => void loadFavorites(Math.max(page - 1, 0))}
            disabled={page === 0 || loading || refreshing}
            className="rounded-full border border-[#ccbea2] bg-[#fffdf8] px-4 py-2 text-sm font-semibold text-[#1f4a43] disabled:opacity-40"
          >
            Prev
          </button>
          <span className="text-sm font-medium text-[#1f4a43]">Page {page + 1} / {totalPages}</span>
          <button
            type="button"
            onClick={() => void loadFavorites(Math.min(page + 1, totalPages - 1))}
            disabled={page >= totalPages - 1 || loading || refreshing}
            className="rounded-full border border-[#ccbea2] bg-[#fffdf8] px-4 py-2 text-sm font-semibold text-[#1f4a43] disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </div>

      <ConfirmModal
        isOpen={deletePromptId !== null}
        onClose={() => setDeletePromptId(null)}
        onConfirm={() => void executeDeleteFavorite()}
        title="Delete Favorite"
        message={`Are you sure you want to permanently delete favorite #${deletePromptId}? This action cannot be undone.`}
        isLoading={deletingId !== null}
      />
    </div>
  );
}