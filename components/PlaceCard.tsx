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
      <article className="group h-full overflow-hidden rounded-2xl border border-neutral-200 bg-white transition duration-300 hover:-translate-y-1 hover:scale-[1.01] hover:shadow-xl">
        <div className="relative h-52 w-full overflow-hidden">
          <Image
            src={place.image}
            alt={place.name}
            fill
            className="object-cover transition duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <span className="absolute left-3 top-3 rounded-full bg-[#fdcb28] px-3 py-1 text-xs font-semibold text-[#1A3A2A]">
            {place.category}
          </span>
        </div>
        <div className="space-y-2 p-4">
          <h3 className="line-clamp-1 text-xl font-bold text-[#1A3A2A]">{place.name}</h3>
          <p className="line-clamp-2 text-sm text-neutral-600">{place.description}</p>
          <div className="flex items-center justify-between pt-2">
            <div className="flex items-center gap-1 text-sm text-neutral-700">
              <MapPin className="h-4 w-4 text-[#1A3A2A]" />
              <span>
                {place.city}, {place.state}
              </span>
            </div>
            <div className="flex items-center gap-1 text-sm font-semibold text-[#1A3A2A]">
              <Star className="h-4 w-4 fill-[#fdcb28] text-[#fdcb28]" />
              <span>{(place.rating ?? 0).toFixed(1)}</span>
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
}
