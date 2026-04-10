"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { searchUserByEmail } from "@/lib/api";
import { setStoredUser } from "@/lib/auth";
import { mockPlaces } from "@/lib/mockData";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const user = await searchUserByEmail(email);
      if (!password.trim()) {
        throw new Error("Password is required");
      }
      setStoredUser(user);
      router.push("/dashboard");
    } catch {
      setError("Login failed. Please check your email and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-[#f8f8f5] px-4 py-10">
      <div className="w-full max-w-md overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
        <div className="relative h-32 w-full">
          <Image src={mockPlaces[0].image} alt="Rihla" fill className="object-cover" sizes="448px" />
          <div className="absolute inset-0 bg-black/25" />
        </div>
        <div className="p-6">
          <h1 className="text-3xl font-bold text-[#1A3A2A]">Login</h1>
          <p className="mt-2 text-sm text-neutral-600">Sign in to manage your trips and spots.</p>

          <form onSubmit={onSubmit} className="mt-5 space-y-4">
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Email"
              required
              className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none ring-[#AAFF00] focus:ring-2"
            />
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Password"
              required
              className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none ring-[#AAFF00] focus:ring-2"
            />
            {error ? <p className="text-sm text-red-600">{error}</p> : null}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-xl bg-[#AAFF00] px-4 py-3 text-sm font-semibold text-[#1A3A2A] transition hover:bg-[#97e600] disabled:opacity-70"
            >
              {isSubmitting ? "Logging in..." : "Login"}
            </button>
          </form>

          <p className="mt-4 text-sm text-neutral-600">
            No account yet?{" "}
            <Link href="/register" className="font-semibold text-[#1A3A2A] hover:text-[#5f8a00]">
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
