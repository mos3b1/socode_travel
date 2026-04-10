"use client";

import { useSyncExternalStore } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { Icon } from "leaflet";
import "leaflet/dist/leaflet.css";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import type { Place } from "@/lib/api";

// Fix for default markers in Leaflet with Next.js
const customIcon = new Icon({
  iconUrl: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23AAFF00' stroke='%231A3A2A' stroke-width='2'%3E%3Cpath d='M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z'/%3E%3Ccircle cx='12' cy='9' r='2.5' fill='%231A3A2A'/%3E%3C/svg%3E",
  iconSize: [32, 32],
  iconAnchor: [16, 32],
  popupAnchor: [0, -32],
});

// Subscribe function for useSyncExternalStore
const subscribe = () => () => {};
const getSnapshot = () => true;
const getServerSnapshot = () => false;

interface MapViewProps {
  places: Place[];
  center?: [number, number];
  zoom?: number;
  height?: string;
}

export function MapView({ 
  places, 
  center = [36.7538, 3.0588], // Algiers as default
  zoom = 6,
  height = "500px"
}: MapViewProps) {
  const isMounted = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  if (!isMounted) {
    return (
      <div 
        className="bg-[#F7F5F0] rounded-xl flex items-center justify-center"
        style={{ height }}
      >
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#AAFF00] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading map...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl overflow-hidden border border-[#e5e5e5]">
      <MapContainer
        center={center}
        zoom={zoom}
        style={{ height, width: "100%" }}
        className="z-0"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {places.map((place) => (
          <Marker
            key={place.id}
            position={[place.latitude, place.longitude]}
            icon={customIcon}
          >
            <Popup>
              <div className="p-2 min-w-[200px]">
                <h3 className="font-bold text-[#1A3A2A] mb-1" style={{ fontFamily: 'Syne, sans-serif' }}>
                  {place.name}
                </h3>
                <p className="text-sm text-gray-600 mb-3">
                  {place.city?.name || place.cityId}
                </p>
                <Link href={`/spots/${place.id}`}>
                  <Button 
                    size="sm" 
                    className="w-full bg-[#AAFF00] text-[#1A3A2A] hover:bg-[#9AEF00]"
                  >
                    View Details
                  </Button>
                </Link>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
