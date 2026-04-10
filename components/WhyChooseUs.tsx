import Image from "next/image";
import Link from "next/link";
import { BadgeCheck, Clock3, Sparkles, Users } from "lucide-react";

const reasons = [
  {
    title: "Local-First Experiences",
    text: "Our trips focus on authentic places, local guides, and cultural moments you cannot get from generic travel packages.",
    icon: BadgeCheck,
  },
  {
    title: "Fast Planning, Clear Details",
    text: "From price to schedule, everything is presented in a simple way so you can decide quickly and travel confidently.",
    icon: Clock3,
  },
  {
    title: "Community You Can Trust",
    text: "Join a growing community of travelers who share reviews, tips, and support before, during, and after each trip.",
    icon: Users,
  },
];

export function WhyChooseUs() {
  return (
    <section className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-14">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-[#e5f6fa] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#0f596c]">
              <Sparkles className="h-4 w-4" />
              Why Choose Us
            </p>
            <h2 className="mt-4 max-w-xl text-3xl font-bold leading-tight text-[#082f3a] sm:text-5xl">
              More Than Booking, We Build Better Travel Memories
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#27414a] sm:text-lg">
              From finding hidden gems to joining trusted group trips, our platform helps you travel with confidence and
              real local insight.
            </p>

            <div className="mt-7 space-y-4">
              {reasons.map((reason) => {
                const Icon = reason.icon;

                return (
                  <article
                    key={reason.title}
                    className="rounded-2xl border border-[#d9dce0] bg-[#f8f8f5] p-5 shadow-[0_6px_18px_rgba(10,24,30,0.04)]"
                  >
                    <div className="flex items-start gap-4">
                      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#082f3a] text-white">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="text-xl font-semibold text-[#07151b]">{reason.title}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#27414a] sm:text-base">{reason.text}</p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            <Link
              href="/trips"
              className="mt-8 inline-flex rounded-full bg-[#082f3a] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0e4354]"
            >
              Start Planning Your Trip
            </Link>
          </div>

          <div className="relative">
            <div className="absolute -inset-2 -z-10 rounded-4xl bg-linear-to-br from-[#0f596c]/15 to-[#fdcb28]/20 blur-xl" />
            <div className="overflow-hidden rounded-4xl border border-[#d9dce0] bg-[#f8f8f5] shadow-[0_14px_35px_rgba(8,47,58,0.16)]">
              <div className="relative aspect-4/5 w-full">
                <Image
                  src="/whyChoseUs.png"
                  alt="Travelers enjoying a curated experience"
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 42vw, 100vw"
                />
              </div>
              <div className="border-t border-[#d9dce0] bg-white px-5 py-4">
                <p className="text-sm font-semibold text-[#082f3a]">Trusted by a growing travel community</p>
                <p className="mt-1 text-sm text-[#27414a]">Small groups, verified plans, and support from booking to return.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
