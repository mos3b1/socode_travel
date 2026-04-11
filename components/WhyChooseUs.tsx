import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function WhyChooseUs() {
  return (
    <section className=" py-12 sm:py-16">
      <div className="mx-auto max-w-400 px-4 sm:px-6 ">
        <div className="grid grid-cols-1 overflow-hidden rounded-3xl lg:grid-cols-2">
          <div className="flex flex-col gap-8 p-6 sm:p-10 lg:p-14">
            <div>
              <h2 className="max-w-xl text-3xl font-bold leading-[1.05] text-[#042f3b] sm:text-3xl">
                Meaningful Travel Experiences, Thoughtfully Crafted
              </h2>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#47555b]">
                We plan memorable trips with comfort, discovery, and real local
                experiences.
              </p>
            </div>

            <Link
              href="/trips"
              className="group inline-flex w-fit items-center rounded-full bg-[#d4953d] p-1 text-white transition"
            >
              <span className="rounded-full px-5 py-2 text-xl font-semibold leading-none">
                Know More
              </span>
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#d4953d]">
                <ArrowUpRight className="h-6 w-6" />
              </span>
            </Link>

            <div className="mt-auto overflow-hidden rounded-4xl border border-white/70 bg-white shadow-[0_14px_35px_rgba(4,47,59,0.14)]">
              <div className="relative rounded-2xl aspect-video w-full">
                <Image
                  src="/home.png"
                  alt="Traveler exploring mountain landscape"
                  fill
                  className="object-cover rounded-2xl"
                  sizes="(min-width: 1024px) 42vw, 100vw"
                />
              </div>
            </div>
          </div>

          <div className="relative min-h-105 lg:min-h-full">
            <Image
              src="/whyChoseUs.png"
              alt="Scenic canal and bridge destination"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
