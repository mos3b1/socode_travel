"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { clearStoredUser, getStoredUser } from "@/lib/auth";
import { Compass, Mountain, Sparkles } from "lucide-react";

function NavLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="rounded-full px-3 py-2 text-sm font-semibold tracking-wide text-[#274540] transition hover:bg-[#e9f2ef] hover:text-[#1f6d60]"
    >
      {label}
    </Link>
  );
}

export function Navbar() {
  const isClient = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const user = isClient ? getStoredUser() : null;
  const router = useRouter();

  const onLogout = () => {
    clearStoredUser();
    router.push("/");
    router.refresh();
  };

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-5">
      <div className="rihla-shell rihla-panel overflow-hidden border-[#d8cfbe]/90 bg-[#fff9efcc]">
        <div className="flex h-16 items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-[#1f6d60] to-[#154943] text-white shadow-[0_12px_22px_-14px_rgba(17,73,65,0.8)]">
            <Mountain className="h-5 w-5" />
          </span>
          <span className="text-xl font-bold tracking-tight text-[#1f3c38]">
            Rihla
          </span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          <NavLink href="/spots" label="Spots" />
          <NavLink href="/trips" label="Trips" />
          <NavLink href="/favorites" label="Favorites" />
          <Link
            href="/recommend"
            className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#d8a84c] to-[#c9963d] px-4 py-2 text-sm font-semibold text-white transition hover:from-[#c9963d] hover:to-[#b8862f]"
          >
            <Sparkles className="h-4 w-4" />
            Recommend
          </Link>
          {isClient && user ? <NavLink href="/spots/create" label="Add Spot" /> : null}
        </nav>

        <div className="flex items-center gap-3">
          {!isClient || !user ? (
            <>
              <Link
                href="/login"
                className="rihla-btn rihla-btn-secondary px-4 py-2 text-sm"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="rihla-btn rihla-btn-primary px-4 py-2 text-sm"
              >
                Register
              </Link>
            </>
          ) : (
            <>
              <span className="hidden rounded-full bg-[#e7f1ef] px-3 py-1 text-sm font-semibold text-[#1f5e54] sm:inline">
                {user.name}
              </span>
              <button
                type="button"
                onClick={onLogout}
                className="rihla-btn rihla-btn-secondary px-4 py-2 text-sm"
              >
                Logout
              </button>
            </>
          )}
        </div>
        </div>

        <nav className="flex gap-2 overflow-x-auto border-t border-[#dfd2bc] px-3 py-2 md:hidden">
          <Link href="/spots" className="rihla-soft-chip rounded-full px-3 py-1.5 text-xs font-semibold whitespace-nowrap">
            Spots
          </Link>
          <Link href="/trips" className="rihla-soft-chip rounded-full px-3 py-1.5 text-xs font-semibold whitespace-nowrap">
            Trips
          </Link>
          <Link href="/favorites" className="rihla-soft-chip rounded-full px-3 py-1.5 text-xs font-semibold whitespace-nowrap">
            Favorites
          </Link>
          <Link href="/recommend" className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#d8a84c] to-[#bc8930] px-3 py-1.5 text-xs font-semibold text-white whitespace-nowrap">
            <Sparkles className="h-3.5 w-3.5" />
            Recommend
          </Link>
          {isClient && user ? (
            <Link href="/dashboard" className="inline-flex items-center gap-1 rounded-full border border-[#c9b99a] bg-[#fffdf6] px-3 py-1.5 text-xs font-semibold text-[#27514b] whitespace-nowrap">
              <Compass className="h-3.5 w-3.5" />
              Dashboard
            </Link>
          ) : null}
        </nav>
      </div>
    </header>
  );
}
