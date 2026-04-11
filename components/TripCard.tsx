import Link from "next/link";
import { Calendar, MapPin, Users } from "lucide-react";

export interface TripCardData {
  id: string | number;
  title: string;
  description: string;
  date: string;
  departureCity: string;
  currentParticipants: number;
  maxParticipants: number;
  price: number;
  placeImage?: string;
}

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function TripCard({
  trip,
}: {
  trip: TripCardData;
}) {
  const spotsLeft = trip.maxParticipants - trip.currentParticipants;
  const hasValidId =
    trip.id !== null &&
    trip.id !== undefined &&
    String(trip.id).trim() !== "" &&
    String(trip.id) !== "undefined" &&
    String(trip.id) !== "null";

  const content = (
    <article className="rihla-card-hover group h-full overflow-hidden rounded-[1.3rem] border border-[#dacdb2] bg-[#fffdf6]">
      <div className="flex items-center justify-between border-b border-[#e3dccd] bg-[#f9f3e7] p-4">
        <span className="inline-flex items-center gap-1 rounded-full border border-[#cbe1dd] bg-[#edf7f4] px-2.5 py-1 text-xs font-semibold text-[#1f6d60]">
          <span className="inline-block h-2 w-2 rounded-full bg-[#1f6d60]" />
          {spotsLeft} spots left
        </span>
        <span className="rounded-full bg-[#fffdf5] px-2.5 py-1 text-xs font-semibold text-[#4d605d]">{trip.price} DZD</span>
      </div>
      <div className="space-y-3 p-5">
        <h3 className="line-clamp-1 text-xl font-bold text-[#1f3b37]">{trip.title}</h3>
        <p className="line-clamp-2 text-sm leading-relaxed text-[#5b6663]">{trip.description}</p>
        <div className="grid grid-cols-1 gap-2 text-sm text-[#4f6460] sm:grid-cols-2">
          <div className="flex items-center gap-1">
            <Calendar className="h-4 w-4 text-[#1f6d60]" />
            <span>{formatDate(trip.date)}</span>
          </div>
          <div className="flex items-center gap-1">
            <MapPin className="h-4 w-4 text-[#1f6d60]" />
            <span>{trip.departureCity}</span>
          </div>
        </div>
        <div className="flex items-center justify-between border-t border-[#e3dccd] pt-3">
          <div className="flex items-center gap-1 text-sm text-[#4f6460]">
            <Users className="h-4 w-4 text-[#1f6d60]" />
            <span>
              {trip.currentParticipants}/{trip.maxParticipants}
            </span>
          </div>
        </div>
      </div>
    </article>
  );

  if (!hasValidId) {
    return content;
  }

  return <Link href={`/trips/${trip.id}`}>{content}</Link>;
}
