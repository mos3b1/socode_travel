import Link from "next/link";
import Image from "next/image";
import { MapPin, Star, Users, ArrowUpRight } from "lucide-react";

export interface PlaceCardData {
  id: string | number;
  name: string;
  city: string;
  state: string;
  category: string;
  rating: number;
  description: string;
  image: string;
}

const CATEGORY_STYLES: Record<string, string> = {
  Historical: "bg-amber-50  text-amber-700  border-amber-200",
  Natural:    "bg-emerald-50 text-emerald-700 border-emerald-200",
  Cultural:   "bg-violet-50 text-violet-700  border-violet-200",
  Religious:  "bg-orange-50 text-orange-700  border-orange-200",
  Desert:     "bg-yellow-50 text-yellow-700  border-yellow-200",
  Beach:      "bg-sky-50    text-sky-700     border-sky-200",
  Mountain:   "bg-teal-50   text-teal-700    border-teal-200",
  Museum:     "bg-slate-50  text-slate-600   border-slate-200",
};

function getCategoryStyle(cat: string) {
  return (
    CATEGORY_STYLES[cat] ??
    "bg-slate-50 text-slate-600 border-slate-200"
  );
}

function StarRating({ value }: { value: number }) {
  const filled = Math.round(value);
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          className={`w-3 h-3 ${
            i < filled
              ? "fill-amber-400 text-amber-400"
              : "fill-slate-200 text-slate-200"
          }`}
        />
      ))}
      <span className="ml-1.5 text-xs font-semibold text-slate-700 tabular-nums">
        {value.toFixed(1)}
      </span>
    </div>
  );
}

export function PlaceCard({ place }: { place: PlaceCardData }) {
  return (
    <Link
      href={`/spots/${place.id}`}
      className="group flex flex-col bg-white border border-slate-200 rounded-2xl overflow-hidden hover:border-slate-300 hover:shadow-md transition-all duration-200"
    >
      {/* Image */}
      <div className="relative h-44 overflow-hidden bg-slate-100">
        <Image
          src={place.image}
          alt={place.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
        />
        {/* overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
        {/* category badge */}
        <div className="absolute top-3 left-3">
          <span
            className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold border backdrop-blur-sm ${getCategoryStyle(
              place.category
            )}`}
          >
            {place.category}
          </span>
        </div>
        {/* arrow icon on hover */}
        <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <div className="w-7 h-7 bg-white/90 rounded-full flex items-center justify-center backdrop-blur-sm">
            <ArrowUpRight className="w-3.5 h-3.5 text-slate-700" />
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-col flex-1 p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="text-sm font-semibold text-slate-900 leading-snug line-clamp-2 group-hover:text-[#d4953d] transition-colors">
            {place.name}
          </h3>
        </div>

        {/* Location */}
        <div className="flex items-center gap-1 text-xs text-slate-500 mb-2.5">
          <MapPin className="w-3 h-3 shrink-0 text-slate-400" />
          <span className="truncate">
            {place.city}
            {place.state && place.state !== "Unknown" && (
              <>, <span className="text-slate-400">{place.state}</span></>
            )}
          </span>
        </div>

        {/* Description */}
        <p className="text-xs text-slate-500 leading-relaxed line-clamp-2 flex-1 mb-3">
          {place.description}
        </p>

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-slate-100">
          <StarRating value={place.rating} />
          <span className="text-xs text-slate-400 font-medium">View →</span>
        </div>
      </div>
    </Link>
  );
}