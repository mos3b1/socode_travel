import Image from "next/image";
import Link from "next/link";
import { MapPin, Star } from "lucide-react";

export interface PlaceCardData {
  id: string | number;
  name: string;
  city: string;
  state: string;
  category: string;
  rating?: number;
  description: string;
  image: string;
}

export function PlaceCard({ place }: { place: PlaceCardData }) {
  return (
    <Link href={`/spots/${place.id}`}>
      <article className="rihla-card-hover group relative h-full overflow-hidden rounded-[1.3rem] border border-[#dacdb2] bg-[#fffdf6]">
        <div className="relative h-52 w-full overflow-hidden">
          <Image
            src={place.image}
            alt={place.name}
            fill
            className="object-cover transition duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: "linear-gradient(180deg, rgba(24,50,45,0) 0%, rgba(24,50,45,0.1) 35%, rgba(24,50,45,0.7) 100%)",
            }}
          />
          <span className="absolute left-3 top-3 rounded-full border border-white/55 bg-[#f5ebd8]/90 px-3 py-1 text-xs font-semibold tracking-wide text-[#254b45]">
            {place.category}
          </span>
          <div className="absolute bottom-3 right-3 rounded-full bg-[#fff9ef]/95 px-2.5 py-1 text-xs font-semibold text-[#264b45] shadow-sm">
            {(place.rating ?? 0).toFixed(1)} rating
          </div>
        </div>
        <div className="space-y-3 p-5">
          <h3 className="line-clamp-1 text-xl font-bold text-[#1f3b37]">{place.name}</h3>
          <p className="line-clamp-2 text-sm leading-relaxed text-[#5b6663]">{place.description}</p>
          <div className="flex items-center justify-between border-t border-[#e3dccd] pt-3">
            <div className="flex items-center gap-1 text-sm text-[#4f6460]">
              <MapPin className="h-4 w-4 text-[#1f6d60]" />
              <span>
                {place.city}, {place.state}
              </span>
            </div>
            <div className="flex items-center gap-1 text-sm font-semibold text-[#1f4a43]">
              <Star className="h-4 w-4 fill-[#d8a84c] text-[#d8a84c]" />
              <span>{(place.rating ?? 0).toFixed(1)}</span>
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
}
