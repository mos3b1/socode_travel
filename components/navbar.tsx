"use client";

import Link from "next/link";
import { Mountain } from "lucide-react";

function NavLink({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className="text-sm font-medium text-[#1A3A2A] transition hover:text-[#5f8a00]">
      {label}
    </Link>
  );
}

export function Navbar() {

  return (
    <header className="sticky container mx-auto top-0 z-50 border-b border-neutral-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2">
          <Mountain className="h-7 w-7 text-[#1A3A2A]" />
          <span className="text-xl font-bold text-[#1A3A2A]">
            Rihla
          </span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          <NavLink href="/spots" label="Spots" />
          <NavLink href="/trips" label="Trips" />
          <NavLink href="/about" label="About" />
        </nav>

   
      </div>
    </header>
  );
}
