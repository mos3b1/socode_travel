"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";

interface FilterBarProps {
  onSearch: (filters: {
    search: string;
    wilaya: string;
    city: string;
    category: string;
  }) => void;
  wilayas?: { id: string; name: string }[];
  cities?: { id: string; name: string }[];
  categories?: string[];
}

export function FilterBar({ 
  onSearch, 
  wilayas = [], 
  cities = [],
  categories = []
}: FilterBarProps) {
  const [search, setSearch] = useState("");
  const [wilaya, setWilaya] = useState("");
  const [city, setCity] = useState("");
  const [category, setCategory] = useState("");

  const handleSearch = () => {
    onSearch({ search, wilaya, city, category });
  };

  return (
    <div className="bg-white rounded-xl border border-[#e5e5e5] p-4 shadow-sm">
      <div className="flex flex-col md:flex-row gap-4">
        {/* Search Input */}
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 border border-[#e5e5e5] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#AAFF00] text-[#1A3A2A]"
          />
        </div>

        {/* Wilaya Dropdown */}
        {wilayas.length > 0 && (
          <select
            value={wilaya}
            onChange={(e) => setWilaya(e.target.value)}
            className="px-4 py-2.5 border border-[#e5e5e5] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#AAFF00] text-[#1A3A2A] bg-white"
          >
            <option value="">All Wilayas</option>
            {wilayas.map((w) => (
              <option key={w.id} value={w.id}>
                {w.name}
              </option>
            ))}
          </select>
        )}

        {/* City Dropdown */}
        {cities.length > 0 && (
          <select
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="px-4 py-2.5 border border-[#e5e5e5] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#AAFF00] text-[#1A3A2A] bg-white"
          >
            <option value="">All Cities</option>
            {cities.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        )}

        {/* Category Dropdown */}
        {categories.length > 0 && (
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="px-4 py-2.5 border border-[#e5e5e5] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#AAFF00] text-[#1A3A2A] bg-white"
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        )}

        <Button 
          onClick={handleSearch}
          className="bg-[#AAFF00] text-[#1A3A2A] hover:bg-[#9AEF00] font-semibold"
        >
          Search
        </Button>
      </div>
    </div>
  );
}
