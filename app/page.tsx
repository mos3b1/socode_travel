"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Compass, Sparkles, Users } from "lucide-react";
import { PlaceCard, type PlaceCardData } from "@/components/PlaceCard";
import { TripCard, type TripCardData } from "@/components/TripCard";
import { EmptyState } from "@/components/EmptyState";
import { LoadingSkeleton } from "@/components/LoadingSkeleton";
import { WhyChooseUs } from "@/components/why-choose-us";
import { getPlacesPage, getTripsPage, getCitiesPage, type ApiPlaceDto, type ApiTripDto, type ApiCityDto } from "@/lib/api";

const PLACEHOLDER_IMAGE = "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1200&q=80";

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

function toUiTrip(trip: ApiTripDto, cities: ApiCityDto[]): TripCardData | null {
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
    departureCity: cities.find(c => c.id === trip.city)?.name || `City #${trip.city}`,
    currentParticipants: currentPeople,
    maxParticipants: maxPeople,
    price,
  };
}

export default function HomePage() {
  const [loading, setLoading] = useState(true);
  const [places, setPlaces] = useState<PlaceCardData[]>([]);
  const [trips, setTrips] = useState<TripCardData[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const [placesRes, tripsRes, citiesRes] = await Promise.all([
          getPlacesPage({ page: 0, size: 6, sort: ["createdAt,desc"] }),
          getTripsPage({ page: 0, size: 6, sort: ["createdAt,desc"] }),
          getCitiesPage({ size: 100 }),
        ]);
        const fetchedCities = citiesRes.content || [];
        setPlaces(placesRes.content?.slice(0, 3).map(p => toUiPlace(p, fetchedCities)) ?? []);
        setTrips(
          tripsRes.content
            ?.map(t => toUiTrip(t, fetchedCities))
            .filter((t): t is TripCardData => t !== null)
            .slice(0, 3) ?? []
        );
      } catch (err) {
        console.error(err);
        setError("Failed to load data from backend");
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  return (
    <div className="min-h-screen pb-10">
      <section className="rihla-shell rihla-panel rihla-reveal relative mt-4 overflow-hidden border-[#d8ccaf]">
        <div className="relative h-[64vh] w-full overflow-hidden rounded-[1.2rem]" style={{ minHeight: 440 }}>
        <Image
          src="https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1920&q=80"
          alt="Algeria landscape"
          fill
          priority
          className="object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "linear-gradient(96deg, rgba(18,58,52,0.92), rgba(18,58,52,0.54), rgba(18,58,52,0.18))",
          }}
        />
        <div className="absolute right-[-12%] top-[12%] h-[380px] w-[380px] rounded-full bg-[#d8a84c]/20 blur-3xl" />
        <div className="relative mx-auto flex h-full max-w-7xl items-end px-4 pb-12 sm:px-6">
          <div className="max-w-2xl text-white">
            <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/12 px-3 py-1 text-xs uppercase tracking-[0.2em]">
              <Sparkles className="h-3.5 w-3.5" />
              Crafted In Algeria
            </p>
            <h1 className="text-4xl font-bold leading-tight md:text-6xl">
              Explore Algeria beyond the obvious.
            </h1>
            <p className="mt-4 max-w-xl text-sm text-white/90 md:text-lg">
              Build your next trip from handpicked places, real community plans, and local insights that feel alive.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/spots" className="rihla-btn rihla-btn-primary text-sm">
                Explore Spots
              </Link>
              <Link href="/trips" className="rihla-btn border border-white/50 bg-white/12 px-5 py-3 text-sm font-medium text-white transition hover:bg-white/20">
                Browse Trips
              </Link>
            </div>
            <div className="mt-7 flex flex-wrap gap-2 text-xs font-semibold text-white/90">
              <span className="inline-flex items-center gap-1 rounded-full border border-white/35 bg-white/12 px-3 py-1">
                <Compass className="h-3.5 w-3.5" />
                Curated routes
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-white/35 bg-white/12 px-3 py-1">
                <Users className="h-3.5 w-3.5" />
                Social trips
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-white/35 bg-white/12 px-3 py-1">
                <Sparkles className="h-3.5 w-3.5" />
                Smart recommendations
              </span>
            </div>
          </div>
        </div>
        </div>
      </section>

      {error && (
        <section className="rihla-shell px-4 py-4 sm:px-6">
          <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error} - Showing available content
          </p>
        </section>
      )}

      <section className="rihla-shell rihla-reveal rihla-reveal-delay-1 px-1 py-12 sm:px-2">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-3xl font-bold text-[#1f3b37]">Popular Spots</h2>
          <Link href="/spots" className="inline-flex items-center gap-1 text-sm font-semibold text-[#1f5d55] hover:text-[#174842]">
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        {loading ? (
          <LoadingSkeleton count={3} />
        ) : places.length ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {places.map((place) => (
              <PlaceCard key={place.id} place={place} />
            ))}
          </div>
        ) : (
          <EmptyState 
            title="No spots yet" 
            message="Spots will appear here as soon as they are available from the backend." 
            icon="map"
            action={
              <Link href="/spots/create" className="rihla-btn rihla-btn-primary px-4 py-2 text-sm">
                Add First Spot
              </Link>
            }
          />
        )}
      </section>

      <section className="rihla-shell rihla-panel rihla-reveal rihla-reveal-delay-2 border-[#d8ccaf] bg-[#fffdf8] px-4 py-12 sm:px-6">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-3xl font-bold text-[#1f3b37]">Upcoming Trips</h2>
            <Link href="/trips" className="inline-flex items-center gap-1 text-sm font-semibold text-[#1f5d55] hover:text-[#174842]">
              View all <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          {loading ? (
            <LoadingSkeleton count={3} />
          ) : trips.length ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {trips.map((trip) => (
                <TripCard key={trip.id} trip={trip} />
              ))}
            </div>
          ) : (
            <EmptyState 
              title="No trips planned" 
              message="Create the first community trip now." 
              icon="compass"
              action={
                <Link href="/trips/create" className="rihla-btn rihla-btn-primary px-4 py-2 text-sm">
                  Create Trip
                </Link>
              }
            />
          )}
      </section>

      <WhyChooseUs />
    </div>
  );
}
