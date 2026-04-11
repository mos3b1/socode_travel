"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  ExternalLink,
  Pencil,
  Save,
  Trash2,
  X,
} from "lucide-react";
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

  const updateField = <K extends keyof UpdatePlacePayload>(
    field: K,
    value: UpdatePlacePayload[K],
  ) => {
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
              className="rounded-full bg-[#d4953d] px-4 py-2 text-sm font-semibold text-[#1A3A2A]"
            >
              Back to spots
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#e9edf1]">
      <div className="relative h-[56vh] min-h-95 w-full overflow-hidden">
        <Image src={heroImage} alt={place.name} fill className="object-cover" priority />
      </div>

      <div className="relative z-10 mx-auto -mt-28 max-w-5xl px-4 sm:px-6">
        <section className="rounded-4xl border border-[#dfe3e8] bg-[#f7f8fa] px-6 py-8 shadow-[0_20px_40px_rgba(5,18,34,0.12)] sm:px-10 sm:py-10">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="inline-flex rounded-full border border-[#d6dce2] bg-white px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#3e4f57]">
                {place.category}
              </p>
              <h1 className="mt-4 max-w-3xl  font-bold leading-[1.05] text-[#0c111d] sm:text-4xl">{place.name}</h1>
              <p className="mt-4 text-lg text-[#59656f]">
                <span>{new Date(place.createdAt).toLocaleDateString()}</span>
                <span className="mx-2 text-[#9aa7b1]">|</span>
                <span>City #{place.city}</span>
              </p>
            </div>

      
          </div>
        </section>
      </div>

      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <section className="space-y-8 rounded-4xl border border-[#dfe3e8] bg-[#f7f8fa] px-6 py-8 sm:px-10 sm:py-10">
          <article>
            <h2 className="text-3xl font-semibold leading-tight text-[#0c111d]">Why Visit This Place</h2>
            <p className="mt-4 text-sm leading-[1.35] text-gray-700"> 
              {place.description}
            </p>
          </article>

          <article>
            <h3 className="text-3xl font-semibold text-[#0c111d]">Plan Better, Travel Smarter</h3>
            <p className="mt-3 text-sm leading-relaxed text-[#4a565f]">
              This destination is rated {(place.grade ?? 0).toFixed(1)} and fits {place.priceRange || "all"} budgets.
              {" "}
              {place.isFamilyFriendly ? "It is family-friendly" : "It is better for adult groups"} and
              {" "}
              {place.hasParking ? "parking is available" : "parking is limited"}.
            </p>
          </article>

          <article>
            <h3 className="text-3xl font-semibold text-[#0c111d]">Quick Facts</h3>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#d6dce2] bg-white px-4 py-3 text-sm text-[#2d3c45]">
                <span className="font-semibold">Type:</span> {place.type || "No type"}
              </div>
              <div className="rounded-2xl border border-[#d6dce2] bg-white px-4 py-3 text-sm text-[#2d3c45]">
                <span className="font-semibold">Rating:</span> {(place.grade ?? 0).toFixed(1)}
              </div>
              <div className="rounded-2xl border border-[#d6dce2] bg-white px-4 py-3 text-sm text-[#2d3c45]">
                <span className="font-semibold">Family Friendly:</span> {place.isFamilyFriendly ? "Yes" : "No"}
              </div>
              <div className="rounded-2xl border border-[#d6dce2] bg-white px-4 py-3 text-sm text-[#2d3c45]">
                <span className="font-semibold">Parking:</span> {place.hasParking ? "Available" : "No"}
              </div>
            </div>

            {place.mapsLink && place.mapsLink !== "string" ? (
              <a
                href={place.mapsLink}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#f19f41] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#141e23]"
              >
                Open in Maps
                <ExternalLink className="h-4 w-4" />
              </a>
            ) : null}
          </article>
        </section>

        {isEditing && formData ? (
          <section className="mt-6 rounded-4xl border border-[#dfe3e8] bg-white p-6 sm:p-7">
            <h2 className="text-2xl font-bold text-[#1f2c33]">Edit Place</h2>
            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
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
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#d4953d] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#c27d1f] disabled:opacity-70 md:col-span-2"
              >
                <Save className="h-4 w-4" />
                {saving ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </section>
        ) : null}
      </div>
    </div>
  );
}
