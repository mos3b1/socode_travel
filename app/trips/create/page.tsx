"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { LoadingSkeleton } from "@/components/LoadingSkeleton";
import { createTrip, getPlacesPage, type ApiPlaceDto } from "@/lib/api";
import { useRequireAuth } from "@/lib/auth";

export default function CreateTripPage() {
  const router = useRouter();
  const { user, isChecking } = useRequireAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loadingPlaces, setLoadingPlaces] = useState(true);
  const [places, setPlaces] = useState<ApiPlaceDto[]>([]);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    title: "",
    placeId: "",
    city: "1",
    tripType: "Family",
    targetGroup: "SOLO",
    budgetLevel: "low",
    preferences: "",
    creator: "",
    description: "",
    maxParticipants: "8",
    currentPeople: "1",
    meetingPoint: "",
    tripDate: "",
    estimatedDays: "1",
    contactInfo: "",
  });

  useEffect(() => {
    const loadPlaces = async () => {
      setLoadingPlaces(true);

      try {
        const response = await getPlacesPage({ page: 0, size: 50, sort: ["createdAt,desc"] });
        const items = response.content ?? [];
        setPlaces(items);

        if (items.length > 0) {
          setFormData((prev) => ({
            ...prev,
            placeId: prev.placeId || items[0].id,
            city: String(items[0].city),
            creator: prev.creator || items[0].createdBy || "",
          }));
        }
      } catch (requestError) {
        console.error(requestError);
        setError("Failed to load places from backend. You cannot create trip without places.");
        setPlaces([]);
      } finally {
        setLoadingPlaces(false);
      }
    };

    void loadPlaces();
  }, []);

  const selectedPlace = useMemo(
    () => places.find((item) => item.id === formData.placeId) ?? null,
    [formData.placeId, places],
  );

  if (isChecking) {
    return <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6"><LoadingSkeleton mode="detail" /></div>;
  }

  if (!user) {
    return null;
  }

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (!formData.placeId) {
      setError("Please select a place from backend before creating trip.");
      return;
    }

    if (!formData.creator.trim()) {
      setError("Creator UUID is required by backend for trip creation.");
      return;
    }

    try {
      setIsSubmitting(true);

      await createTrip({
        city: Number(formData.city) || selectedPlace?.city || 1,
        tripType: formData.tripType.trim(),
        targetGroup: formData.targetGroup.trim(),
        budgetLevel: formData.budgetLevel.trim(),
        preferences: formData.preferences.trim(),
        places: [formData.placeId],
        creator: formData.creator.trim(),
        title: formData.title.trim(),
        description: formData.description.trim(),
        maxPeople: Number(formData.maxParticipants) || 8,
        currentPeople: Number(formData.currentPeople) || 1,
        meetingPoint: formData.meetingPoint.trim(),
        tripDate: formData.tripDate,
        estimatedDays: Number(formData.estimatedDays) || 1,
        contactInfo: formData.contactInfo.trim(),
      });

      router.push("/trips");
      router.refresh();
    } catch (requestError) {
      console.error(requestError);
      setError(requestError instanceof Error ? requestError.message : "Failed to create trip.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen">
      <div className="rihla-shell max-w-3xl px-4 py-10 sm:px-6">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-3xl font-bold text-[#1f3c38]">Create Trip</h1>
          <Link href="/trips" className="text-sm font-semibold text-[#1f5e54] hover:text-[#184942]">Back</Link>
        </div>

        <form onSubmit={onSubmit} className="rihla-panel space-y-4 p-6">
          <label className="block text-sm font-medium text-[#1f3c38]">
            Trip Title
            <input value={formData.title} onChange={(event) => setFormData((prev) => ({ ...prev, title: event.target.value }))} required placeholder="Enter trip title" className="mt-1 w-full rounded-xl border border-[#d7cebd] bg-[#fffef8] px-4 py-3 text-sm outline-none ring-[#1f6d60] focus:ring-2" />
          </label>

          <label className="block text-sm font-medium text-[#1f3c38]">
            Select Place
            <select
              value={formData.placeId}
              onChange={(event) => {
                const nextPlace = places.find((item) => item.id === event.target.value);
                setFormData((prev) => ({
                  ...prev,
                  placeId: event.target.value,
                  city: String(nextPlace?.city ?? prev.city),
                  creator: nextPlace?.createdBy || prev.creator,
                }));
              }}
              className="mt-1 w-full rounded-xl border border-[#d7cebd] bg-[#fffef8] px-4 py-3 text-sm outline-none ring-[#1f6d60] focus:ring-2"
              required
              disabled={loadingPlaces || places.length === 0}
            >
              <option value="">{loadingPlaces ? "Loading places..." : "Choose a place"}</option>
              {places.map((place) => (
                <option key={place.id} value={place.id}>{place.name} (City #{place.city})</option>
              ))}
            </select>
          </label>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="block text-sm font-medium text-[#1f3c38]">
              City ID
              <input type="number" value={formData.city} onChange={(event) => setFormData((prev) => ({ ...prev, city: event.target.value }))} required placeholder="e.g. 16" className="mt-1 w-full rounded-xl border border-[#d7cebd] bg-[#fffef8] px-4 py-3 text-sm outline-none ring-[#1f6d60] focus:ring-2" />
            </label>
            <label className="block text-sm font-medium text-[#1f3c38]">
              Creator UUID
              <input value={formData.creator} onChange={(event) => setFormData((prev) => ({ ...prev, creator: event.target.value }))} required placeholder="xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx" className="mt-1 w-full rounded-xl border border-[#d7cebd] bg-[#fffef8] px-4 py-3 text-sm outline-none ring-[#1f6d60] focus:ring-2" />
            </label>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="block text-sm font-medium text-[#1f3c38]">
              Trip Type
              <input value={formData.tripType} onChange={(event) => setFormData((prev) => ({ ...prev, tripType: event.target.value }))} required placeholder="Family, Friends, Solo..." className="mt-1 w-full rounded-xl border border-[#d7cebd] bg-[#fffef8] px-4 py-3 text-sm outline-none ring-[#1f6d60] focus:ring-2" />
            </label>
            <label className="block text-sm font-medium text-[#1f3c38]">
              Target Group
              <input value={formData.targetGroup} onChange={(event) => setFormData((prev) => ({ ...prev, targetGroup: event.target.value }))} required placeholder="SOLO, FAMILY, FRIENDS..." className="mt-1 w-full rounded-xl border border-[#d7cebd] bg-[#fffef8] px-4 py-3 text-sm outline-none ring-[#1f6d60] focus:ring-2" />
            </label>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="block text-sm font-medium text-[#1f3c38]">
              Budget Level
              <input value={formData.budgetLevel} onChange={(event) => setFormData((prev) => ({ ...prev, budgetLevel: event.target.value }))} required placeholder="low, medium, high" className="mt-1 w-full rounded-xl border border-[#d7cebd] bg-[#fffef8] px-4 py-3 text-sm outline-none ring-[#1f6d60] focus:ring-2" />
            </label>
            <label className="block text-sm font-medium text-[#1f3c38]">
              Trip Date
              <input type="date" value={formData.tripDate} onChange={(event) => setFormData((prev) => ({ ...prev, tripDate: event.target.value }))} required className="mt-1 w-full rounded-xl border border-[#d7cebd] bg-[#fffef8] px-4 py-3 text-sm outline-none ring-[#1f6d60] focus:ring-2" />
            </label>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="block text-sm font-medium text-[#1f3c38]">
              Max Participants
              <input type="number" value={formData.maxParticipants} onChange={(event) => setFormData((prev) => ({ ...prev, maxParticipants: event.target.value }))} required placeholder="Total spots available" className="mt-1 w-full rounded-xl border border-[#d7cebd] bg-[#fffef8] px-4 py-3 text-sm outline-none ring-[#1f6d60] focus:ring-2" />
            </label>
            <label className="block text-sm font-medium text-[#1f3c38]">
              Current Participants
              <input type="number" value={formData.currentPeople} onChange={(event) => setFormData((prev) => ({ ...prev, currentPeople: event.target.value }))} required placeholder="People already joined" className="mt-1 w-full rounded-xl border border-[#d7cebd] bg-[#fffef8] px-4 py-3 text-sm outline-none ring-[#1f6d60] focus:ring-2" />
            </label>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="block text-sm font-medium text-[#1f3c38]">
              Meeting Point
              <input value={formData.meetingPoint} onChange={(event) => setFormData((prev) => ({ ...prev, meetingPoint: event.target.value }))} required placeholder="Where to meet" className="mt-1 w-full rounded-xl border border-[#d7cebd] bg-[#fffef8] px-4 py-3 text-sm outline-none ring-[#1f6d60] focus:ring-2" />
            </label>
            <label className="block text-sm font-medium text-[#1f3c38]">
              Estimated Days
              <input type="number" value={formData.estimatedDays} onChange={(event) => setFormData((prev) => ({ ...prev, estimatedDays: event.target.value }))} required placeholder="Trip duration in days" className="mt-1 w-full rounded-xl border border-[#d7cebd] bg-[#fffef8] px-4 py-3 text-sm outline-none ring-[#1f6d60] focus:ring-2" />
            </label>
          </div>

          <label className="block text-sm font-medium text-[#1f3c38]">
            Contact Info
            <input value={formData.contactInfo} onChange={(event) => setFormData((prev) => ({ ...prev, contactInfo: event.target.value }))} required placeholder="Phone or email for participants" className="mt-1 w-full rounded-xl border border-[#d7cebd] bg-[#fffef8] px-4 py-3 text-sm outline-none ring-[#1f6d60] focus:ring-2" />
          </label>

          <label className="block text-sm font-medium text-[#1f3c38]">
            Preferences
            <textarea value={formData.preferences} onChange={(event) => setFormData((prev) => ({ ...prev, preferences: event.target.value }))} required placeholder="Any special requirements or notes" rows={3} className="mt-1 w-full rounded-xl border border-[#d7cebd] bg-[#fffef8] px-4 py-3 text-sm outline-none ring-[#1f6d60] focus:ring-2" />
          </label>
          <label className="block text-sm font-medium text-[#1f3c38]">
            Trip Description
            <textarea value={formData.description} onChange={(event) => setFormData((prev) => ({ ...prev, description: event.target.value }))} required placeholder="Describe the trip itinerary and activities" rows={4} className="mt-1 w-full rounded-xl border border-[#d7cebd] bg-[#fffef8] px-4 py-3 text-sm outline-none ring-[#1f6d60] focus:ring-2" />
          </label>

          {error ? <p className="text-sm text-red-600">{error}</p> : null}

          <button disabled={isSubmitting} className="w-full rounded-xl bg-[#1f6d60] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#19594f] disabled:opacity-70">
            {isSubmitting ? "Creating..." : "Create Trip"}
          </button>
        </form>
      </div>
    </div>
  );
}
