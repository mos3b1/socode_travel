"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  MapPin,
  CheckCircle2,
  Briefcase,
  Users,
  Award,
  Star,
} from "lucide-react";

const tabContent = {
  mission: {
    title: "Our Company Mission",
    desc1:
      "We are dedicated to showcasing the beauty and richness of Algeria to the world. Our platform connects travelers with authentic experiences, local guides, and unforgettable journeys across the country's diverse landscapes.",
    desc2:
      "From the Mediterranean coast to the Sahara Desert, we help you discover hidden gems, historical sites, and cultural treasures that make Algeria a unique destination.",
  },
  vision: {
    title: "Our Company Vision",
    desc1:
      "We envision becoming the definitive platform for exploring Algeria — and eventually beyond. Our goal is to connect every traveler with authentic experiences that create lasting memories.",
    desc2:
      "By leveraging technology and local expertise, we aim to make smart travel accessible to everyone who wants to discover the world.",
  },
  goal: {
    title: "Our Company Goal",
    desc1:
      "Our primary goal is customer satisfaction. We strive to provide exceptional service that exceeds expectations and creates unforgettable travel experiences.",
    desc2:
      "We are committed to continuous improvement, listening to our community, and evolving to meet the needs of modern travelers.",
  },
};

export default function AboutPage() {
  const [activeTab, setActiveTab] = useState<"mission" | "vision" | "goal">(
    "mission",
  );
  return (
    <div className="min-h-screen bg-[#F5F5F5]">
      {/* Full-width Hero Banner */}
      <section className="relative h-[280px] w-full overflow-hidden">
        <Image
          src="/home.png"
          alt="Team photo"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[rgba(15,65,55,0.75)]" />
        <div className="relative flex h-full flex-col items-center justify-center text-center">
          <h1
            className="text-5xl font-bold text-white"
            style={{ fontFamily: "var(--font-lexend-deca)" }}
          >
            About Us
          </h1>
          <p className="mt-3 text-sm text-white opacity-80">
            Rihla &gt; About Us
          </p>
        </div>
      </section>

      {/* Two-column layout */}
      <section className="bg-white py-20">
        <div className="mx-auto flex max-w-6xl flex-col gap-12 px-4 lg:flex-row lg:items-center">
          {/* Left column - Image collage */}
          <div className="relative w-full lg:w-[45%]">
            <div className="relative h-[420px] w-full">
              <div className="absolute left-0 top-0 h-[200px] w-[220px] overflow-hidden rounded-lg shadow-lg">
                <Image
                  src="/home.png"
                  alt="Collage top"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute bottom-0 right-0 h-[160px] w-[180px] overflow-hidden rounded-lg shadow-lg">
                <Image
                  src="/home.png"
                  alt="Collage bottom"
                  fill
                  className="object-cover"
                />
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-4 -left-4 flex h-[100px] w-[130px] flex-col items-center justify-center rounded-lg bg-[#1A6B5A] shadow-lg">
                <span className="text-4xl font-bold text-white">25+</span>
                <span className="text-xs uppercase text-white">Years</span>
                <span className="text-xs uppercase text-white">
                  of Experience
                </span>
              </div>
            </div>
          </div>

          {/* Right column - Content */}
          <div className="w-full lg:w-[55%]">
            <p
              className="text-xs uppercase tracking-widest text-[#1A6B5A]"
              style={{ letterSpacing: "2px" }}
            >
              Company About
            </p>
            <h2 className="mt-3 text-4xl font-bold text-[#1a1a1a]">
              One of the fastest way to gain
            </h2>
            <h2
              className="text-4xl italic text-[#1A6B5A]"
              style={{ fontFamily: "var(--font-lexend-deca)" }}
            >
              travel success
            </h2>
            <p className="mt-4 text-sm text-gray-500">
              Discover the beauty of Algeria with our curated travel
              experiences. We connect travelers with unique destinations, local
              insights, and unforgettable adventures across the country.
            </p>

            <p className="mt-4 text-sm font-semibold text-[#1a1a1a]">
              Our Special Services:
            </p>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#1A6B5A]" />
                <span className="text-xs text-gray-600">Emergency Support</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#1A6B5A]" />
                <span className="text-xs text-gray-600">
                  Best Price Guarantee
                </span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#1A6B5A]" />
                <span className="text-xs text-gray-600">
                  Local Expert Guides
                </span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#1A6B5A]" />
                <span className="text-xs text-gray-600">
                  Custom Itineraries
                </span>
              </div>
            </div>

            <button className="mt-6 rounded bg-[#1A6B5A] px-7 py-3 text-sm font-semibold text-white hover:bg-[#155a4a]">
              Get Started →
            </button>
          </div>
        </div>
      </section>

      {/* Full-width dark teal stats band */}
      <section className="bg-[#1A6B5A] py-12">
        <div className="mx-auto flex max-w-6xl items-center justify-center gap-8 px-4">
          <div className="flex flex-col items-center text-center">
            <Briefcase className="h-10 w-10 text-white" />
            <span className="mt-2 text-4xl font-bold text-white">40+</span>
            <span className="text-xs text-white opacity-85">
              Years Of Experience
            </span>
          </div>
          <div className="h-20 w-px bg-white opacity-20" />
          <div className="flex flex-col items-center text-center">
            <Users className="h-10 w-10 text-white" />
            <span className="mt-2 text-4xl font-bold text-white">200+</span>
            <span className="text-xs text-white opacity-85">
              Trips Completed
            </span>
          </div>
          <div className="h-20 w-px bg-white opacity-20" />
          <div className="flex flex-col items-center text-center">
            <Award className="h-10 w-10 text-white" />
            <span className="mt-2 text-4xl font-bold text-white">68+</span>
            <span className="text-xs text-white opacity-85">Team Members</span>
          </div>
          <div className="h-20 w-px bg-white opacity-20" />
          <div className="flex flex-col items-center text-center">
            <Star className="h-10 w-10 text-white" />
            <span className="mt-2 text-4xl font-bold text-white">99%</span>
            <span className="text-xs text-white opacity-85">
              Client Satisfaction
            </span>
          </div>
        </div>
      </section>

      {/* Mission/Vision section */}
      <section className="bg-white py-20">
        <div className="mx-auto flex max-w-6xl flex-col gap-12 px-4 lg:flex-row lg:items-center">
          <div className="w-full lg:w-[50%]">
            <p
              className="text-xs uppercase tracking-widest text-[#1A6B5A]"
              style={{ letterSpacing: "2px" }}
            >
              About Mission
            </p>
            <h2 className="mt-3 text-3xl font-bold text-[#1a1a1a]">
              Our Main Goal to Satisfied
            </h2>
            <h2
              className="text-3xl italic text-[#1A6B5A]"
              style={{ fontFamily: "var(--font-lexend-deca)" }}
            >
              local & Global Travelers
            </h2>

            {/* Tab switcher */}
            <div className="mt-6 flex gap-2 rounded-full border border-gray-300 p-1 w-fit">
              <button
                onClick={() => setActiveTab("mission")}
                className={`rounded-full px-4 py-2 text-xs font-medium transition ${activeTab === "mission" ? "bg-[#1A6B5A] text-white" : "border border-gray-300 text-gray-500 hover:bg-gray-50"}`}
              >
                Our Mission
              </button>
              <button
                onClick={() => setActiveTab("vision")}
                className={`rounded-full px-4 py-2 text-xs font-medium transition ${activeTab === "vision" ? "bg-[#1A6B5A] text-white" : "border border-gray-300 text-gray-500 hover:bg-gray-50"}`}
              >
                Our Vision
              </button>
              <button
                onClick={() => setActiveTab("goal")}
                className={`rounded-full px-4 py-2 text-xs font-medium transition ${activeTab === "goal" ? "bg-[#1A6B5A] text-white" : "border border-gray-300 text-gray-500 hover:bg-gray-50"}`}
              >
                Our Goal
              </button>
            </div>

            <div className="mt-6">
              <p className="text-sm font-semibold text-[#1a1a1a]">
                {tabContent[activeTab].title}
              </p>
              <p className="mt-3 text-sm text-gray-500 leading-relaxed">
                {tabContent[activeTab].desc1}
              </p>
              <p className="mt-3 text-sm text-gray-500 leading-relaxed">
                {tabContent[activeTab].desc2}
              </p>
            </div>
          </div>

          <div className="w-full lg:w-[50%]">
            <div className="relative h-[300px] w-full overflow-hidden rounded-xl shadow-xl">
              <Image
                src="/home.png"
                alt="Team collaboration"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials section */}
      <section className="bg-[#F5F5F5] py-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="text-center">
            <p
              className="text-xs uppercase tracking-widest text-[#1A6B5A]"
              style={{ letterSpacing: "2px" }}
            >
              Our Experiences
            </p>
            <h2 className="mt-2 text-3xl font-bold text-[#1a1a1a]">
              Trusted By Global Travelers
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="rounded-xl bg-white p-7 shadow-md">
              <p className="text-sm text-gray-500 leading-relaxed">
                &ldquo;Rihla transformed our trip to Algeria into an unforgettable
                adventure. The attention to detail, local guides, and curated
                experiences were exceptional. We discovered places we never
                would have found on our own.&rdquo;
              </p>
              <div className="mt-5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-[#1A6B5A]" />
                  <div>
                    <p className="text-sm font-semibold text-[#1a1a1a]">
                      Manaf Hasan
                    </p>
                    <p className="text-xs text-gray-500">Traveler</p>
                  </div>
                </div>
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-xl bg-white p-7 shadow-md">
              <p className="text-sm text-gray-500 leading-relaxed">
                &ldquo;Outstanding service from start to finish. The team&apos;s knowledge
                of Algeria is unmatched. They handled everything perfectly,
                making our family trip seamless and truly memorable.&rdquo;
              </p>
              <div className="mt-5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-[#2E8B72]" />
                  <div>
                    <p className="text-sm font-semibold text-[#1a1a1a]">
                      Sarah Amrani
                    </p>
                    <p className="text-xs text-gray-500">Tourist</p>
                  </div>
                </div>
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services section */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="text-center">
            <p
              className="text-xs uppercase tracking-widest text-[#1A6B5A]"
              style={{ letterSpacing: "2px" }}
            >
              What We Offer
            </p>
            <h2 className="mt-2 text-3xl font-bold text-[#1a1a1a]">
              Our Best Services
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <div className="rounded-xl border border-gray-200 p-6 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#1A6B5A]/10">
                <ArrowRight className="h-6 w-6 text-[#1A6B5A]" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-[#1a1a1a]">
                Smart Itineraries
              </h3>
              <p className="mt-2 text-sm text-gray-500">
                AI-powered travel plans tailored to your preferences, budget,
                and schedule.
              </p>
            </div>

            <div className="rounded-xl border border-gray-200 p-6 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#1A6B5A]/10">
                <MapPin className="h-6 w-6 text-[#1A6B5A]" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-[#1a1a1a]">
                Destination Discovery
              </h3>
              <p className="mt-2 text-sm text-gray-500">
                Explore cities, landscapes, and historical sites across Algeria.
              </p>
            </div>

            <div className="rounded-xl border border-gray-200 p-6 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#1A6B5A]/10">
                <Users className="h-6 w-6 text-[#1A6B5A]" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-[#1a1a1a]">
                Local Insights
              </h3>
              <p className="mt-2 text-sm text-gray-500">
                Get cultural tips, hidden gems, and authentic experiences.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#1A6B5A] py-16">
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
              className="rounded bg-white px-6 py-3 text-sm font-semibold text-[#1A6B5A] hover:bg-gray-100"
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

      {/* Footer */}
      <footer className="border-t border-[#eee] bg-white py-10">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <div className="flex items-center gap-2">
              <span className="text-xl font-bold text-black">
                Rihla<span className="text-[#1A6B5A]">.</span>
              </span>
            </div>
            <p className="text-xs text-gray-500">
              © {new Date().getFullYear()} Rihla. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
