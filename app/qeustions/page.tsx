"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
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
    <div className="min-h-screen bg-[#f8f8f5] px-4 py-14 sm:px-6">
      <section className="mx-auto w-full max-w-3xl rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8">
        <h1 className="text-center text-3xl font-bold leading-tight text-[#1A3A2A] mb-3 sm:text-5xl">
          Help Us Plan Your Next Trip
        </h1>
        <p className="mt-3 text-center text-sm text-neutral-600 sm:text-base">
          Answer these three quick questions and we will tailor trip
          recommendations for you.
        </p>

        <form onSubmit={onSubmit} className="mt-8 space-y-5">
          <label className="block space-y-2">
            <span className="text-sm font-semibold text-[#1A3A2A]">
              1. What is your full name?
            </span>
            <input
              type="text"
              value={form.fullName}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, fullName: event.target.value }))
              }
              placeholder="Your full name"
              required
              className="w-full rounded-2xl border border-neutral-200 px-4 py-3 text-sm outline-none ring-[#AAFF00] transition focus:ring-2"
            />
          </label>

          <label className="block space-y-2">
            <span className="text-sm font-semibold text-[#1A3A2A]">
              2. What kind of traveler are you?
            </span>
            <textarea
              value={form.travelStyle}
              onChange={(event) =>
                setForm((prev) => ({
                  ...prev,
                  travelStyle: event.target.value,
                }))
              }
              placeholder="Example: I enjoy nature, photography, and calm places."
              rows={4}
              required
              className="w-full rounded-2xl border border-neutral-200 px-4 py-3 text-sm outline-none ring-[#AAFF00] transition focus:ring-2"
            />
          </label>

          <label className="block space-y-2">
            <span className="text-sm font-semibold text-[#1A3A2A]">
              3. What destination is on your bucket list?
            </span>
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
              className="w-full rounded-2xl border border-neutral-200 px-4 py-3 text-sm outline-none ring-[#AAFF00] transition focus:ring-2"
            />
          </label>

          {error ? <p className="text-sm text-red-600">{error}</p> : null}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-2xl bg-[#fdcb28] px-5 py-3 text-sm font-semibold text-[#1A3A2A] transition cursor-pointer disabled:opacity-70"
          >
            {isSubmitting ? "Submitting..." : "Submit Answers"}
          </button>
        </form>

      </section>
        <FaqSection />
    </div>
  );
}
