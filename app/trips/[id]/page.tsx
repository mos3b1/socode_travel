"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Calendar, MapPin, Users } from "lucide-react";
import { EmptyState } from "@/components/EmptyState";
import { mockPlaces, mockTrips } from "@/lib/mockData";

export default function TripDetailPage() {
  const params = useParams();
  const tripId = Number(params.id);

  const trip = mockTrips.find((item) => item.id === tripId);

  if (!trip) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
        <EmptyState title="Trip not found" message="The requested trip does not exist." icon="compass" action={<Link href="/trips" className="rounded-full bg-[#AAFF00] px-4 py-2 text-sm font-semibold text-[#1A3A2A]">Back to trips</Link>} />
      </div>
    );
  }

  const place = mockPlaces.find((item) => item.id === trip.placeId);
  const spotsLeft = trip.maxParticipants - trip.currentParticipants;

  return (
    <div className="min-h-screen bg-[#f8f8f5]">
      <div className="relative h-[50vh] min-h-[320px] w-full overflow-hidden">
        <Image src={trip.placeImage} alt={trip.title} fill className="object-cover" priority />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 to-black/20" />
        <div className="relative mx-auto flex h-full max-w-7xl items-end px-4 pb-8 sm:px-6">
          <div className="text-white">
            <h1 className="text-4xl font-bold md:text-5xl">{trip.title}</h1>
            <p className="mt-2 text-white/90">Destination: {trip.placeName}</p>
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-10 sm:px-6 lg:grid-cols-3">
        <section className="space-y-6 lg:col-span-2">
          <div className="rounded-2xl border border-neutral-200 bg-white p-6">
            <h2 className="mb-3 text-2xl font-bold text-[#1A3A2A]">Trip details</h2>
            <p className="mb-4 text-neutral-700">{trip.description}</p>
            <div className="grid grid-cols-1 gap-3 text-sm text-neutral-700 md:grid-cols-3">
              <p className="inline-flex items-center gap-1"><Calendar className="h-4 w-4 text-[#1A3A2A]" /> {trip.date}</p>
              <p className="inline-flex items-center gap-1"><MapPin className="h-4 w-4 text-[#1A3A2A]" /> {trip.departureCity}</p>
              <p className="inline-flex items-center gap-1"><Users className="h-4 w-4 text-[#1A3A2A]" /> {trip.currentParticipants}/{trip.maxParticipants}</p>
            </div>
          </div>

          {place ? (
            <div className="rounded-2xl border border-neutral-200 bg-white p-6">
              <h2 className="mb-3 text-2xl font-bold text-[#1A3A2A]">Destination spot</h2>
              <p className="text-neutral-700">{place.name} - {place.city}, {place.state}</p>
              <p className="mt-2 text-sm text-neutral-600">{place.description}</p>
            </div>
          ) : null}
        </section>

        <aside className="space-y-4">
          <div className="rounded-2xl border border-neutral-200 bg-white p-6">
            <p className="text-sm text-neutral-600">Price</p>
            <p className="text-3xl font-bold text-[#1A3A2A]">{trip.price} DZD</p>
            <p className="mt-2 text-sm text-neutral-600">Organizer: {trip.organizerName}</p>
            <p className="mt-1 text-sm text-neutral-600">{spotsLeft} spots left</p>
            <button className="mt-4 w-full rounded-xl bg-[#AAFF00] px-4 py-3 text-sm font-semibold text-[#1A3A2A] transition hover:bg-[#97e600]">
              Join Trip
            </button>
          </div>
          <Link href="/trips" className="block rounded-xl border border-neutral-300 px-4 py-3 text-center text-sm font-semibold text-[#1A3A2A] transition hover:border-[#AAFF00]">
            Back to trips
          </Link>
        </aside>
      </div>
    </div>
  );
}
