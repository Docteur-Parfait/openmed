"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { specialties } from "@/lib/mockData";

export function SearchBar({ className = "" }: { className?: string }) {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim().toLowerCase();
    const match = specialties.find(
      (s) => s.slug.includes(trimmed) || s.label.toLowerCase().includes(trimmed)
    );
    if (match) {
      router.push(`/doctors?specialty=${match.slug}`);
    } else {
      router.push("/doctors");
    }
  };

  return (
    <form onSubmit={handleSubmit} className={`flex flex-col gap-3 sm:flex-row sm:items-center ${className}`}>
      <div className="relative flex-1">
        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
          <svg className="h-5 w-5 text-openmed-text-muted" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
          </svg>
        </div>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by specialty (e.g. ophthalmologist, dentist...)"
          className="min-w-0 w-full rounded-xl border border-openmed-muted-border bg-white pl-12 pr-4 py-4 text-base text-openmed-secondary placeholder:text-openmed-text-muted focus:border-openmed-primary focus:outline-none focus:ring-2 focus:ring-openmed-primary/20 shadow-sm"
        />
      </div>
      <button
        type="submit"
        className="rounded-xl bg-openmed-primary px-8 py-4 text-base font-semibold text-white hover:bg-openmed-primary-hover transition-colors whitespace-nowrap shadow-sm hover:shadow-md"
      >
        Search
      </button>
    </form>
  );
}
