import React from "react";
import Link from "next/link";

function CtaSection() {
  return (
    <section className="bg-[#d4953d] mb-22 py-16">
      <div className="mx-auto max-w-4xl text-center px-4">
        <h2 className="text-3xl font-bold text-white">
          Ready to Explore Algeria?
        </h2>
        <p className="mt-3 text-sm text-white opacity-85">
          Join thousands of travelers discovering the beauty of Algeria with
          Rihla.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href="/trips"
            className="rounded bg-white px-6 py-3 text-sm font-semibold "
          >
            Book a Trip
          </Link>
          <Link
            href="/spots"
            className="rounded border border-white px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
          >
            Explore Spots
          </Link>
        </div>
      </div>
    </section>
  );
}

export default CtaSection;
