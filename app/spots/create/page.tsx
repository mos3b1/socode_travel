"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { EmptyState } from "@/components/EmptyState";
import { createPlace } from "@/lib/api";

const CATEGORY_OPTIONS = ["Nature", "City", "Fun"] as const;
const TYPE_OPTIONS = [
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

export default function CreateSpotPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [createdPlaceId, setCreatedPlaceId] = useState("");
  const [createdInTestMode, setCreatedInTestMode] = useState(false);
  const [testMode, setTestMode] = useState(true);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    city: "1",
    category: "Nature",
    isFamilyFriendly: true,
    hasParking: true,
    priceRange: "low",
    mapsLink: "",
    grade: "3",
    type: "",
    createdBy: "",
    createdAt: "",
  });
  const [images, setImages] = useState<File[]>([]);

  if (createdPlaceId) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <EmptyState
          title="Spot submitted"
          message={
            createdInTestMode
              ? "Test mode is enabled: spot creation was simulated locally."
              : "Your spot was created successfully in the backend."
          }
          icon="map"
          action={
            <div className="flex flex-wrap items-center justify-center gap-3">
              {createdInTestMode ? null : (
                <button
                  type="button"
                  onClick={() => router.push(`/spots/${createdPlaceId}`)}
                  className="rounded-full bg-[#AAFF00] px-5 py-2 text-sm font-semibold text-[#1A3A2A]"
                >
                  Open created spot
                </button>
              )}
              <button
                type="button"
                onClick={() => router.push("/spots")}
                className="rounded-full border border-neutral-300 px-5 py-2 text-sm font-semibold text-[#1A3A2A]"
              >
                Back to spots
              </button>
            </div>
          }
        />
      </div>
    );
  }

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    try {
      setIsSubmitting(true);

      if (testMode) {
        setCreatedInTestMode(true);
        setCreatedPlaceId(`test-${Date.now()}`);
        return;
      }

      const created = await createPlace({
        name: formData.name,
        description: formData.description,
        city: Number(formData.city),
        category: formData.category,
        isFamilyFriendly: formData.isFamilyFriendly,
        hasParking: formData.hasParking,
        priceRange: formData.priceRange,
        mapsLink: formData.mapsLink,
        grade: Number(formData.grade),
        type: formData.type,
        createdBy: formData.createdBy,
        createdAt: formData.createdAt,
        images,
      });

      setCreatedInTestMode(false);
      setCreatedPlaceId(created.id);
    } catch (submitError) {
      console.error(submitError);
      setError(submitError instanceof Error ? submitError.message : "Failed to create place.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f8f5]">
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-3xl font-bold text-[#1A3A2A]">Create Spot</h1>
          <Link href="/spots" className="text-sm font-semibold text-[#1A3A2A] hover:text-[#5f8a00]">Back</Link>
        </div>

        <form onSubmit={onSubmit} className="space-y-4 rounded-2xl border border-neutral-200 bg-white p-6">
          <label className="inline-flex items-center gap-2 rounded-xl border border-neutral-200 bg-[#f8f8f5] px-4 py-3 text-sm font-medium text-[#1A3A2A]">
            <input
              type="checkbox"
              checked={testMode}
              onChange={(event) => setTestMode(event.target.checked)}
            />
            Test mode (skip backend create)
          </label>

          <label className="block text-sm font-medium text-[#1A3A2A]">
            Spot Name
            <input value={formData.name} onChange={(event) => setFormData((prev) => ({ ...prev, name: event.target.value }))} required placeholder="Spot name" className="mt-1 w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none ring-[#AAFF00] focus:ring-2" />
          </label>
          <label className="block text-sm font-medium text-[#1A3A2A]">
            Description
            <textarea value={formData.description} onChange={(event) => setFormData((prev) => ({ ...prev, description: event.target.value }))} required placeholder="Describe this place" rows={4} className="mt-1 w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none ring-[#AAFF00] focus:ring-2" />
          </label>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="block text-sm font-medium text-[#1A3A2A]">
              City ID
              <input type="number" value={formData.city} onChange={(event) => setFormData((prev) => ({ ...prev, city: event.target.value }))} required placeholder="1" className="mt-1 w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none ring-[#AAFF00] focus:ring-2" />
            </label>
            <label className="block text-sm font-medium text-[#1A3A2A]">
              Category
              <select value={formData.category} onChange={(event) => setFormData((prev) => ({ ...prev, category: event.target.value }))} required className="mt-1 w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none ring-[#AAFF00] focus:ring-2">
                {CATEGORY_OPTIONS.map((category) => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </label>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="inline-flex items-center gap-2 rounded-xl border border-neutral-200 px-4 py-3 text-sm">
              <input
                type="checkbox"
                checked={formData.isFamilyFriendly}
                onChange={(event) => setFormData((prev) => ({ ...prev, isFamilyFriendly: event.target.checked }))}
              />
              Family Friendly
            </label>
            <label className="inline-flex items-center gap-2 rounded-xl border border-neutral-200 px-4 py-3 text-sm">
              <input
                type="checkbox"
                checked={formData.hasParking}
                onChange={(event) => setFormData((prev) => ({ ...prev, hasParking: event.target.checked }))}
              />
              Has Parking
            </label>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="block text-sm font-medium text-[#1A3A2A]">
              Price Range
              <input value={formData.priceRange} onChange={(event) => setFormData((prev) => ({ ...prev, priceRange: event.target.value }))} required placeholder="low" className="mt-1 w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none ring-[#AAFF00] focus:ring-2" />
            </label>
            <label className="block text-sm font-medium text-[#1A3A2A]">
              Grade
              <input type="number" min={0} max={5} value={formData.grade} onChange={(event) => setFormData((prev) => ({ ...prev, grade: event.target.value }))} required className="mt-1 w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none ring-[#AAFF00] focus:ring-2" />
            </label>
          </div>

          <label className="block text-sm font-medium text-[#1A3A2A]">
            Maps Link
            <input value={formData.mapsLink} onChange={(event) => setFormData((prev) => ({ ...prev, mapsLink: event.target.value }))} required placeholder="https://..." className="mt-1 w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none ring-[#AAFF00] focus:ring-2" />
          </label>

          <label className="block text-sm font-medium text-[#1A3A2A]">
            Type (optional)
            <select value={formData.type} onChange={(event) => setFormData((prev) => ({ ...prev, type: event.target.value }))} className="mt-1 w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none ring-[#AAFF00] focus:ring-2">
              {TYPE_OPTIONS.map((type) => (
                <option key={type || "none"} value={type}>{type || "No type"}</option>
              ))}
            </select>
          </label>

          <label className="block text-sm font-medium text-[#1A3A2A]">
            Images (optional, can select multiple)
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={(event) => setImages(Array.from(event.target.files ?? []))}
              className="mt-1 w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none ring-[#AAFF00] focus:ring-2"
            />
          </label>

          <details className="rounded-xl border border-neutral-200 p-3 text-sm text-neutral-700">
            <summary className="cursor-pointer font-semibold text-[#1A3A2A]">Advanced fields (optional)</summary>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <label className="block text-sm font-medium text-[#1A3A2A]">
                createdBy (UUID)
                <input value={formData.createdBy} onChange={(event) => setFormData((prev) => ({ ...prev, createdBy: event.target.value }))} placeholder="xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx" className="mt-1 w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none ring-[#AAFF00] focus:ring-2" />
              </label>
              <label className="block text-sm font-medium text-[#1A3A2A]">
                createdAt (ISO date-time)
                <input value={formData.createdAt} onChange={(event) => setFormData((prev) => ({ ...prev, createdAt: event.target.value }))} placeholder="2026-04-10T19:09:27.270Z" className="mt-1 w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none ring-[#AAFF00] focus:ring-2" />
              </label>
            </div>
          </details>

          {error ? <p className="text-sm text-red-600">{error}</p> : null}
          <button disabled={isSubmitting} className="w-full rounded-xl bg-[#AAFF00] px-5 py-3 text-sm font-semibold text-[#1A3A2A] transition hover:bg-[#97e600] disabled:opacity-70">
            {isSubmitting ? "Creating..." : "Create Spot"}
          </button>
        </form>
      </div>
    </div>
  );
}
