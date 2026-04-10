"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { EmptyState } from "@/components/EmptyState";
import { LoadingSkeleton } from "@/components/LoadingSkeleton";
import { mockPlaces, mockTrips } from "@/lib/mockData";
import { useRequireAuth } from "@/lib/auth";

export default function CreateTripPage() {
  const router = useRouter();
  const { user, isChecking } = useRequireAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    placeId: String(mockPlaces[0]?.id ?? ""),
    departureCity: mockTrips[0]?.departureCity ?? "Alger",
    date: "",
    price: "",
    maxParticipants: "8",
    description: "",
  });

  if (isChecking) {
    return <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6"><LoadingSkeleton mode="detail" /></div>;
  }

  if (!user) {
    return null;
  }

  if (success) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <EmptyState
          title="Trip created"
          message="Your trip was added in mock mode and is now visible in lists."
          icon="compass"
          action={<button type="button" onClick={() => router.push("/trips")} className="rounded-full bg-[#AAFF00] px-5 py-2 text-sm font-semibold text-[#1A3A2A]">Go to trips</button>}
        />
      </div>
    );
  }

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 700));
    setIsSubmitting(false);
    setSuccess(true);
  };

  return (
    <div className="min-h-screen bg-[#f8f8f5]">
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-3xl font-bold text-[#1A3A2A]">Create Trip</h1>
          <Link href="/trips" className="text-sm font-semibold text-[#1A3A2A] hover:text-[#5f8a00]">Back</Link>
        </div>

        <form onSubmit={onSubmit} className="space-y-4 rounded-2xl border border-neutral-200 bg-white p-6">
          <input value={formData.title} onChange={(event) => setFormData((prev) => ({ ...prev, title: event.target.value }))} required placeholder="Trip title" className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none ring-[#AAFF00] focus:ring-2" />
          <select value={formData.placeId} onChange={(event) => setFormData((prev) => ({ ...prev, placeId: event.target.value }))} className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none ring-[#AAFF00] focus:ring-2">
            {mockPlaces.map((place) => (
              <option key={place.id} value={place.id}>{place.name}</option>
            ))}
          </select>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <input value={formData.departureCity} onChange={(event) => setFormData((prev) => ({ ...prev, departureCity: event.target.value }))} required placeholder="Departure city" className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none ring-[#AAFF00] focus:ring-2" />
            <input type="date" value={formData.date} onChange={(event) => setFormData((prev) => ({ ...prev, date: event.target.value }))} required className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none ring-[#AAFF00] focus:ring-2" />
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <input type="number" value={formData.price} onChange={(event) => setFormData((prev) => ({ ...prev, price: event.target.value }))} required placeholder="Price (DZD)" className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none ring-[#AAFF00] focus:ring-2" />
            <input type="number" value={formData.maxParticipants} onChange={(event) => setFormData((prev) => ({ ...prev, maxParticipants: event.target.value }))} required placeholder="Max participants" className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none ring-[#AAFF00] focus:ring-2" />
          </div>
          <textarea value={formData.description} onChange={(event) => setFormData((prev) => ({ ...prev, description: event.target.value }))} required placeholder="Trip description" rows={4} className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none ring-[#AAFF00] focus:ring-2" />
          <button disabled={isSubmitting} className="w-full rounded-xl bg-[#AAFF00] px-5 py-3 text-sm font-semibold text-[#1A3A2A] transition hover:bg-[#97e600] disabled:opacity-70">
            {isSubmitting ? "Creating..." : "Create Trip"}
          </button>
        </form>
      </div>
    </div>
  );
}
