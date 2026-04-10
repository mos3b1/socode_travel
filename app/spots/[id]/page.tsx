"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Car, ExternalLink, MapPin, Pencil, Save, Star, Trash2, Users, X } from "lucide-react";
import { EmptyState } from "@/components/EmptyState";
import { LoadingSkeleton } from "@/components/LoadingSkeleton";
import {
  deletePlaceById,
  getPlaceById,
  updatePlaceById,
  type ApiPlaceDto,
  type UpdatePlacePayload,
} from "@/lib/api";

const PLACEHOLDER_IMAGE =
  "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1200&q=80";

const PLACE_CATEGORY_OPTIONS = ["Nature", "City", "Fun"] as const;

const PLACE_TYPE_OPTIONS = [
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
] as const;

export default function SpotDetailPage() {
  const params = useParams();
  const router = useRouter();
  const placeId = String(params.id ?? "");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [saving, setSaving] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [saveError, setSaveError] = useState("");
  const [place, setPlace] = useState<ApiPlaceDto | null>(null);
  const [formData, setFormData] = useState<UpdatePlacePayload | null>(null);

  useEffect(() => {
    if (!placeId) return;

    const loadPlace = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await getPlaceById(placeId);
        setPlace(response);
      } catch (requestError) {
        console.error(requestError);
        setError("Failed to load place details from backend.");
        setPlace(null);
      } finally {
        setLoading(false);
      }
    };

    void loadPlace();
  }, [placeId]);

  useEffect(() => {
    if (!place) return;

    setFormData({
      name: place.name,
      description: place.description,
      city: place.city,
      category: place.category,
      isFamilyFriendly: place.isFamilyFriendly,
      hasParking: place.hasParking,
      priceRange: place.priceRange,
      mapsLink: place.mapsLink,
      grade: place.grade,
      createdBy: place.createdBy,
      createdAt: place.createdAt,
      type: place.type,
      imgs: place.imgs ?? [],
    });
  }, [place]);

  const heroImage = useMemo(() => {
    if (!place?.imgs?.length) return PLACEHOLDER_IMAGE;
    const first = place.imgs[0];
    return first && first !== "string" ? first : PLACEHOLDER_IMAGE;
  }, [place]);

  const handleDelete = async () => {
    if (!placeId || deleting) return;

    const confirmed = window.confirm("Delete this place permanently?");
    if (!confirmed) return;

    try {
      setDeleting(true);
      await deletePlaceById(placeId);
      router.push("/spots");
    } catch (deleteError) {
      console.error(deleteError);
      setError("Failed to delete this place.");
    } finally {
      setDeleting(false);
    }
  };

  const handleSave = async () => {
    if (!formData || saving) return;

    try {
      setSaving(true);
      setSaveError("");

      const nextPayload: UpdatePlacePayload = {
        ...formData,
      };

      const updated = await updatePlaceById(placeId, nextPayload);
      setPlace(updated);
      setIsEditing(false);
    } catch (saveRequestError) {
      console.error(saveRequestError);
      const message =
        saveRequestError instanceof Error
          ? saveRequestError.message
          : "Failed to update this place.";
      setSaveError(message);
    } finally {
      setSaving(false);
    }
  };

  const updateField = <K extends keyof UpdatePlacePayload>(field: K, value: UpdatePlacePayload[K]) => {
    setFormData((prev) => (prev ? { ...prev, [field]: value } : prev));
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <LoadingSkeleton mode="detail" />
      </div>
    );
  }

  if (!place || error) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
        <EmptyState
          title="Spot not found"
          message={error || "The requested place does not exist."}
          icon="map"
          action={
            <Link
              href="/spots"
              className="rounded-full bg-[#AAFF00] px-4 py-2 text-sm font-semibold text-[#1A3A2A]"
            >
              Back to spots
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8f8f5]">
      <div className="relative h-[50vh] min-h-80 w-full overflow-hidden">
        <Image src={heroImage} alt={place.name} fill className="object-cover" priority />
        <div className="absolute inset-0 bg-linear-to-t from-black/75 to-black/20" />
        <div className="relative mx-auto flex h-full max-w-7xl items-end px-4 pb-8 sm:px-6">
          <div className="text-white">
            <p className="mb-2 inline-block rounded-full bg-[#AAFF00] px-3 py-1 text-xs font-semibold text-[#1A3A2A]">
              {place.category}
            </p>
            <h1 className="text-4xl font-bold md:text-5xl">{place.name}</h1>
            <div className="mt-2 flex flex-wrap items-center gap-4 text-sm">
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-4 w-4" />
                City #{place.city}
              </span>
              <span className="inline-flex items-center gap-1">
                <Star className="h-4 w-4 fill-[#AAFF00] text-[#AAFF00]" />
                {(place.grade ?? 0).toFixed(1)}
              </span>
              <span className="inline-flex items-center gap-1">
                <Users className="h-4 w-4" />
                {place.type}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl space-y-8 px-4 py-10 sm:px-6">
        <section className="rounded-2xl border border-neutral-200 bg-white p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-[#1A3A2A]">Actions</h2>
              <p className="mt-1 text-sm text-neutral-600">Test update and delete endpoints from the frontend.</p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setIsEditing((prev) => !prev);
                  setSaveError("");
                }}
                className="inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white px-5 py-3 text-sm font-semibold text-[#1A3A2A] transition hover:border-[#AAFF00]"
              >
                {isEditing ? <X className="h-4 w-4" /> : <Pencil className="h-4 w-4" />}
                {isEditing ? "Cancel Edit" : "Edit Place"}
              </button>
              <button
                type="button"
                onClick={() => void handleDelete()}
                disabled={deleting}
                className="inline-flex items-center gap-2 rounded-full bg-red-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-700 disabled:opacity-70"
              >
                <Trash2 className="h-4 w-4" />
                {deleting ? "Deleting..." : "Delete Place"}
              </button>
            </div>
          </div>

          {isEditing && formData ? (
            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
              <label className="text-sm font-medium text-[#1A3A2A]">
                Spot Name
                <input
                  value={formData.name}
                  onChange={(event) => updateField("name", event.target.value)}
                  className="mt-1 w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none ring-[#AAFF00] focus:ring-2"
                />
              </label>

              <label className="text-sm font-medium text-[#1A3A2A]">
                Category
                <select
                  value={formData.category}
                  onChange={(event) => updateField("category", event.target.value)}
                  className="mt-1 w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none ring-[#AAFF00] focus:ring-2"
                >
                  {PLACE_CATEGORY_OPTIONS.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </label>

              <label className="text-sm font-medium text-[#1A3A2A] md:col-span-2">
                Description
                <textarea
                  value={formData.description}
                  onChange={(event) => updateField("description", event.target.value)}
                  rows={4}
                  className="mt-1 w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none ring-[#AAFF00] focus:ring-2"
                />
              </label>

              <label className="text-sm font-medium text-[#1A3A2A]">
                City ID
                <input
                  type="number"
                  value={formData.city}
                  onChange={(event) => updateField("city", Number(event.target.value) || 0)}
                  className="mt-1 w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none ring-[#AAFF00] focus:ring-2"
                />
              </label>

              <label className="text-sm font-medium text-[#1A3A2A]">
                Grade (0-5)
                <input
                  type="number"
                  min={0}
                  max={5}
                  value={formData.grade}
                  onChange={(event) => updateField("grade", Number(event.target.value) || 0)}
                  className="mt-1 w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none ring-[#AAFF00] focus:ring-2"
                />
              </label>

              <label className="text-sm font-medium text-[#1A3A2A]">
                Price Range
                <input
                  value={formData.priceRange}
                  onChange={(event) => updateField("priceRange", event.target.value)}
                  placeholder="low, medium, high"
                  className="mt-1 w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none ring-[#AAFF00] focus:ring-2"
                />
              </label>

              <label className="text-sm font-medium text-[#1A3A2A]">
                Place Type
                <select
                  value={formData.type ?? ""}
                  onChange={(event) => updateField("type", event.target.value)}
                  className="mt-1 w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none ring-[#AAFF00] focus:ring-2"
                >
                  {PLACE_TYPE_OPTIONS.map((typeValue) => (
                    <option key={typeValue || "none"} value={typeValue}>
                      {typeValue || "No type"}
                    </option>
                  ))}
                </select>
              </label>

              <label className="text-sm font-medium text-[#1A3A2A] md:col-span-2">
                Maps Link
                <input
                  value={formData.mapsLink}
                  onChange={(event) => updateField("mapsLink", event.target.value)}
                  placeholder="https://..."
                  className="mt-1 w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none ring-[#AAFF00] focus:ring-2"
                />
              </label>

              <label className="inline-flex items-center gap-2 rounded-xl border border-neutral-200 px-4 py-3 text-sm">
                <input
                  type="checkbox"
                  checked={formData.isFamilyFriendly}
                  onChange={(event) => updateField("isFamilyFriendly", event.target.checked)}
                />
                Family Friendly
              </label>

              <label className="inline-flex items-center gap-2 rounded-xl border border-neutral-200 px-4 py-3 text-sm">
                <input
                  type="checkbox"
                  checked={formData.hasParking}
                  onChange={(event) => updateField("hasParking", event.target.checked)}
                />
                Has Parking
              </label>

              <p className="text-xs text-neutral-500 md:col-span-2">
                Images are currently read-only in this editor. Existing images will stay unchanged when you save.
              </p>

              {saveError ? <p className="text-sm text-red-600 md:col-span-2">{saveError}</p> : null}
              <button
                type="button"
                onClick={() => void handleSave()}
                disabled={saving}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#AAFF00] px-5 py-3 text-sm font-semibold text-[#1A3A2A] transition hover:bg-[#97e600] disabled:opacity-70 md:col-span-2"
              >
                <Save className="h-4 w-4" />
                {saving ? "Saving..." : "Save Changes (PUT)"}
              </button>
            </div>
          ) : null}
        </section>

        <section className="rounded-2xl border border-neutral-200 bg-white p-6">
          <h2 className="mb-3 text-2xl font-bold text-[#1A3A2A]">About this spot</h2>
          <p className="leading-relaxed text-neutral-700">{place.description}</p>
        </section>

        <section className="rounded-2xl border border-neutral-200 bg-white p-6">
          <h2 className="mb-4 text-2xl font-bold text-[#1A3A2A]">Spot info</h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-neutral-200 p-4">
              <p className="text-sm text-neutral-500">Family Friendly</p>
              <p className="mt-1 text-lg font-semibold text-[#1A3A2A]">{place.isFamilyFriendly ? "Yes" : "No"}</p>
            </div>
            <div className="rounded-xl border border-neutral-200 p-4">
              <p className="text-sm text-neutral-500">Parking</p>
              <p className="mt-1 text-lg font-semibold text-[#1A3A2A] inline-flex items-center gap-2">
                <Car className="h-5 w-5" />
                {place.hasParking ? "Available" : "No"}
              </p>
            </div>
            <div className="rounded-xl border border-neutral-200 p-4">
              <p className="text-sm text-neutral-500">Price Range</p>
              <p className="mt-1 text-lg font-semibold text-[#1A3A2A]">{place.priceRange || "N/A"}</p>
            </div>
            <div className="rounded-xl border border-neutral-200 p-4">
              <p className="text-sm text-neutral-500">Created At</p>
              <p className="mt-1 text-lg font-semibold text-[#1A3A2A]">
                {new Date(place.createdAt).toLocaleDateString()}
              </p>
            </div>
          </div>

          {place.mapsLink && place.mapsLink !== "string" ? (
            <a
              href={place.mapsLink}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#AAFF00] px-5 py-3 text-sm font-semibold text-[#1A3A2A] transition hover:bg-[#97e600]"
            >
              Open in Maps
              <ExternalLink className="h-4 w-4" />
            </a>
          ) : null}
        </section>
      </div>
    </div>
  );
}
