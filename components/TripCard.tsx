import Image from "next/image";
import Link from "next/link";
import { Calendar, MapPin, Users } from "lucide-react";
import type { MockTrip } from "@/lib/mockData";

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function TripCard({ trip }: { trip: MockTrip }) {
  const spotsLeft = trip.maxParticipants - trip.currentParticipants;

  return (
    <Link href={`/trips/${trip.id}`}>
      <article className="group h-full overflow-hidden rounded-2xl border border-neutral-200 bg-white transition duration-300 hover:-translate-y-1 hover:scale-[1.01] hover:shadow-xl">
        <div className="relative h-52 w-full overflow-hidden">
          <Image
            src={trip.placeImage}
            alt={trip.title}
            fill
            className="object-cover transition duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <span className="absolute right-3 top-3 rounded-full bg-[#AAFF00] px-3 py-1 text-xs font-semibold text-[#1A3A2A]">
            {spotsLeft} spots left
          </span>
        </div>
        <div className="space-y-3 p-4">
          <h3 className="line-clamp-1 text-xl font-bold text-[#1A3A2A]">{trip.title}</h3>
          <p className="line-clamp-2 text-sm text-neutral-600">{trip.description}</p>
          <div className="grid grid-cols-1 gap-2 text-sm text-neutral-700 sm:grid-cols-2">
            <div className="flex items-center gap-1">
              <Calendar className="h-4 w-4 text-[#1A3A2A]" />
              <span>{formatDate(trip.date)}</span>
            </div>
            <div className="flex items-center gap-1">
              <MapPin className="h-4 w-4 text-[#1A3A2A]" />
              <span>{trip.departureCity}</span>
            </div>
          </div>
          <div className="flex items-center justify-between border-t border-neutral-200 pt-3">
            <div className="flex items-center gap-1 text-sm text-neutral-700">
              <Users className="h-4 w-4 text-[#1A3A2A]" />
              <span>
                {trip.currentParticipants}/{trip.maxParticipants}
              </span>
            </div>
            <p className="text-lg font-bold text-[#1A3A2A]">{trip.price} DZD</p>
          </div>
        </div>
      </article>
    </Link>
  );
}
