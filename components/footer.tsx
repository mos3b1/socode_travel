"use client";

import Link from "next/link";
import { Mountain } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-[#e5e5e5] bg-white">
      <div className="container px-4 py-8 md:px-6 md:py-12">
        <div className="grid gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2">
              <Mountain className="h-6 w-6 text-[#1A3A2A]" />
              <span className="text-xl font-bold text-[#1A3A2A]" style={{ fontFamily: 'Syne, sans-serif' }}>
                Rihla
              </span>
            </Link>
            <p className="text-sm text-gray-600">
              Discover Algeria&apos;s hidden gems with our community travel platform.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold text-[#1A3A2A] mb-3" style={{ fontFamily: 'Syne, sans-serif' }}>
              Explore
            </h4>
            <ul className="space-y-2">
              <li>
                <Link href="/spots" className="text-sm text-gray-600 hover:text-[#1A3A2A]">
                  All Spots
                </Link>
              </li>
              <li>
                <Link href="/trips" className="text-sm text-gray-600 hover:text-[#1A3A2A]">
                  Trips
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-[#1A3A2A] mb-3" style={{ fontFamily: 'Syne, sans-serif' }}>
              Community
            </h4>
            <ul className="space-y-2">
              <li>
                <Link href="/spots/create" className="text-sm text-gray-600 hover:text-[#1A3A2A]">
                  Add a Spot
                </Link>
              </li>
              <li>
                <Link href="/trips/create" className="text-sm text-gray-600 hover:text-[#1A3A2A]">
                  Create a Trip
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-[#1A3A2A] mb-3" style={{ fontFamily: 'Syne, sans-serif' }}>
              Account
            </h4>
            <ul className="space-y-2">
              <li>
                <Link href="/dashboard" className="text-sm text-gray-600 hover:text-[#1A3A2A]">
                  My Dashboard
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-[#e5e5e5] pt-8 text-center text-sm text-gray-600">
          &copy; {new Date().getFullYear()} Rihla. All rights reserved. Made with love for Algeria.
        </div>
      </div>
    </footer>
  );
}
