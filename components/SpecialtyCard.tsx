import Link from "next/link";
import Image from "next/image";
import type { Specialty } from "@/lib/mockData";

export function SpecialtyCard({ specialty }: { specialty: Specialty }) {
  return (
    <Link
      href={`/doctors?specialty=${specialty.slug}`}
      className="group relative flex flex-col rounded-2xl border border-openmed-muted-border bg-white overflow-hidden shadow-sm transition-all hover:border-openmed-primary/30 hover:shadow-lg"
    >
      {/* Image */}
      <div className="relative h-48 w-full overflow-hidden">
        <Image
          src={specialty.image}
          alt={specialty.label}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
        <div className="absolute bottom-3 left-4">
          <span className="inline-flex items-center rounded-full bg-white/90 backdrop-blur-sm px-3 py-1 text-xs font-semibold text-openmed-secondary">
            {specialty.doctorCount} doctors available
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-lg font-bold text-openmed-secondary group-hover:text-openmed-primary transition-colors">
          {specialty.label}
        </h3>
        <p className="mt-2 text-sm text-openmed-text-muted leading-relaxed line-clamp-2">
          {specialty.description}
        </p>
        <div className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-openmed-primary group-hover:gap-2 transition-all">
          View doctors
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
          </svg>
        </div>
      </div>
    </Link>
  );
}
