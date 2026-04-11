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
      router.push("/trips");
    } catch {
      setError("Login failed. Please check your email and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-10">
      <div className="w-full max-w-md overflow-hidden rounded-2xl border border-[#d8d0bf] bg-[#fffef8] shadow-[0_20px_32px_-24px_rgba(18,44,39,0.6)]">
        <div className="relative h-32 w-full">
          <Image src={mockPlaces[0].image} alt="Rihla" fill className="object-cover" sizes="448px" />
          <div className="absolute inset-0 bg-[#11322d]/35" />
        </div>
        <div className="p-6">
          <h1 className="text-3xl font-bold text-[#1f3c38]">Login</h1>
          <p className="mt-2 text-sm text-[#5a6664]">Sign in to manage your trips and spots.</p>

          <form onSubmit={onSubmit} className="mt-5 space-y-4">
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Email"
              required
              className="w-full rounded-xl border border-[#d7cebd] bg-[#fffef8] px-4 py-3 text-sm outline-none ring-[#1f6d60] focus:ring-2"
            />
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Password"
              required
              className="w-full rounded-xl border border-[#d7cebd] bg-[#fffef8] px-4 py-3 text-sm outline-none ring-[#1f6d60] focus:ring-2"
            />
            {error ? <p className="text-sm text-red-600">{error}</p> : null}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-xl bg-[#1f6d60] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#19594f] disabled:opacity-70"
            >
              {isSubmitting ? "Logging in..." : "Login"}
            </button>
          </form>

          <p className="mt-4 text-sm text-[#5a6664]">
            No account yet?{" "}
            <Link href="/register" className="font-semibold text-[#1f5e54] hover:text-[#184942]">
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
