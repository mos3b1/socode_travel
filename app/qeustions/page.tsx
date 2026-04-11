"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Compass, MapPinned, Sparkles, ShieldCheck } from "lucide-react";
import { FaqSection } from "@/components/FaqSection";

export default function QuestionsPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    fullName: "",
    travelStyle: "",
    dreamDestination: "",
  });

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/questions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => ({}))) as {
          error?: string;
        };
        throw new Error(data.error ?? "Submission failed");
      }

      router.push("/trips");
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f3f4f4]">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-stretch">
          <section className="relative overflow-hidden rounded-[2.25rem] border border-[#d7e2e4] bg-white shadow-[0_18px_45px_rgba(6,34,43,0.08)]">
            <div className="absolute -left-20 top-10 h-56 w-56 rounded-full bg-[#0f596c]/10 blur-3xl" />
            <div className="absolute -bottom-20 right-0 h-64 w-64 rounded-full bg-[#fdcb28]/18 blur-3xl" />

            <div className="relative h-full p-6 sm:p-8 lg:p-10">
              <p className="inline-flex items-center gap-2 rounded-full border border-[#b9dbe3] bg-[#dcf2f7] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#0b4f5f]">
                <Sparkles className="h-4 w-4" />
                Quick Trip Match
              </p>

              <h1 className="mt-5 max-w-xl text-4xl font-bold leading-[1.02] text-[#042f3b] sm:text-5xl lg:text-6xl">
                Help Us Shape Your Next Travel Experience
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4a5a60] sm:text-lg">
                Tell us a few things about you, and we’ll use them to guide you toward trips that fit your pace, style,
                and dream destinations.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                <div className="rounded-3xl border border-[#dfe9ec] bg-[#f8fbfc] p-4">
                  <Compass className="h-6 w-6 text-[#0b4f5f]" />
                  <p className="mt-3 text-sm font-semibold text-[#062d39]">Personalized</p>
                  <p className="mt-1 text-sm text-[#4a5a60]">Trips matched to your style.</p>
                </div>
                <div className="rounded-3xl border border-[#dfe9ec] bg-[#f8fbfc] p-4">
                  <MapPinned className="h-6 w-6 text-[#0b4f5f]" />
                  <p className="mt-3 text-sm font-semibold text-[#062d39]">Curated</p>
                  <p className="mt-1 text-sm text-[#4a5a60]">Places chosen with care.</p>
                </div>
                <div className="rounded-3xl border border-[#dfe9ec] bg-[#f8fbfc] p-4">
                  <ShieldCheck className="h-6 w-6 text-[#0b4f5f]" />
                  <p className="mt-3 text-sm font-semibold text-[#062d39]">Trusted</p>
                  <p className="mt-1 text-sm text-[#4a5a60]">Safe and clear planning.</p>
                </div>
              </div>

              <div className="mt-8 overflow-hidden rounded-4xl border border-white/80 bg-white shadow-[0_16px_35px_rgba(6,34,43,0.12)]">
                <div className="relative aspect-16/10 w-full">
                  <Image
                    src="/whyChoseUs.png"
                    alt="Travel inspiration"
                    fill
                    className="object-cover"
                    sizes="(min-width: 1024px) 46vw, 100vw"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-[#05212b]/80 via-[#05212b]/25 to-transparent p-5">
                    <p className="text-sm font-semibold text-white">Start with three simple answers</p>
                    <p className="mt-1 text-sm text-white/85">We’ll use them to tailor your next trip ideas.</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="rounded-[2.25rem] border border-[#d7e2e4] bg-white p-6 shadow-[0_18px_45px_rgba(6,34,43,0.08)] sm:p-8 lg:p-10">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#0b4f5f]">Your Details</p>
                <h2 className="mt-3 text-2xl font-bold text-[#042f3b] sm:text-3xl">
                  Tell us a little about your travel preferences
                </h2>
              </div>
              <Link
                href="/trips"
                className="hidden items-center gap-2 rounded-full border border-[#d7e2e4] px-4 py-2 text-sm font-semibold text-[#042f3b] transition hover:border-[#0b4f5f] hover:text-[#0b4f5f] lg:inline-flex"
              >
                View Trips
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <form onSubmit={onSubmit} className="mt-8 space-y-5">
              <label className="block space-y-2">
                <span className="text-sm font-semibold text-[#042f3b]">1. What is your full name?</span>
                <input
                  type="text"
                  value={form.fullName}
                  onChange={(event) =>
                    setForm((prev) => ({ ...prev, fullName: event.target.value }))
                  }
                  placeholder="Your full name"
                  required
                  className="w-full rounded-2xl border border-[#d7e2e4] bg-[#fbfcfc] px-4 py-3 text-sm text-[#042f3b] outline-none ring-[#0b4f5f] transition placeholder:text-[#8da0a7] focus:border-[#0b4f5f] focus:ring-2"
                />
              </label>

              <label className="block space-y-2">
                <span className="text-sm font-semibold text-[#042f3b]">2. What kind of traveler are you?</span>
                <textarea
                  value={form.travelStyle}
                  onChange={(event) =>
                    setForm((prev) => ({
                      ...prev,
                      travelStyle: event.target.value,
                    }))
                  }
                  placeholder="Example: I enjoy nature, photography, calm places, and local food."
                  rows={4}
                  required
                  className="w-full rounded-2xl border border-[#d7e2e4] bg-[#fbfcfc] px-4 py-3 text-sm text-[#042f3b] outline-none ring-[#0b4f5f] transition placeholder:text-[#8da0a7] focus:border-[#0b4f5f] focus:ring-2"
                />
              </label>

              <label className="block space-y-2">
                <span className="text-sm font-semibold text-[#042f3b]">3. What destination is on your bucket list?</span>
                <textarea
                  value={form.dreamDestination}
                  onChange={(event) =>
                    setForm((prev) => ({
                      ...prev,
                      dreamDestination: event.target.value,
                    }))
                  }
                  placeholder="Tell us where you want to go and why."
                  rows={4}
                  required
                  className="w-full rounded-2xl border border-[#d7e2e4] bg-[#fbfcfc] px-4 py-3 text-sm text-[#042f3b] outline-none ring-[#0b4f5f] transition placeholder:text-[#8da0a7] focus:border-[#0b4f5f] focus:ring-2"
                />
              </label>

              {error ? (
                <p className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {error}
                </p>
              ) : null}

              <button
                type="submit"
                disabled={isSubmitting}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#fdcb28] px-5 py-3.5 text-sm font-semibold text-[#1A3A2A] transition hover:bg-[#f2c01f] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isSubmitting ? "Submitting..." : "Submit Answers"}
                {!isSubmitting ? <ArrowRight className="h-4 w-4" /> : null}
              </button>

              <p className="text-center text-xs leading-relaxed text-[#6d7d83]">
                Your answers are used to personalize trip recommendations and improve your experience.
              </p>
            </form>

            <div className="mt-8 flex items-center justify-between rounded-3xl border border-[#d7e2e4] bg-[#f8fbfc] px-4 py-3 text-sm text-[#4a5a60]">
              <span>Need inspiration?</span>
              <Link href="/spots" className="font-semibold text-[#0b4f5f] hover:underline">
                Explore spots
              </Link>
            </div>
          </section>
        </div>

        <div className="mt-8">
          <FaqSection />
        </div>
      </div>
    </div>
  );
}
