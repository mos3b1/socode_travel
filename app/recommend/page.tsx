"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { generatePlaceGroups, getCitiesPage, type ApiPlaceDto, type GenerateGroupsPayload, type GeneratedGroup, type ApiCityDto } from "@/lib/api";
import { PlaceCard, type PlaceCardData } from "@/components/PlaceCard";
import { EmptyState } from "@/components/EmptyState";
import { LoadingSkeleton } from "@/components/LoadingSkeleton";
import { Sparkles, MapPin, Users, Wallet } from "lucide-react";

const PLACEHOLDER_IMAGE =
  "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1200&q=80";

const PRICE_OPTIONS = [
  { value: "low", label: "Low Budget" },
  { value: "medium", label: "Medium Budget" },
  { value: "high", label: "High Budget" },
];

const GROUP_SIZE_OPTIONS = [
  { value: 3, label: "3 Places" },
  { value: 5, label: "5 Places" },
  { value: 7, label: "7 Places" },
  { value: 10, label: "10 Places" },
];

const TYPE_OPTIONS = [
  "",
  "TOURIST_LANDMARK",
  "BEACH",
  "RESTAURANT",
  "ZOO",
  "HISTORICAL_SITE",
  "MUSEUM",
  "PARK",
  "MOUNTAIN",
  "FOREST",
  "WATERFALL",
  "ENTERTAINMENT",
  "SHOPPING_MALL",
];

function toUiPlace(place: ApiPlaceDto, cities: ApiCityDto[]): PlaceCardData {
  const image = place.imgs?.[0] && place.imgs[0] !== "string" ? place.imgs[0] : PLACEHOLDER_IMAGE;
  const cityName = cities.find(c => c.id === place.city)?.name || `City #${place.city}`;

  return {
    id: place.id,
    name: place.name,
    city: cityName,
    state: "Generated",
    category: place.category,
    rating: Number(place.grade ?? 0),
    description: place.description,
    image,
  };
}

// We will use the backend for generate-groups

export default function RecommendPage() {
  const [cities, setCities] = useState<ApiCityDto[]>([]);
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [groups, setGroups] = useState<GeneratedGroup[]>([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [formData, setFormData] = useState<GenerateGroupsPayload>({
    cityId: 2,  // Changed to 2 (Bejaia) - backend has spots for this city
    hasParking: true,
    isFamilyFriendly: true,
    priceRange: "low",
    // Don't include type initially - will be undefined
    groupSize: 5,
  });

  useEffect(() => {
    async function loadCities() {
      try {
        const res = await getCitiesPage({ size: 100 });
        setCities(res.content || []);
      } catch (err) {
        console.error("Failed to fetch cities", err);
      }
    }
    void loadCities();
  }, []);

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      void handleSubmit();
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    setError("");
    setGroups([]);
    setHasSearched(true);

    try {
      console.log("Fetching recommendations from backend:", formData);
      const generatedGroups = await generatePlaceGroups(formData);
      console.log("Generated groups:", generatedGroups);
      
      setGroups(generatedGroups || []);
      
      if (!generatedGroups || generatedGroups.length === 0) {
        setError("Could not find recommendations matching your criteria.");
      }
    } catch (err) {
      console.error("Error generating recommendations:", err);
      setError(err instanceof Error ? err.message : "Failed to generate recommendations");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setStep(1);
    setGroups([]);
    setError("");
    setHasSearched(false);
  };

  if (hasSearched && groups.length === 0 && !loading) {
    // No results found
    return (
      <div className="min-h-screen">
        <div className="rihla-shell px-4 py-10 sm:px-6">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-[#1f3c38]">
              <Sparkles className="inline-block h-8 w-8 text-[#d8a84c] mr-2" />
              Recommendations
            </h1>
          </div>
          
          <div className="rihla-panel p-8">
            <EmptyState
              title="No Recommendations Found"
              message={`We couldn't find any places matching your criteria: ${cities.find(c => c.id === formData.cityId)?.name || `City #${formData.cityId}`} • ${formData.isFamilyFriendly ? "Family" : "Friends"} • ${PRICE_OPTIONS.find(p => p.value === formData.priceRange)?.label}. Try different filters or browse all spots.`}
              icon="compass"
              action={
                <div className="flex gap-3">
                  <button
                    onClick={handleReset}
                    className="rounded-full border border-[#ccbea2] bg-[#fffef8] px-5 py-3 text-sm font-semibold text-[#1f4a43] transition hover:border-[#1f6d60]"
                  >
                    Try Again
                  </button>
                  <Link href="/spots" className="rihla-btn rihla-btn-primary text-sm">
                    Browse All Spots
                  </Link>
                </div>
              }
            />
          </div>
        </div>
      </div>
    );
  }

  if (groups.length > 0) {
    return (
      <div className="min-h-screen">
        <div className="rihla-shell px-4 py-10 sm:px-6">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-[#1f3c38]">
                <Sparkles className="inline-block h-8 w-8 text-[#d8a84c] mr-2" />
                Recommended Places
              </h1>
              <p className="mt-2 text-[#556765]">
                Based on your preferences: {cities.find(c => c.id === formData.cityId)?.name || `City #${formData.cityId}`} 
                • {formData.isFamilyFriendly ? "Family" : "Friends"} trip 
                • {PRICE_OPTIONS.find(p => p.value === formData.priceRange)?.label}
              </p>
              <p className="mt-2 text-sm text-[#1f6d60] bg-[#e9f2ef] px-3 py-1 rounded-full inline-block">
                ✨ Smart filtering: {groups.reduce((acc, g) => acc + g.places.length, 0)} places from {cities.find(c => c.id === formData.cityId)?.name || `City #${formData.cityId}`}
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={handleReset}
                className="rounded-full border border-[#ccbea2] bg-[#fffef8] px-5 py-3 text-sm font-semibold text-[#1f4a43] transition hover:border-[#1f6d60]"
              >
                Start Over
              </button>
              <Link href="/trips/create" className="rihla-btn rihla-btn-primary text-sm">
                Create Trip
              </Link>
            </div>
          </div>

          {groups.map((group, groupIndex) => (
            <section key={groupIndex} className="mb-10">
              <div className="rihla-panel p-6 mb-6">
                <h2 className="text-2xl font-bold text-[#1f3c38] mb-2">
                  Group {groupIndex + 1}: {group.places.length} Places
                </h2>
                <div className="flex flex-wrap gap-2 text-sm text-[#5a6664]">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#e9f2ef] px-3 py-1">
                    <MapPin className="h-4 w-4 text-[#1f6d60]" />
                    City #{group.filters.cityId}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#e9f2ef] px-3 py-1">
                    <Users className="h-4 w-4 text-[#1f6d60]" />
                    {group.filters.isFamilyFriendly ? "Family" : "Friends"}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#e9f2ef] px-3 py-1">
                    <Wallet className="h-4 w-4 text-[#1f6d60]" />
                    {group.filters.priceRange}
                  </span>
                  {group.filters.type && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#e9f2ef] px-3 py-1">
                      {group.filters.type}
                    </span>
                  )}
                </div>
              </div>

              {group.places.length > 0 ? (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {group.places.map((place) => (
                    <PlaceCard key={place.id} place={toUiPlace(place, cities)} />
                  ))}
                </div>
              ) : (
                <EmptyState
                  title="No places found"
                  message="This group returned no places matching your criteria."
                  icon="map"
                />
              )}
            </section>
          ))}

          <div className="mt-8 flex justify-center">
            <Link href="/spots" className="rihla-btn rihla-btn-secondary px-6 py-3 text-sm mr-3">
              Browse All Spots
            </Link>
            <button
              onClick={handleReset}
              className="rihla-btn rihla-btn-primary px-6 py-3 text-sm"
            >
              <Sparkles className="h-4 w-4 mr-2" />
              Get New Recommendations
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <div className="rihla-shell max-w-2xl px-4 py-10 sm:px-6">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-3xl font-bold text-[#1f3c38]">
            <Sparkles className="inline-block h-8 w-8 text-[#d8a84c] mr-2" />
            Recommend Places
          </h1>
          <Link href="/" className="text-sm font-semibold text-[#1f5e54] hover:text-[#184942]">
            Back
          </Link>
        </div>

        <div className="rihla-panel p-6">
          <div className="mb-6 flex items-center justify-between">
            <div className="flex gap-2">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className={`h-2 w-12 rounded-full ${
                    i <= step ? "bg-[#1f6d60]" : "bg-[#d7cebd]"
                  }`}
                />
              ))}
            </div>
            <span className="text-sm text-[#5a6664]">Step {step} of 3</span>
          </div>

          {step === 1 && (
            <div className="space-y-6">
              <div>
                <label className="mb-4 block text-xl font-bold text-[#1f3c38]">
                  <MapPin className="inline-block h-6 w-6 text-[#1f6d60] mr-2" />
                  Which city are you going to?
                </label>
                <p className="mb-4 text-sm text-[#5a6664]">
                  Select the wilaya (city) you plan to visit
                </p>
                <select
                  value={formData.cityId}
                  onChange={(e) =>
                    setFormData({ ...formData, cityId: Number(e.target.value) })
                  }
                  className="w-full rounded-xl border border-[#d7cebd] bg-[#fffef8] px-4 py-3 text-sm outline-none ring-[#1f6d60] focus:ring-2"
                >
                  {cities.length > 0 ? cities.map((city) => (
                    <option key={city.id} value={city.id}>
                      {city.name}
                    </option>
                  )) : (
                    <option value="" disabled>Loading cities...</option>
                  )}
                </select>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div>
                <label className="mb-4 block text-xl font-bold text-[#1f3c38]">
                  <Users className="inline-block h-6 w-6 text-[#1f6d60] mr-2" />
                  Who are you traveling with?
                </label>
                <p className="mb-4 text-sm text-[#5a6664]">
                  This helps us find family-friendly spots
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() =>
                      setFormData({ ...formData, isFamilyFriendly: true })
                    }
                    className={`rounded-xl border px-4 py-4 text-sm font-semibold transition ${
                      formData.isFamilyFriendly
                        ? "border-[#1f6d60] bg-[#e9f2ef] text-[#1f6d60]"
                        : "border-[#d7cebd] bg-[#fffef8] text-[#1f3c38] hover:border-[#1f6d60]"
                    }`}
                  >
                    👨‍👩‍👧‍👦 Family
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setFormData({ ...formData, isFamilyFriendly: false })
                    }
                    className={`rounded-xl border px-4 py-4 text-sm font-semibold transition ${
                      !formData.isFamilyFriendly
                        ? "border-[#1f6d60] bg-[#e9f2ef] text-[#1f6d60]"
                        : "border-[#d7cebd] bg-[#fffef8] text-[#1f3c38] hover:border-[#1f6d60]"
                    }`}
                  >
                    🎉 Friends
                  </button>
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div>
                <label className="mb-4 block text-xl font-bold text-[#1f3c38]">
                  <Wallet className="inline-block h-6 w-6 text-[#1f6d60] mr-2" />
                  What&apos;s your budget & group size?
                </label>
                <p className="mb-4 text-sm text-[#5a6664]">
                  Select your preferences below, then click <strong>&quot;Get Recommendations&quot;</strong> to see results
                </p>

                <div className="mb-4">
                  <label className="mb-2 block text-sm font-medium text-[#1f3c38]">
                    Price Range
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {PRICE_OPTIONS.map((option) => (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() =>
                          setFormData({ ...formData, priceRange: option.value })
                        }
                        className={`rounded-xl border px-3 py-3 text-sm font-semibold transition ${
                          formData.priceRange === option.value
                            ? "border-[#1f6d60] bg-[#e9f2ef] text-[#1f6d60]"
                            : "border-[#d7cebd] bg-[#fffef8] text-[#1f3c38] hover:border-[#1f6d60]"
                        }`}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mb-4">
                  <label className="mb-2 block text-sm font-medium text-[#1f3c38]">
                    Number of Places to Visit
                  </label>
                  <div className="grid grid-cols-4 gap-3">
                    {GROUP_SIZE_OPTIONS.map((option) => (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() =>
                          setFormData({ ...formData, groupSize: option.value })
                        }
                        className={`rounded-xl border px-3 py-3 text-sm font-semibold transition ${
                          formData.groupSize === option.value
                            ? "border-[#1f6d60] bg-[#e9f2ef] text-[#1f6d60]"
                            : "border-[#d7cebd] bg-[#fffef8] text-[#1f3c38] hover:border-[#1f6d60]"
                        }`}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-[#1f3c38]">
                    Place Type (Optional)
                  </label>
                  <select
                    value={formData.type || ""}
                    onChange={(e) => {
                      const value = e.target.value;
                      setFormData({ 
                        ...formData, 
                        type: value ? value : undefined  // Empty string becomes undefined
                      });
                    }}
                    className="w-full rounded-xl border border-[#d7cebd] bg-[#fffef8] px-4 py-3 text-sm outline-none ring-[#1f6d60] focus:ring-2"
                  >
                    {TYPE_OPTIONS.map((type) => (
                      <option key={type || "any"} value={type}>
                        {type || "Any Type"}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          )}

          {error && (
            <p className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </p>
          )}

          {loading ? (
            <div className="mt-6">
              <LoadingSkeleton count={3} />
              <p className="mt-4 text-center text-sm text-[#5a6664]">
                Generating recommendations...
              </p>
            </div>
          ) : (
            <div className="mt-8 mb-4 flex justify-between items-center">
              {step > 1 ? (
                <button
                  onClick={handleBack}
                  className="rounded-full border border-[#ccbea2] bg-[#fffef8] px-5 py-3 text-sm font-semibold text-[#1f4a43] transition hover:border-[#1f6d60]"
                >
                  ← Back
                </button>
              ) : (
                <Link
                  href="/"
                  className="rounded-full border border-[#ccbea2] bg-[#fffef8] px-5 py-3 text-sm font-semibold text-[#1f4a43] transition hover:border-[#1f6d60]"
                >
                  Cancel
                </Link>
              )}
              <button
                onClick={handleNext}
                disabled={loading}
                className={`${
                  step === 3 
                    ? "bg-gradient-to-r from-[#2d8877] via-[#1f6d60] to-[#1a5c51] text-white shadow-lg shadow-[#1f6d60]/30 animate-pulse" 
                    : ""
                } rihla-btn rihla-btn-primary px-8 py-4 text-base font-bold`}
              >
                {step === 3 ? (
                  <>
                    <Sparkles className="h-5 w-5 mr-2" />
                    Get Recommendations
                  </>
                ) : (
                  "Next →"
                )}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
