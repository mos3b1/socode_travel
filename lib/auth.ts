"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { ApiUser } from "@/lib/api";

const USER_KEY = "rihla_user";

export function getStoredUser(): ApiUser | null {
  if (typeof window === "undefined") return null;

  const raw = window.localStorage.getItem(USER_KEY);
  if (!raw) return null;

  try {
    return JSON.parse(raw) as ApiUser;
  } catch {
    return null;
  }
}

export function setStoredUser(user: ApiUser) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function clearStoredUser() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(USER_KEY);
}

export function useRequireAuth() {
  const router = useRouter();
  const [user] = useState<ApiUser | null>(() => getStoredUser());

  useEffect(() => {
    if (!user) {
      router.replace("/login");
    }
  }, [router, user]);

  return { user, isChecking: false };
}
