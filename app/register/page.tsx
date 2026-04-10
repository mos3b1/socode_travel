"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { createUser, getMockStates } from "@/lib/api";
import { setStoredUser } from "@/lib/auth";
import { mockTrips, type MockState } from "@/lib/mockData";

export default function RegisterPage() {
  const router = useRouter();
  const [states, setStates] = useState<MockState[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    stateId: "",
  });

  useEffect(() => {
    getMockStates().then((data) => setStates(data));
  }, []);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const user = await createUser({
        name: form.name,
        email: form.email,
        password: form.password,
        stateId: Number(form.stateId),
      });
      setStoredUser(user);
      router.push("/dashboard");
    } catch {
      setError("Registration failed. Please verify your data.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-[#f8f8f5] px-4 py-10">
      <div className="w-full max-w-md overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
        <div className="relative h-32 w-full">
          <Image src={mockTrips[0].placeImage} alt="Rihla" fill className="object-cover" sizes="448px" />
          <div className="absolute inset-0 bg-black/25" />
        </div>
        <div className="p-6">
          <h1 className="text-3xl font-bold text-[#1A3A2A]">Register</h1>
          <p className="mt-2 text-sm text-neutral-600">Create your account and join Rihla.</p>

          <form onSubmit={onSubmit} className="mt-5 space-y-4">
            <input
              value={form.name}
              onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
              placeholder="Full name"
              required
              className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none ring-[#AAFF00] focus:ring-2"
            />
            <input
              type="email"
              value={form.email}
              onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
              placeholder="Email"
              required
              className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none ring-[#AAFF00] focus:ring-2"
            />
            <input
              type="password"
              value={form.password}
              onChange={(event) => setForm((prev) => ({ ...prev, password: event.target.value }))}
              placeholder="Password"
              required
              className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none ring-[#AAFF00] focus:ring-2"
            />
            <select
              value={form.stateId}
              onChange={(event) => setForm((prev) => ({ ...prev, stateId: event.target.value }))}
              required
              className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none ring-[#AAFF00] focus:ring-2"
            >
              <option value="">Select wilaya</option>
              {states.map((state) => (
                <option key={state.id} value={state.id}>
                  {state.name}
                </option>
              ))}
            </select>
            {error ? <p className="text-sm text-red-600">{error}</p> : null}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-xl bg-[#AAFF00] px-4 py-3 text-sm font-semibold text-[#1A3A2A] transition hover:bg-[#97e600] disabled:opacity-70"
            >
              {isSubmitting ? "Creating account..." : "Register"}
            </button>
          </form>

          <p className="mt-4 text-sm text-neutral-600">
            Already have an account?{" "}
            <Link href="/login" className="font-semibold text-[#1A3A2A] hover:text-[#5f8a00]">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
