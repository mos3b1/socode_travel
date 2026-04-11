"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { EmptyState } from "@/components/EmptyState";
import { LoadingSkeleton } from "@/components/LoadingSkeleton";
import { PlaceCard, type PlaceCardData } from "@/components/PlaceCard";
import { TripCard, type TripCardData } from "@/components/TripCard";
import { useRequireAuth } from "@/lib/auth";
import { getPlacesPage, getTripsPage, type ApiPlaceDto, type ApiTripDto } from "@/lib/api";

const PLACEHOLDER_IMAGE =
  "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1200&q=80";

function toUiPlace(place: ApiPlaceDto): PlaceCardData {
  return {
    id: place.id,
    name: place.name,
    city: `City #${place.city}`,
    state: "Unknown",
    category: place.category,
    rating: Number(place.grade ?? 0),
    description: place.description,
    image: place.imgs?.[0] || PLACEHOLDER_IMAGE,
  };
}

function toUiTrip(trip: ApiTripDto): TripCardData | null {
  const tripId = trip.tripId?.trim();
  if (!tripId || tripId === "undefined" || tripId === "null") {
    return null;
  }

  const matchTrip = trip.matchTrip;
  const currentPeople = matchTrip?.currentPeople ?? trip.places?.length ?? 0;
  const maxPeople = matchTrip?.maxPeople ?? Math.max(currentPeople + 2, 6);
  const budget = (trip.budgetLevel ?? "").toLowerCase();
  const price = budget.includes("high") ? 6000 : budget.includes("medium") ? 3000 : 1000;

  return {
    id: tripId,
    title: matchTrip?.title || `${trip.tripType || "Community"} Trip`,
    description: matchTrip?.description || trip.preferences || "Community trip from backend.",
    date: matchTrip?.tripDate || trip.createdAt,
    departureCity: `City #${trip.city}`,
    currentParticipants: currentPeople,
    maxParticipants: maxPeople,
    price,
  };
}

export default function DashboardPage() {
  const { user, isChecking } = useRequireAuth();
  const [trips, setTrips] = useState<TripCardData[]>([]);
  const [spots, setSpots] = useState<PlaceCardData[]>([]);
  const [loadingData, setLoadingData] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadData = async () => {
      setLoadingData(true);

      try {
        setError("");
        const [tripsRes, spotsRes] = await Promise.all([
          getTripsPage({ page: 0, size: 6, sort: ["createdAt,desc"] }),
          getPlacesPage({ page: 0, size: 6, sort: ["createdAt,desc"] }),
        ]);

        setTrips(
          (tripsRes.content ?? [])
            .map(toUiTrip)
            .filter((trip): trip is TripCardData => Boolean(trip)),
        );
        setSpots((spotsRes.content ?? []).map(toUiPlace));
      } catch (requestError) {
        console.error(requestError);
        setError("Failed to load dashboard data from backend.");
        setTrips([]);
        setSpots([]);
      } finally {
        setLoadingData(false);
      }
    };

    void loadData();
  }, []);

  if (isChecking) {
    return <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6"><LoadingSkeleton count={3} /></div>;
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen">
      <div className="rihla-shell px-4 py-10 sm:px-6">
        <div className="rihla-panel mb-8 p-6">
          <p className="text-sm text-[#5a6664]">Welcome back</p>
          <h1 className="text-3xl font-bold text-[#1f3c38]">{user.name}</h1>
          <p className="mt-1 text-sm text-[#5a6664]">This dashboard now shows backend data only.</p>
        </div>

        {error ? <p className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p> : null}

        {loadingData ? (
          <LoadingSkeleton count={4} />
        ) : (
          <>
            <section className="mb-8">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-2xl font-bold text-[#1f3c38]">Latest Trips</h2>
                <Link href="/trips" className="text-sm font-semibold text-[#1f5e54] hover:text-[#184942]">View all</Link>
              </div>
              {trips.length ? (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {trips.map((trip) => (
                    <TripCard key={trip.id} trip={trip} />
                  ))}
                </div>
              ) : (
                <EmptyState title="No backend trips" message="No trips returned from backend yet." icon="compass" action={<Link href="/trips/create" className="rihla-btn rihla-btn-primary px-4 py-2 text-sm">Create Trip</Link>} />
              )}
            </section>

            <section>
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-2xl font-bold text-[#1f3c38]">Latest Spots</h2>
                <Link href="/spots" className="text-sm font-semibold text-[#1f5e54] hover:text-[#184942]">View all</Link>
              </div>
              {spots.length ? (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {spots.map((place) => (
                    <PlaceCard key={place.id} place={place} />
                  ))}
                </div>
              ) : (
                <EmptyState title="No backend spots" message="No spots returned from backend yet." icon="map" action={<Link href="/spots/create" className="rihla-btn rihla-btn-primary px-4 py-2 text-sm">Add Spot</Link>} />
              )}
            </section>
          </>
        )}
      </div>
    </div>
  );
}
