import { Compass, MapPinned, ShieldCheck } from "lucide-react";

const services = [
  {
    title: "Curated Trip Packages",
    description:
      "Handpicked local and regional trips with clear itineraries, trusted hosts, and flexible dates for solo travelers and groups.",
    icon: Compass,
  },
  {
    title: "Smart Spot Discovery",
    description:
      "Explore verified travel spots with photos, practical details, map links, and community reviews before you go.",
    icon: MapPinned,
  },
  {
    title: "Safe Booking Support",
    description:
      "Get booking guidance, transparent pricing, and responsive assistance from first click to trip confirmation.",
    icon: ShieldCheck,
  },
];

export function OurServices() {
  return (
    <section className=" py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#0f596c]">
          Our Services
        </p>
        <h2 className="mt-3 max-w-3xl text-3xl font-bold leading-tight text-[#082f3a] sm:text-4xl">
          Travel Tools Designed For Real Adventures
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article
                key={service.title}
                className="rounded-3xl border border-[#d9dce0] bg-white p-6 shadow-[0_8px_30px_rgba(10,24,30,0.05)]"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#fcb24a] ">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-2xl font-semibold text-[#07151b]">
                  {service.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[#27414a]">
                  {service.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
