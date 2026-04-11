"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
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

const DEFAULT_CREATOR_UUID = "63d744fd-e83f-414a-8bc7-a520c07606b5";

export default function CreateSpotPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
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
    createdBy: DEFAULT_CREATOR_UUID,
    createdAt: "",
  });
  const [images, setImages] = useState<File[]>([]);

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (images.length === 0) {
      setError("At least one image is required. Backend returns 500 when images are empty.");
      return;
    }

    const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    if (!uuidPattern.test(formData.createdBy.trim())) {
      setError("createdBy must be a valid UUID.");
      return;
    }

    try {
      setIsSubmitting(true);

      await createPlace({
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

      router.push("/spots");
    } catch (submitError) {
      console.error(submitError);
      setError(submitError instanceof Error ? submitError.message : "Failed to create spot.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen">
      <div className="rihla-shell max-w-3xl px-4 py-10 sm:px-6">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-3xl font-bold text-[#1f3c38]">Create Spot</h1>
          <Link href="/spots" className="text-sm font-semibold text-[#1f5e54] hover:text-[#184942]">Back</Link>
        </div>

        <form onSubmit={onSubmit} className="rihla-panel space-y-4 p-6">
          <label className="block text-sm font-medium text-[#1f3c38]">
            Spot Name
            <input value={formData.name} onChange={(event) => setFormData((prev) => ({ ...prev, name: event.target.value }))} required placeholder="Spot name" className="mt-1 w-full rounded-xl border border-[#d7cebd] bg-[#fffef8] px-4 py-3 text-sm outline-none ring-[#1f6d60] focus:ring-2" />
          </label>
          <label className="block text-sm font-medium text-[#1f3c38]">
            Description
            <textarea value={formData.description} onChange={(event) => setFormData((prev) => ({ ...prev, description: event.target.value }))} required placeholder="Describe this place" rows={4} className="mt-1 w-full rounded-xl border border-[#d7cebd] bg-[#fffef8] px-4 py-3 text-sm outline-none ring-[#1f6d60] focus:ring-2" />
          </label>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="block text-sm font-medium text-[#1f3c38]">
              City ID
              <input type="number" value={formData.city} onChange={(event) => setFormData((prev) => ({ ...prev, city: event.target.value }))} required placeholder="1" className="mt-1 w-full rounded-xl border border-[#d7cebd] bg-[#fffef8] px-4 py-3 text-sm outline-none ring-[#1f6d60] focus:ring-2" />
            </label>
            <label className="block text-sm font-medium text-[#1f3c38]">
              Category
              <select value={formData.category} onChange={(event) => setFormData((prev) => ({ ...prev, category: event.target.value }))} required className="mt-1 w-full rounded-xl border border-[#d7cebd] bg-[#fffef8] px-4 py-3 text-sm outline-none ring-[#1f6d60] focus:ring-2">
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
            <label className="block text-sm font-medium text-[#1f3c38]">
              Price Range
              <input value={formData.priceRange} onChange={(event) => setFormData((prev) => ({ ...prev, priceRange: event.target.value }))} required placeholder="low" className="mt-1 w-full rounded-xl border border-[#d7cebd] bg-[#fffef8] px-4 py-3 text-sm outline-none ring-[#1f6d60] focus:ring-2" />
            </label>
            <label className="block text-sm font-medium text-[#1f3c38]">
              Grade
              <input type="number" min={0} max={5} value={formData.grade} onChange={(event) => setFormData((prev) => ({ ...prev, grade: event.target.value }))} required className="mt-1 w-full rounded-xl border border-[#d7cebd] bg-[#fffef8] px-4 py-3 text-sm outline-none ring-[#1f6d60] focus:ring-2" />
            </label>
          </div>

          <label className="block text-sm font-medium text-[#1f3c38]">
            Maps Link
            <input value={formData.mapsLink} onChange={(event) => setFormData((prev) => ({ ...prev, mapsLink: event.target.value }))} required placeholder="https://..." className="mt-1 w-full rounded-xl border border-[#d7cebd] bg-[#fffef8] px-4 py-3 text-sm outline-none ring-[#1f6d60] focus:ring-2" />
          </label>

          <label className="block text-sm font-medium text-[#1f3c38]">
            Type (optional)
            <select value={formData.type} onChange={(event) => setFormData((prev) => ({ ...prev, type: event.target.value }))} className="mt-1 w-full rounded-xl border border-[#d7cebd] bg-[#fffef8] px-4 py-3 text-sm outline-none ring-[#1f6d60] focus:ring-2">
              {TYPE_OPTIONS.map((type) => (
                <option key={type || "none"} value={type}>{type || "No type"}</option>
              ))}
            </select>
          </label>

          <label className="block text-sm font-medium text-[#1f3c38]">
            Images (required, can select multiple)
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={(event) => setImages(Array.from(event.target.files ?? []))}
              className="mt-1 w-full rounded-xl border border-[#d7cebd] bg-[#fffef8] px-4 py-3 text-sm outline-none ring-[#1f6d60] focus:ring-2"
              required
            />
          </label>

          <details className="rounded-xl border border-neutral-200 p-3 text-sm text-neutral-700">
            <summary className="cursor-pointer font-semibold text-[#1f3c38]">Advanced fields (optional)</summary>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <label className="block text-sm font-medium text-[#1f3c38]">
                createdBy (UUID)
                <input value={formData.createdBy} onChange={(event) => setFormData((prev) => ({ ...prev, createdBy: event.target.value }))} placeholder="xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx" className="mt-1 w-full rounded-xl border border-[#d7cebd] bg-[#fffef8] px-4 py-3 text-sm outline-none ring-[#1f6d60] focus:ring-2" />
              </label>
              <label className="block text-sm font-medium text-[#1f3c38]">
                createdAt (ISO date-time)
                <input value={formData.createdAt} onChange={(event) => setFormData((prev) => ({ ...prev, createdAt: event.target.value }))} placeholder="2026-04-10T19:09:27.270Z" className="mt-1 w-full rounded-xl border border-[#d7cebd] bg-[#fffef8] px-4 py-3 text-sm outline-none ring-[#1f6d60] focus:ring-2" />
              </label>
            </div>
          </details>

          {error ? <p className="text-sm text-red-600">{error}</p> : null}
          <button disabled={isSubmitting} className="w-full rounded-xl bg-[#1f6d60] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#19594f] disabled:opacity-70">
            {isSubmitting ? "Creating..." : "Create Spot"}
          </button>
        </form>
      </div>
    </div>
  );
}
