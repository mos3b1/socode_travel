import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin, Users, Sparkles } from "lucide-react";

export function WhyChooseUs() {
  return (
    <section className="rihla-shell py-16 sm:py-20">
      <div className="overflow-hidden rounded-[2rem] border border-[#21554e]/40 bg-[#1c433d] shadow-[0_28px_50px_-34px_rgba(13,40,35,0.85)]">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* Left Content */}
          <div className="flex flex-col gap-6 p-8 sm:p-12 lg:p-14">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#fff]/20 bg-[#fff]/10 px-4 py-2 text-sm text-[#efbf66]">
                <Sparkles className="h-4 w-4" />
                <span>Why Travel With Us</span>
              </div>
              <h2 className="max-w-lg text-3xl font-bold leading-[1.1] text-[#fff] sm:text-4xl">
                Authentic Algeria, Crafted For You
              </h2>
              <p className="mt-4 max-w-md text-base leading-relaxed text-[#fff]/70">
                We don&apos;t just show you places - we connect you with local stories,
                hidden gems, and fellow travelers who become friends.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 border-y border-[#fff]/10 py-5">
              <div>
                <p className="text-2xl font-bold text-[#efbf66]">50+</p>
                <p className="text-sm text-[#fff]/60">Curated Spots</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[#efbf66]">200+</p>
                <p className="text-sm text-[#fff]/60">Happy Travelers</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[#efbf66]">12</p>
                <p className="text-sm text-[#fff]/60">Wilayas Covered</p>
              </div>
            </div>

            <Link
              href="/trips"
              className="group inline-flex w-fit items-center rounded-full bg-[#efbf66] px-6 py-3 text-[#1f3c38] transition hover:bg-[#ddb25f]"
            >
              <span className="text-lg font-bold">
                Explore Trips
              </span>
              <span className="ml-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#1f3c38] transition group-hover:scale-110">
                <ArrowUpRight className="h-5 w-5 text-[#efbf66]" />
              </span>
            </Link>
          </div>

          {/* Right Large Image */}
          <div className="relative min-h-[500px] lg:min-h-full">
            <Image
              src="https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=1200&q=80"
              alt="Beautiful Mediterranean coastal view in Algeria with turquoise waters"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
              priority
            />
            {/* Overlay gradient for smooth blend with left side */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#1f3c38] via-[#1f3c38]/50 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1f3c38]/60 via-transparent to-[#1f3c38]/20" />
            
            {/* Location Label */}
            <div className="absolute top-8 right-8 rounded-xl border border-[#fff]/20 bg-[#fff]/95 p-3 shadow-lg backdrop-blur-sm">
              <p className="flex items-center gap-2 text-sm font-bold text-[#1f3c38]">
                <MapPin className="h-4 w-4 text-[#d8a84c]" />
                Bejaia Coast
              </p>
            </div>
            
            {/* Floating Badge */}
            <div className="absolute bottom-8 right-8 rounded-xl border border-[#fff]/20 bg-[#fff]/95 p-4 shadow-xl backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1f6d60]">
                  <Users className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="text-sm font-bold text-[#1f3c38]">Join Community</p>
                  <p className="text-xs text-[#556765]">200+ travelers waiting</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
