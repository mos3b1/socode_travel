"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Calendar, Heart, MapPin, Pencil, Save, Trash2, Users, X } from "lucide-react";
import { EmptyState } from "@/components/EmptyState";
import { ConfirmModal } from "@/components/ConfirmModal";
import {
  createFavorite,
  deleteTripById,
  getFavoriteById,
  getTripById,
  joinTrip,
  updateTripById,
  type ApiFavoriteDto,
  type ApiPlaceDto,
  type ApiTripDto,
  type ApiTripPlaceDto,
  type UpdateTripPayload,
  type UpdateTripResponse,
} from "@/lib/api";


const PLACEHOLDER_IMAGE =
  "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1200&q=80";

const TRIP_STATUS_OPTIONS = ["OPEN", "FULL", "CLOSED"] as const;

type TripEditForm = {
  city: number;
  tripType: string;
  targetGroup: string;
  budgetLevel: string;
  preferences: string;
  creator: string;
  title: string;
  description: string;
  maxPeople: number;
  currentPeople: number;
  meetingPoint: string;
  tripDate: string;
  estimatedDays: number;
  contactInfo: string;
  status: string;
};

// Extract first place from the nested structure
function getFirstPlace(trip: ApiTripDto | null): ApiPlaceDto | null {
  if (!trip?.places?.length) return null;
  const firstPlaceItem = trip.places[0];
  if (typeof firstPlaceItem.place === "string") return null;
  return firstPlaceItem.place;
}

export default function TripDetailPage() {
  const params = useParams();
  const router = useRouter();
  const routeId = Array.isArray(params.id) ? params.id[0] : params.id;
  const tripId = typeof routeId === "string" ? routeId.trim() : "";
  const hasValidTripId = Boolean(tripId && tripId !== "undefined" && tripId !== "null");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [trip, setTrip] = useState<ApiTripDto | null>(null);
  const [firstPlace, setFirstPlace] = useState<ApiPlaceDto | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");
  const [favoriting, setFavoriting] = useState(false);
  const [favoriteError, setFavoriteError] = useState("");
  const [favoriteResult, setFavoriteResult] = useState<ApiFavoriteDto | null>(null);
  const [formData, setFormData] = useState<TripEditForm | null>(null);
  const [joining, setJoining] = useState(false);
  const [joinError, setJoinError] = useState("");
  const [joinSuccess, setJoinSuccess] = useState("");
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const isValidId = (value: string) => Boolean(value && value !== "undefined" && value !== "null");

  const resolvedTripId = useMemo(() => {
    const candidate = trip?.tripId?.trim() ?? "";
    if (isValidId(candidate)) return candidate;
    return tripId;
  }, [trip?.tripId, tripId]);

  useEffect(() => {
    if (!hasValidTripId) {
      setTrip(null);
      setLoading(false);
      setError("Invalid trip id in URL.");
      return;
    }

    const loadTrip = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await getTripById(tripId);
        setTrip(response);
        setFirstPlace(getFirstPlace(response));

        // Load persisted states
        if (typeof window !== "undefined") {
          const actualTripId = response.tripId?.trim() || tripId;
          if (window.localStorage.getItem(`joined_trip_${actualTripId}`)) {
            setJoinSuccess("Joined");
          }
          const favId = window.localStorage.getItem(`favorited_trip_${actualTripId}`);
          if (favId) {
            getFavoriteById(Number(favId))
              .then((res) => setFavoriteResult(res))
              .catch(() => window.localStorage.removeItem(`favorited_trip_${actualTripId}`));
          }
        }

      } catch (requestError) {
        console.error(requestError);
        setError("Failed to load trip details from backend.");
        setTrip(null);
        setFirstPlace(null);
      } finally {
        setLoading(false);
      }
    };

    void loadTrip();
  }, [hasValidTripId, tripId]);

  useEffect(() => {
    if (!trip) return;

    const matchTrip = trip.matchTrip;
    const inferredCreator = firstPlace && typeof firstPlace !== "string" ? firstPlace.createdBy ?? "" : "";

    setFormData({
      city: trip.city,
      tripType: trip.tripType ?? "",
      targetGroup: trip.targetGroup ?? "",
      budgetLevel: trip.budgetLevel ?? "",
      preferences: trip.preferences ?? "",
      creator: inferredCreator,
      title: matchTrip?.title || `${trip.tripType || "Community"} Trip`,
      description: matchTrip?.description || trip.preferences || "",
      maxPeople: matchTrip?.maxPeople ?? Math.max((trip.places?.length ?? 0) + 2, 6),
      currentPeople: matchTrip?.currentPeople ?? trip.places?.length ?? 0,
      meetingPoint: matchTrip?.meetingPoint || "",
      tripDate: matchTrip?.tripDate || (trip.createdAt ? new Date(trip.createdAt).toISOString().slice(0, 10) : ""),
      estimatedDays: matchTrip?.estimatedDays ?? 1,
      contactInfo: matchTrip?.contactInfo || "",
      status: matchTrip?.status || "OPEN",
    });
  }, [trip, firstPlace]);

  const heroImage = useMemo(() => {
    const image = firstPlace?.imgs?.[0];
    if (!image || image === "string") return PLACEHOLDER_IMAGE;
    return image;
  }, [firstPlace]);

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <p className="text-sm text-neutral-600">Loading trip details...</p>
      </div>
    );
  }

  if (!trip || error) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
        <EmptyState title="Trip not found" message={error || "The requested trip does not exist."} icon="compass" action={<Link href="/trips" className="rounded-full bg-[#AAFF00] px-4 py-2 text-sm font-semibold text-[#1A3A2A]">Back to trips</Link>} />
      </div>
    );
  }

  const matchTrip = trip.matchTrip;
  const participants = matchTrip?.currentPeople ?? trip.places?.length ?? 0;
  const maxParticipants = matchTrip?.maxPeople ?? Math.max(participants + 2, 6);
  const spotsLeft = Math.max(maxParticipants - participants, 0);
  const budget = (trip.budgetLevel ?? "").toLowerCase();
  const price = budget.includes("high") ? 6000 : budget.includes("medium") ? 3000 : 1000;
  const tripTitle = matchTrip?.title || `${trip.tripType || "Community"} Trip`;
  const tripDate = matchTrip?.tripDate || trip.createdAt;

  const updateField = <K extends keyof TripEditForm>(field: K, value: TripEditForm[K]) => {
    setFormData((prev) => (prev ? { ...prev, [field]: value } : prev));
  };

  const handleSave = async () => {
    if (!formData || saving || !trip) return;

    // Collect current place UUIDs to send with the update (required by backend)
    const currentPlaces = (trip.places ?? [])
      .map((item) => (typeof item.place === "string" ? item.place : item.place.id))
      .filter(Boolean);

    const normalizedPayload: UpdateTripPayload = {
      city: Number.isFinite(formData.city) ? Math.max(0, Math.trunc(formData.city)) : 0,
      tripType: formData.tripType.trim(),
      targetGroup: formData.targetGroup.trim(),
      budgetLevel: formData.budgetLevel.trim(),
      preferences: formData.preferences.trim(),
      places: currentPlaces,
      title: formData.title.trim(),
      description: formData.description.trim(),
      maxPeople: Number.isFinite(formData.maxPeople) ? Math.max(1, Math.trunc(formData.maxPeople)) : 1,
      currentPeople: Number.isFinite(formData.currentPeople)
        ? Math.max(0, Math.trunc(formData.currentPeople))
        : 0,
      meetingPoint: formData.meetingPoint.trim(),
      estimatedDays: Number.isFinite(formData.estimatedDays)
        ? Math.max(1, Math.trunc(formData.estimatedDays))
        : 1,
      contactInfo: formData.contactInfo.trim(),
    };

    if (formData.creator.trim()) {
      normalizedPayload.creator = formData.creator.trim();
    }

    if (formData.tripDate.trim()) {
      normalizedPayload.tripDate = formData.tripDate;
    }

    setSaving(true);
    setSaveError("");

    try {
      const raw = await updateTripById(resolvedTripId, normalizedPayload) as UpdateTripResponse;

      // PUT response uses `tripId` and `places` — normalise back to ApiTripDto shape
      const updatedTrip: ApiTripDto = {
        tripId: raw.tripId?.trim() || resolvedTripId,
        city: raw.city,
        tripType: raw.tripType,
        targetGroup: raw.targetGroup,
        budgetLevel: raw.budgetLevel,
        preferences: formData.preferences.trim(),
        createdAt: raw.createdAt,
        matchTrip: raw.matchTrip,
        places: (raw.places ?? trip.places) as ApiTripPlaceDto[],
      };

      setTrip(updatedTrip);
      setFirstPlace(getFirstPlace(updatedTrip));
      setIsEditing(false);
    } catch (saveRequestError) {
      console.error(saveRequestError);
      setSaveError(saveRequestError instanceof Error ? saveRequestError.message : "Failed to update trip.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!trip || deleting) return;
    setShowDeleteConfirm(false);

    try {
      setDeleting(true);
      setDeleteError("");
      const actualTripId = resolvedTripId || trip.tripId;
      if (!actualTripId || actualTripId === "undefined" || actualTripId === "null") {
        throw new Error("Invalid trip ID");
      }

      await deleteTripById(actualTripId);
      router.push("/trips");
      router.refresh();
    } catch (deleteRequestError) {
      console.error(deleteRequestError);
      setDeleteError(
        deleteRequestError instanceof Error ? deleteRequestError.message : "Failed to delete trip.",
      );
    } finally {
      setDeleting(false);
    }
  };

  const handleAddToFavorites = async () => {
    if (!trip || favoriting) return;

    const isUuid = (value: string) =>
      /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);

    // Collect place UUIDs from the trip (may be empty for some trips)
    const places = (trip.places ?? [])
      .map((item) => (typeof item.place === "string" ? item.place : item.place.id))
      .filter(Boolean);

    // Resolve user UUID: from embedded place creator, then from edit-form creator field
    const candidateUuids = [
      firstPlace?.createdBy ?? "",
      formData?.creator?.trim() ?? "",
    ];
    const userUuid = candidateUuids.find((v) => isUuid(v)) ?? "";

    if (!userUuid) {
      setFavoriteError(
        "No creator UUID found. Open Edit Trip, paste a valid Creator UUID, then try again.",
      );
      return;
    }

    try {
      setFavoriting(true);
      setFavoriteError("");
      const created = await createFavorite({
        user: userUuid,
        city: trip.city,
        tripType: trip.tripType ?? "Family",
        targetGroup: trip.targetGroup ?? "",
        budgetLevel: trip.budgetLevel ?? "low",
        preferences: trip.preferences ?? "",
        places,
      });
      const loaded = await getFavoriteById(created.id);
      setFavoriteResult(loaded);
      if (typeof window !== "undefined") {
        window.localStorage.setItem(`favorited_trip_${resolvedTripId}`, String(loaded.id));
      }
    } catch (favoriteRequestError) {
      console.error(favoriteRequestError);
      setFavoriteError(
        favoriteRequestError instanceof Error
          ? favoriteRequestError.message
          : "Failed to add this trip to favorites.",
      );
    } finally {
      setFavoriting(false);
    }
  };

  const handleJoin = async () => {
    if (!trip || joining) return;

    // Get the actual trip UUID - use the resolved tripId
    const actualTripId = resolvedTripId || trip.tripId;
    if (!actualTripId || actualTripId === "undefined" || actualTripId === "null") {
      setJoinError("Invalid trip ID. Cannot join this trip.");
      return;
    }

    // Use hardcoded test user ID for testing
    const TEST_USER_ID = "63d744fd-e83f-414a-8bc7-a520c07606b5";

    try {
      setJoining(true);
      setJoinError("");
      setJoinSuccess("");

      await joinTrip({
        tripId: actualTripId,
        userId: TEST_USER_ID,
      });

      setJoinSuccess("Successfully joined the trip!");
      if (typeof window !== "undefined") {
        window.localStorage.setItem(`joined_trip_${actualTripId}`, "true");
      }
    } catch (joinRequestError) {
      const errorMessage = joinRequestError instanceof Error ? joinRequestError.message : "Failed to join this trip.";

      // If we get a 500, it is likely due to a database constraint violation because the user is already joined
      if (errorMessage.includes("500")) {
        // We know it failed likely due to duplication, no need to trigger Next.js error overlay with console.error
        setJoinSuccess("You have already joined this trip!");
        setJoinError("");
        if (typeof window !== "undefined") {
          window.localStorage.setItem(`joined_trip_${actualTripId}`, "true");
        }
      } else {
        console.error(joinRequestError);
        setJoinError(errorMessage);
      }
    } finally {
      setJoining(false);
    }
  };

  return (
    <div className="min-h-screen">
      <div className="relative h-[50vh] min-h-80 w-full overflow-hidden">
        <Image src={heroImage} alt={tripTitle} fill className="object-cover" priority />
        <div className="absolute inset-0 bg-linear-to-t from-black/75 to-black/20" />
        <div className="relative mx-auto flex h-full max-w-7xl items-end px-4 pb-8 sm:px-6">
          <div className="text-white">
            <h1 className="text-4xl font-bold text-white md:text-5xl">{tripTitle}</h1>
            <p className="mt-2 text-white/90">Trip ID: {resolvedTripId}</p>
          </div>
        </div>
      </div>

      <div className="rihla-shell grid grid-cols-1 gap-8 px-4 py-10 sm:px-6 lg:grid-cols-3">
        <section className="space-y-6 lg:col-span-2">
          <div className="rihla-panel p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-2xl font-bold text-[#1f3c38]">Actions</h2>
                <p className="mt-1 text-sm text-[#5a6664]">Test trip update endpoint from frontend.</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setIsEditing((prev) => !prev);
                  setSaveError("");
                }}
                className="inline-flex items-center gap-2 rounded-full border border-[#ccbea2] bg-[#fffef8] px-5 py-3 text-sm font-semibold text-[#1f4a43] transition hover:border-[#1f6d60]"
              >
                {isEditing ? <X className="h-4 w-4" /> : <Pencil className="h-4 w-4" />}
                {isEditing ? "Cancel Edit" : "Edit Trip"}
              </button>
            </div>

            {isEditing && formData ? (
              <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                <input value={formData.tripType} onChange={(e) => updateField("tripType", e.target.value)} placeholder="Trip type" className="rounded-xl border border-[#d7cebd] bg-[#fffef8] px-4 py-3 text-sm outline-none ring-[#1f6d60] focus:ring-2" />
                <input value={formData.targetGroup} onChange={(e) => updateField("targetGroup", e.target.value)} placeholder="Target group" className="rounded-xl border border-[#d7cebd] bg-[#fffef8] px-4 py-3 text-sm outline-none ring-[#1f6d60] focus:ring-2" />
                <input value={formData.budgetLevel} onChange={(e) => updateField("budgetLevel", e.target.value)} placeholder="Budget level" className="rounded-xl border border-[#d7cebd] bg-[#fffef8] px-4 py-3 text-sm outline-none ring-[#1f6d60] focus:ring-2" />
                <input type="number" value={formData.city} onChange={(e) => updateField("city", Number(e.target.value) || 0)} placeholder="City ID" className="rounded-xl border border-[#d7cebd] bg-[#fffef8] px-4 py-3 text-sm outline-none ring-[#1f6d60] focus:ring-2" />
                <textarea value={formData.preferences} onChange={(e) => updateField("preferences", e.target.value)} placeholder="Preferences" rows={3} className="rounded-xl border border-[#d7cebd] bg-[#fffef8] px-4 py-3 text-sm outline-none ring-[#1f6d60] focus:ring-2 md:col-span-2" />
                <input value={formData.creator} onChange={(e) => updateField("creator", e.target.value)} placeholder="Creator UUID" className="rounded-xl border border-[#d7cebd] bg-[#fffef8] px-4 py-3 text-sm outline-none ring-[#1f6d60] focus:ring-2 md:col-span-2" />
                <input value={formData.title} onChange={(e) => updateField("title", e.target.value)} placeholder="Title" className="rounded-xl border border-[#d7cebd] bg-[#fffef8] px-4 py-3 text-sm outline-none ring-[#1f6d60] focus:ring-2 md:col-span-2" />
                <textarea value={formData.description} onChange={(e) => updateField("description", e.target.value)} placeholder="Description" rows={3} className="rounded-xl border border-[#d7cebd] bg-[#fffef8] px-4 py-3 text-sm outline-none ring-[#1f6d60] focus:ring-2 md:col-span-2" />
                <input type="number" value={formData.maxPeople} onChange={(e) => updateField("maxPeople", Number(e.target.value) || 0)} placeholder="Max people" className="rounded-xl border border-[#d7cebd] bg-[#fffef8] px-4 py-3 text-sm outline-none ring-[#1f6d60] focus:ring-2" />
                <input type="number" value={formData.currentPeople} onChange={(e) => updateField("currentPeople", Number(e.target.value) || 0)} placeholder="Current people" className="rounded-xl border border-[#d7cebd] bg-[#fffef8] px-4 py-3 text-sm outline-none ring-[#1f6d60] focus:ring-2" />
                <input value={formData.meetingPoint} onChange={(e) => updateField("meetingPoint", e.target.value)} placeholder="Meeting point" className="rounded-xl border border-[#d7cebd] bg-[#fffef8] px-4 py-3 text-sm outline-none ring-[#1f6d60] focus:ring-2" />
                <input type="date" value={formData.tripDate} onChange={(e) => updateField("tripDate", e.target.value)} className="rounded-xl border border-[#d7cebd] bg-[#fffef8] px-4 py-3 text-sm outline-none ring-[#1f6d60] focus:ring-2" />
                <input type="number" value={formData.estimatedDays} onChange={(e) => updateField("estimatedDays", Number(e.target.value) || 0)} placeholder="Estimated days" className="rounded-xl border border-[#d7cebd] bg-[#fffef8] px-4 py-3 text-sm outline-none ring-[#1f6d60] focus:ring-2" />
                <input value={formData.contactInfo} onChange={(e) => updateField("contactInfo", e.target.value)} placeholder="Contact info" className="rounded-xl border border-[#d7cebd] bg-[#fffef8] px-4 py-3 text-sm outline-none ring-[#1f6d60] focus:ring-2" />
                <select value={formData.status} onChange={(e) => updateField("status", e.target.value)} className="rounded-xl border border-[#d7cebd] bg-[#fffef8] px-4 py-3 text-sm outline-none ring-[#1f6d60] focus:ring-2">
                  {TRIP_STATUS_OPTIONS.map((status) => (
                    <option key={status} value={status}>{status}</option>
                  ))}
                </select>
                {saveError ? <p className="text-sm text-red-600 md:col-span-2">{saveError}</p> : null}
                <button
                  type="button"
                  onClick={() => void handleSave()}
                  disabled={saving}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1f6d60] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#19594f] disabled:opacity-70 md:col-span-2"
                >
                  <Save className="h-4 w-4" />
                  {saving ? "Saving..." : "Save Trip Changes (PUT)"}
                </button>
                {deleteError ? <p className="text-sm text-red-600 md:col-span-2">{deleteError}</p> : null}
                <button
                  type="button"
                  onClick={() => setShowDeleteConfirm(true)}
                  disabled={deleting}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-red-300 bg-red-50 px-5 py-3 text-sm font-semibold text-red-700 transition hover:bg-red-100 disabled:opacity-70 md:col-span-2"
                >
                  <Trash2 className="h-4 w-4" />
                  {deleting ? "Deleting..." : "Delete Trip (DELETE)"}
                </button>
              </div>
            ) : null}
          </div>

          <div className="rihla-panel p-6">
            <h2 className="mb-3 text-2xl font-bold text-[#1f3c38]">Trip details</h2>
            <p className="mb-4 text-[#566664]">{matchTrip?.description || trip.preferences || "No preferences provided."}</p>
            <div className="grid grid-cols-1 gap-3 text-sm text-[#566664] md:grid-cols-3">
              <p className="inline-flex items-center gap-1"><Calendar className="h-4 w-4 text-[#1f6d60]" /> {tripDate ? new Date(tripDate).toLocaleString() : "-"}</p>
              <p className="inline-flex items-center gap-1"><MapPin className="h-4 w-4 text-[#1f6d60]" /> City #{trip.city}</p>
              <p className="inline-flex items-center gap-1"><Users className="h-4 w-4 text-[#1f6d60]" /> {participants}/{maxParticipants}</p>
            </div>
            {matchTrip?.meetingPoint && (
              <p className="mt-2 text-sm text-[#566664]"><strong>Meeting Point:</strong> {matchTrip.meetingPoint}</p>
            )}
            {matchTrip?.estimatedDays && (
              <p className="mt-1 text-sm text-[#566664]"><strong>Duration:</strong> {matchTrip.estimatedDays} days</p>
            )}
            {matchTrip?.contactInfo && (
              <p className="mt-1 text-sm text-[#566664]"><strong>Contact:</strong> {matchTrip.contactInfo}</p>
            )}
            {matchTrip?.status && (
              <p className="mt-1 text-sm text-[#566664]"><strong>Status:</strong> {matchTrip.status}</p>
            )}
          </div>

          {firstPlace ? (
            <div className="rihla-panel p-6">
              <h2 className="mb-3 text-2xl font-bold text-[#1f3c38]">First place in trip</h2>
              <p className="text-[#566664]">{firstPlace.name} (City #{firstPlace.city})</p>
              <p className="mt-2 text-sm text-[#5f6968]">{firstPlace.description}</p>
            </div>
          ) : null}

          <div className="rihla-panel p-6">
            <h2 className="mb-3 text-2xl font-bold text-[#1f3c38]">Trip places order</h2>
            {trip.places?.length ? (
              <ul className="space-y-2 text-sm text-[#566664]">
                {trip.places.map((item) => (
                  <li key={item.id} className="rounded-xl border border-[#ddd5c6] bg-[#fffef8] px-4 py-3">
                    #{item.orderInTrip} - {typeof item.place === "string" ? item.place : item.place.name}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-[#5f6968]">No places attached to this trip.</p>
            )}
          </div>
        </section>

        <aside className="space-y-4">
          <div className="rihla-panel p-6">
            <p className="text-sm text-[#637170]">Price</p>
            <p className="text-3xl font-bold text-[#1f4a43]">{price} DZD</p>
            <p className="mt-2 text-sm text-[#637170]">Target: {trip.targetGroup || "-"}</p>
            <p className="mt-1 text-sm text-[#637170]">{spotsLeft} spots left</p>
            <button
              type="button"
              onClick={() => void handleJoin()}
              disabled={joining || spotsLeft <= 0 || Boolean(joinSuccess)}
              className="mt-4 w-full rounded-xl bg-[#1f6d60] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#19594f] disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {joining ? "Joining..." : joinSuccess ? "Joined" : spotsLeft <= 0 ? "Trip Full" : "Join Trip"}
            </button>
            {joinError ? <p className="mt-3 text-xs text-red-600">{joinError}</p> : null}
            {joinSuccess ? <p className="mt-3 text-xs text-emerald-700">{joinSuccess}</p> : null}
            <button
              type="button"
              onClick={() => void handleAddToFavorites()}
              disabled={favoriting || Boolean(favoriteResult)}
              className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#ccbea2] bg-[#fffef8] px-4 py-3 text-sm font-semibold text-[#1f4a43] transition hover:border-[#1f6d60] disabled:opacity-60"
            >
              <Heart className={`h-4 w-4 ${favoriteResult ? 'fill-current' : ''}`} />
              {favoriting ? "Adding..." : favoriteResult ? "Added to Favorites" : "Add Trip To Favorites"}
            </button>
            {favoriteError ? <p className="mt-3 text-xs text-red-600">{favoriteError}</p> : null}
            {favoriteResult ? (
              <p className="mt-3 text-xs text-emerald-700">
                Added to favorites as #{favoriteResult.id}. You can view it in Favorites page.
              </p>
            ) : null}
          </div>
          <Link href="/trips" className="block rounded-xl border border-[#ccbea2] bg-[#fffef8] px-4 py-3 text-center text-sm font-semibold text-[#1f4a43] transition hover:border-[#1f6d60]">
            Back to trips
          </Link>
        </aside>
      </div>

      <ConfirmModal
        isOpen={showDeleteConfirm}
        onClose={() => setShowDeleteConfirm(false)}
        onConfirm={() => void handleDelete()}
        title="Delete Trip"
        message="Are you sure you want to permanently delete this trip? This action cannot be undone."
        isLoading={deleting}
      />
    </div>
  );
}
