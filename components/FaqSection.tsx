"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

type FaqItem = {
  question: string;
  answer: string;
};

const faqItems: FaqItem[] = [
  {
    question: "What type of trips do you offer?",
    answer:
      "We offer cultural city escapes, desert adventures, coastal getaways, mountain hikes, and weekend community trips across Algeria. Every trip is curated for small groups and local experiences.",
  },
  {
    question: "Are your trips suitable for solo travelers?",
    answer:
      "Yes. Most of our members join solo and meet fellow travelers in small groups. Our hosts help everyone connect before and during the trip, so you never feel left out.",
  },
  {
    question: "Do you handle flights and visas?",
    answer:
      "We provide guidance and planning support, but flights and visa applications are booked by travelers directly. For selected packages, we can recommend partner agencies.",
  },
  {
    question: "Will there be on-ground support during the trip?",
    answer:
      "Absolutely. Each trip includes a local coordinator and clear check-in points. You will have real-time support for logistics, activity updates, and emergency help.",
  },
  {
    question: "How do I book a trip?",
    answer:
      "Browse available trips, open a trip page, and click Book. After submitting your details, you will receive confirmation, itinerary details, and payment instructions.",
  },
  {
    question: "What is included in the trip cost?",
    answer:
      "Inclusions depend on the trip, but usually cover accommodation, local transport, planned activities, and host support. Each listing clearly shows what is included and excluded.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="bg-[#f8f8f5] py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 className="mx-auto mb-10 max-w-3xl text-center font-bold leading-tight text-[#082f3a] sm:mb-14 sm:text-4xl">
          Everything You Need To Know
          <br />
          Before You Travel
        </h2>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
          {faqItems.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <article
                key={item.question}
                className="rounded-[2rem] border border-[#d9dce0] bg-white/55 px-6 py-6 shadow-[0_1px_0_rgba(12,26,34,0.03)] backdrop-blur-sm sm:px-8"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-5 text-left"
                >
                  <span className="text-xl font-semibold leading-tight text-[#07151b]">
                    {item.question}
                  </span>
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center text-[#0f596c]">
                    <Plus
                      className={`h-8 w-8 transition-transform duration-300 ${isOpen ? "rotate-45" : "rotate-0"}`}
                    />
                  </span>
                </button>

                {isOpen ? (
                  <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#27414a] sm:text-lg">
                    {item.answer}
                  </p>
                ) : null}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
