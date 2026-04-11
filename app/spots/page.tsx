"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import Link from "next/link";
import {
  MapPin,
  Search,
  SlidersHorizontal,
  X,
  RefreshCw,
  Star,
  Users,
  ChevronLeft,
  ChevronRight,
  Compass,
  Sparkles,
  Mountain,
  Waves,
  Landmark,
  TreePine,
  Church,
  Building2,
  Sunset,
  Globe2,
} from "lucide-react";
import { getPlacesPage, type ApiPlaceDto } from "@/lib/api";
import { mockStates } from "@/lib/mockData";
import { PlaceCard } from "@/components/PlaceCard";
import { LoadingSkeleton } from "@/components/LoadingSkeleton";
import { EmptyState } from "@/components/EmptyState";
import { type PlaceCardData } from "@/components/PlaceCard";

// ─── Constants ────────────────────────────────────────────────────────────────
const PLACEHOLDER_IMAGE = "/home.png";

const PAGE_SIZE = 9;

const CATEGORIES = [
  { label: "All",        icon: Globe2,    value: ""          },
  { label: "Historical", icon: Landmark,  value: "Historical"},
  { label: "Natural",    icon: TreePine,  value: "Natural"   },
  { label: "Cultural",   icon: Building2, value: "Cultural"  },
  { label: "Religious",  icon: Church,    value: "Religious" },
  { label: "Desert",     icon: Sunset,    value: "Desert"    },
  { label: "Beach",      icon: Waves,     value: "Beach"     },
  { label: "Mountain",   icon: Mountain,  value: "Mountain"  },
];


// ─── Utils ────────────────────────────────────────────────────────────────────

function toUiPlace(place: ApiPlaceDto): PlaceCardData {
  const image =
    place.imgs?.[0] && place.imgs[0] !== "string"
      ? place.imgs[0]
      : PLACEHOLDER_IMAGE;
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

// ─── Sub-components ───────────────────────────────────────────────────────────

function HeroStat({
  value,
  label,
}: {
  value: string | number;
  label: string;
}) {
  return (
    <div className="flex flex-col items-center gap-0.5">
      <span className="text-2xl font-semibold text-white tabular-nums">
        {value}
      </span>
      <span className="text-xs text-white/50 uppercase tracking-widest">
        {label}
      </span>
    </div>
  );
}

function CategoryChip({
  label,
  icon: Icon,
  active,
  onClick,
}: {
  label: string;
  icon: React.ElementType;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={[
        "inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 whitespace-nowrap border",
        active
          ? "bg-[#0F4C75] text-white border-[#0F4C75] shadow-sm"
          : "bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:text-slate-900 hover:bg-slate-50",
      ].join(" ")}
    >
      <Icon className="w-3.5 h-3.5" />
      {label}
    </button>
  );
}

function FilterLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="block text-xs font-semibold uppercase tracking-widest text-slate-400 mb-2">
      {children}
    </span>
  );
}

function PageButton({
  children,
  active,
  disabled,
  onClick,
}: {
  children: React.ReactNode;
  active?: boolean;
  disabled?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={[
        "w-9 h-9 flex items-center justify-center rounded-lg text-sm font-medium transition-all duration-150",
        active
          ? "bg-[#0F4C75] text-white"
          : disabled
          ? "text-slate-300 cursor-not-allowed"
          : "text-slate-600 hover:bg-slate-100 hover:text-slate-900",
      ].join(" ")}
    >
      {children}
    </button>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function SpotsPage() {
  const [isLoading, setIsLoading]       = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [error, setError]               = useState("");
  const [page, setPage]                 = useState(0);
  const [totalPages, setTotalPages]     = useState(1);
  const [places, setPlaces]             = useState<PlaceCardData[]>([]);

  // Filters
  const [query, setQuery]               = useState("");
  const [selectedWilaya, setSelectedWilaya] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedRating, setSelectedRating]     = useState("");

  // ── Fetch ──────────────────────────────────────────────────────────────────

  const fetchPlaces = useCallback(async (nextPage: number, refresh = false) => {
    refresh ? setIsRefreshing(true) : setIsLoading(true);
    try {
      setError("");
      const res = await getPlacesPage({ page: nextPage, size: PAGE_SIZE });
      setPage(res.number);
      setTotalPages(Math.max(res.totalPages, 1));
      setPlaces(res.content.map(toUiPlace));
    } catch (err) {
      setError("Failed to load places.");
      setPlaces([]);
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => { void fetchPlaces(0); }, [fetchPlaces]);

  // ── Filter ─────────────────────────────────────────────────────────────────

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    const minRating = parseFloat(selectedRating) || 0;
    return places.filter((p) => {
      const matchQ =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.city.toLowerCase().includes(q);
      const matchW = !selectedWilaya || p.state === selectedWilaya;
      const matchC = !selectedCategory || p.category === selectedCategory;
      const matchR = !minRating || p.rating >= minRating;
      return matchQ && matchW && matchC && matchR;
    });
  }, [places, query, selectedWilaya, selectedCategory, selectedRating]);

  const paged = useMemo(() => {
    const start = page * PAGE_SIZE;
    return filtered.slice(start, start + PAGE_SIZE);
  }, [filtered, page]);

  const clientTotalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));

  const resetFilters = () => {
    setQuery("");
    setSelectedWilaya("");
    setSelectedCategory("");
    setSelectedRating("");
    setPage(0);
  };

  const hasActiveFilters =
    !!query || !!selectedWilaya || !!selectedCategory || !!selectedRating;

  // ── Render ─────────────────────────────────────────────────────────────────

  return (
    <div className="min-h-screen bg-slate-50 font-[family-name:var(--font-geist-sans,ui-sans-serif)]">

      {/* ── Hero ── */}
      <div className="relative overflow-hidden bg-[#0A2E44]">
        {/* decorative circles */}
        <div className="pointer-events-none absolute -top-20 -right-20 w-96 h-96 rounded-full bg-[#0F4C75]/40 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-1/3 w-64 h-64 rounded-full bg-[#1B6CA8]/20 blur-2xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-10">
          {/* eyebrow */}
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/15 text-white/70 text-[11px] font-semibold uppercase tracking-[0.18em] px-4 py-1.5 rounded-full mb-5">
            <Compass className="w-3.5 h-3.5" />
            Explore Algeria
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
            <div className="max-w-2xl">
              <h1 className="text-4xl sm:text-5xl font-semibold text-white leading-[1.1] tracking-tight mb-4">
                Discover beautiful{" "}
                <span className="text-[#4DB8D4]">spots</span>{" "}
                across Algeria
              </h1>
              <p className="text-white/55 text-base sm:text-lg leading-relaxed max-w-xl">
                Filter by wilaya, search by keyword, and explore destinations —
                from ancient Roman ruins to sweeping Saharan dunes.
              </p>
              <div className="flex flex-wrap gap-3 mt-6">
                <Link
                  href="/spots/create"
                  className="inline-flex items-center gap-2 bg-[#4DB8D4] hover:bg-[#3DAEC9] text-[#0A2E44] text-sm font-semibold px-5 py-2.5 rounded-full transition-colors duration-200"
                >
                  <Sparkles className="w-4 h-4" />
                  Add a spot
                </Link>
                <button
                  onClick={() => setIsSidebarOpen(true)}
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/15 border border-white/20 text-white text-sm font-medium px-5 py-2.5 rounded-full transition-colors duration-200 lg:hidden"
                >
                  <SlidersHorizontal className="w-4 h-4" />
                  Filters
                </button>
              </div>
            </div>

            {/* stats */}
            <div className="flex items-center gap-8 bg-white/8 border border-white/10 rounded-2xl px-8 py-5 backdrop-blur-sm self-start lg:self-auto shrink-0">
              <HeroStat value={places.length} label="Spots" />
              <div className="w-px h-10 bg-white/15" />
              <HeroStat
                value={new Set(mockStates.map((s) => s.name)).size}
                label="Wilayas"
              />
              <div className="w-px h-10 bg-white/15" />
              <HeroStat
                value={new Set(places.map((p) => p.category)).size || "8"}
                label="Categories"
              />
            </div>
          </div>
        </div>

        {/* bottom fade */}
        <div className="h-8 bg-gradient-to-b from-transparent to-slate-50" />
      </div>

      {/* ── Body ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-7">

          {/* ── Sidebar (desktop) ── */}
          <aside className="hidden lg:block w-64 shrink-0 self-start sticky top-6">
            <SidebarContent
              query={query}
              setQuery={setQuery}
              selectedWilaya={selectedWilaya}
              setSelectedWilaya={setSelectedWilaya}
              selectedRating={selectedRating}
              setSelectedRating={setSelectedRating}
              hasActiveFilters={hasActiveFilters}
              isRefreshing={isRefreshing}
              onRefresh={() => void fetchPlaces(page, true)}
              onReset={resetFilters}
            />
          </aside>

          {/* ── Mobile sidebar overlay ── */}
          {isSidebarOpen && (
            <div className="fixed inset-0 z-50 lg:hidden">
              <div
                className="absolute inset-0 bg-black/40 backdrop-blur-sm"
                onClick={() => setIsSidebarOpen(false)}
              />
              <div className="absolute right-0 top-0 bottom-0 w-80 bg-white shadow-2xl overflow-y-auto">
                <div className="flex items-center justify-between p-5 border-b border-slate-100">
                  <span className="text-sm font-semibold text-slate-700">
                    Filters
                  </span>
                  <button
                    onClick={() => setIsSidebarOpen(false)}
                    className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="p-5">
                  <SidebarContent
                    query={query}
                    setQuery={setQuery}
                    selectedWilaya={selectedWilaya}
                    setSelectedWilaya={setSelectedWilaya}
                    selectedRating={selectedRating}
                    setSelectedRating={setSelectedRating}
                    hasActiveFilters={hasActiveFilters}
                    isRefreshing={isRefreshing}
                    onRefresh={() => void fetchPlaces(page, true)}
                    onReset={resetFilters}
                  />
                </div>
              </div>
            </div>
          )}

          {/* ── Main ── */}
          <main className="min-w-0 flex-1">

            {/* Category chips */}
            <div className="flex gap-2 overflow-x-auto pb-2 mb-5 scrollbar-hide snap-x">
              {CATEGORIES.map((cat) => (
                <div key={cat.value} className="snap-start shrink-0">
                  <CategoryChip
                    label={cat.label}
                    icon={cat.icon}
                    active={selectedCategory === cat.value}
                    onClick={() => {
                      setSelectedCategory(cat.value);
                      setPage(0);
                    }}
                  />
                </div>
              ))}
            </div>

            {/* Results bar */}
            <div className="flex items-center justify-between mb-5 bg-white border border-slate-200 rounded-xl px-4 py-2.5">
              <p className="text-sm text-slate-500">
                <span className="font-semibold text-slate-800">
                  {filtered.length}
                </span>{" "}
                {filtered.length === 1 ? "spot" : "spots"} found
                {hasActiveFilters && (
                  <button
                    onClick={resetFilters}
                    className="ml-3 text-xs text-[#0F4C75] hover:underline font-medium"
                  >
                    Clear filters
                  </button>
                )}
              </p>
              <p className="text-sm text-slate-400">
                Page{" "}
                <span className="font-medium text-slate-700">{page + 1}</span>
                {" / "}
                <span className="font-medium text-slate-700">
                  {clientTotalPages}
                </span>
              </p>
            </div>

            {/* Error */}
            {error && (
              <div className="mb-5 flex items-center gap-3 bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-xl">
                <X className="w-4 h-4 shrink-0" />
                {error}
              </div>
            )}

            {/* Grid */}
            {isLoading ? (
              <LoadingSkeleton count={PAGE_SIZE} />
            ) : paged.length ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {paged.map((place) => (
                  <PlaceCard key={place.id} place={place} />
                ))}
              </div>
            ) : (
              <EmptyState
                title="No spots match your filters"
                message="Try a different wilaya, keyword, category, or rating to discover more."
                icon="map"
                action={
                  <button
                    onClick={resetFilters}
                    className="inline-flex items-center gap-2 bg-[#0F4C75] hover:bg-[#0A3A5C] text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    Reset filters
                  </button>
                }
              />
            )}

            {/* Pagination */}
            {!isLoading && filtered.length > 0 && (
              <div className="flex items-center justify-center gap-1 mt-8">
                <PageButton
                  disabled={page === 0}
                  onClick={() => setPage((p) => Math.max(p - 1, 0))}
                >
                  <ChevronLeft className="w-4 h-4" />
                </PageButton>

                {Array.from({ length: clientTotalPages }, (_, i) => {
                  const show =
                    i === 0 ||
                    i === clientTotalPages - 1 ||
                    Math.abs(i - page) <= 1;
                  const ellipsis =
                    Math.abs(i - page) === 2 && i !== 0 && i !== clientTotalPages - 1;
                  if (ellipsis)
                    return (
                      <span key={i} className="w-9 h-9 flex items-center justify-center text-slate-400 text-sm">
                        …
                      </span>
                    );
                  if (!show) return null;
                  return (
                    <PageButton key={i} active={i === page} onClick={() => setPage(i)}>
                      {i + 1}
                    </PageButton>
                  );
                })}

                <PageButton
                  disabled={page >= clientTotalPages - 1}
                  onClick={() => setPage((p) => Math.min(p + 1, clientTotalPages - 1))}
                >
                  <ChevronRight className="w-4 h-4" />
                </PageButton>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}

// ─── Sidebar content (shared between desktop + mobile drawer) ─────────────────

interface SidebarContentProps {
  query: string;
  setQuery: (v: string) => void;
  selectedWilaya: string;
  setSelectedWilaya: (v: string) => void;
  selectedRating: string;
  setSelectedRating: (v: string) => void;
  hasActiveFilters: boolean;
  isRefreshing: boolean;
  onRefresh: () => void;
  onReset: () => void;
}

function SidebarContent({
  query,
  setQuery,
  selectedWilaya,
  setSelectedWilaya,
  hasActiveFilters,
  isRefreshing,
  onRefresh,
  onReset,
}: SidebarContentProps) {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
      {/* header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
            Filters
          </p>
          <p className="text-sm font-medium text-slate-700 mt-0.5">
            Refine spots
          </p>
        </div>
        <button
          onClick={onRefresh}
          disabled={isRefreshing}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-800 bg-slate-50 hover:bg-slate-100 border border-slate-200 px-3 py-1.5 rounded-full transition-colors disabled:opacity-50"
        >
          <RefreshCw
            className={`w-3 h-3 ${isRefreshing ? "animate-spin" : ""}`}
          />
          {isRefreshing ? "Loading…" : "Refresh"}
        </button>
      </div>

      <div className="p-5 space-y-5">
        {/* Search */}
        <div>
          <FilterLabel>Search</FilterLabel>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Name, city, keyword…"
              className="w-full pl-9 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0F4C75]/20 focus:border-[#0F4C75] transition-all"
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Wilaya */}
        <div>
          <FilterLabel>Wilaya</FilterLabel>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
            <select
              value={selectedWilaya}
              onChange={(e) => setSelectedWilaya(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-800 appearance-none focus:outline-none focus:ring-2 focus:ring-[#0F4C75]/20 focus:border-[#0F4C75] transition-all cursor-pointer"
            >
              <option value="">All wilayas</option>
              {mockStates.map((s) => (
                <option key={s.id} value={s.name}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Reset */}
        {hasActiveFilters && (
          <button
            onClick={onReset}
            className="w-full py-2.5 text-sm font-medium text-slate-600 border border-slate-200 rounded-xl hover:border-slate-300 hover:text-slate-800 hover:bg-slate-50 transition-all"
          >
            Reset all filters
          </button>
        )}
      </div>

      {/* tip */}
      <div className="mx-5 mb-5 bg-[#0F4C75]/5 border border-[#0F4C75]/10 rounded-xl p-4">
        <p className="text-xs font-semibold text-[#0F4C75] mb-1">
          Pro tip
        </p>
        <p className="text-xs text-slate-500 leading-relaxed">
          Select a wilaya first, then combine with a keyword and rating for
          faster browsing.
        </p>
      </div>
    </div>
  );
}