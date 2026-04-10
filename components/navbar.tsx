"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { clearStoredUser, getStoredUser } from "@/lib/auth";
import type { ApiUser } from "@/lib/api";
import { Mountain } from "lucide-react";

function NavLink({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className="text-sm font-medium text-[#1A3A2A] transition hover:text-[#5f8a00]">
      {label}
    </Link>
  );
}

export function Navbar() {
  const [user, setUser] = useState<ApiUser | null>(() => getStoredUser());
  const router = useRouter();

  const onLogout = () => {
    clearStoredUser();
    setUser(null);
    router.push("/");
  };

  return (
    <header className="sticky top-0 z-50 border-b border-neutral-200 bg-white/90 backdrop-blur">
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
          {user ? <NavLink href="/spots/create" label="Add Spot" /> : null}
        </nav>

        <div className="flex items-center gap-3">
          {!user ? (
            <>
              <Link
                href="/login"
                className="rounded-full border border-neutral-300 px-4 py-2 text-sm font-medium text-[#1A3A2A] transition hover:border-[#AAFF00]"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="rounded-full bg-[#AAFF00] px-4 py-2 text-sm font-semibold text-[#1A3A2A] transition hover:bg-[#97e600]"
              >
                Register
              </Link>
            </>
          ) : (
            <>
              <span className="hidden text-sm font-medium text-[#1A3A2A] sm:inline">{user.name}</span>
              <button
                type="button"
                onClick={onLogout}
                className="rounded-full border border-neutral-300 px-4 py-2 text-sm font-medium text-[#1A3A2A] transition hover:border-[#AAFF00]"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
