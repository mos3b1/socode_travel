"use client";

import Link from "next/link";
import { Mountain } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-8 border-t border-[#d9d1c0] bg-gradient-to-b from-[#f3ecde] to-[#ece3d1]">
      <div className="rihla-shell px-4 py-10 md:px-6 md:py-12">
        <div className="mb-8 rounded-2xl border border-[#d5c8ad] bg-[#fff8e9] p-5 shadow-[0_18px_32px_-24px_rgba(32,60,54,0.45)] md:flex md:items-center md:justify-between md:p-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#87662f]">Travel Better</p>
            <h3 className="mt-1 text-2xl font-bold text-[#1f3b37]">Join Algeria&apos;s most curated travel community.</h3>
          </div>
          <Link href="/register" className="rihla-btn rihla-btn-primary mt-4 text-sm md:mt-0">
            Start Your Journey
          </Link>
        </div>

        <div className="grid gap-8 md:grid-cols-4">
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2">
              <Mountain className="h-6 w-6 text-[#1f6d60]" />
              <span className="text-xl font-bold text-[#1f3c38]">
                Rihla
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-[#51615f]">
              Crafted travel moments across Algeria. Discover places, join real groups, and save what inspires you.
            </p>
          </div>

          <div>
            <h4 className="mb-3 font-semibold text-[#1d3835]">
              Explore
            </h4>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-sm text-[#51615f] hover:text-[#1d5750]">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/spots" className="text-sm text-[#51615f] hover:text-[#1d5750]">
                  All Spots
                </Link>
              </li>
              <li>
                <Link href="/trips" className="text-sm text-[#51615f] hover:text-[#1d5750]">
                  Trips
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 font-semibold text-[#1d3835]">
              Community
            </h4>
            <ul className="space-y-2">
              <li>
                <Link href="/spots/create" className="text-sm text-[#51615f] hover:text-[#1d5750]">
                  Add a Spot
                </Link>
              </li>
              <li>
                <Link href="/trips/create" className="text-sm text-[#51615f] hover:text-[#1d5750]">
                  Create a Trip
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 font-semibold text-[#1d3835]">
              Account
            </h4>
            <ul className="space-y-2">
              <li>
                <Link href="/dashboard" className="text-sm text-[#51615f] hover:text-[#1d5750]">
                  My Dashboard
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-[#d9d1c0] pt-8 text-center text-sm text-[#5b6663]">
          &copy; {new Date().getFullYear()} Rihla. Crafted for curious travelers in Algeria.
        </div>
      </div>
    </footer>
  );
}
