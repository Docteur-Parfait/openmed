"use client";

import Link from "next/link";
import { getFeaturedDoctors, getClinicById, getSpecialtyById } from "@/lib/mockData";
import { DoctorAvatar } from "./DoctorAvatar";
import { RatingStars } from "./RatingStars";

export function FeaturedDoctors({ className = "" }: { className?: string }) {
  const featured = getFeaturedDoctors();

  return (
    <section className={`py-16 sm:py-24 ${className}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-12">
          <div>
            <h2 className="text-3xl font-bold text-openmed-secondary sm:text-4xl">
              Top-Rated Doctors
            </h2>
            <p className="mt-3 text-lg text-openmed-text-muted">
              Highly recommended by patients across all specialties.
            </p>
          </div>
          <Link
            href="/doctors"
            className="hidden sm:inline-flex items-center gap-1 text-base font-semibold text-openmed-primary hover:text-openmed-primary-hover transition-colors"
          >
            View all doctors
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((doctor, i) => {
            const clinic = getClinicById(doctor.clinicId);
            const specialty = getSpecialtyById(doctor.specialtyId);

            return (
              <Link
                key={doctor.id}
                href={`/doctors/${doctor.id}`}
                className="group flex flex-col rounded-2xl border border-openmed-muted-border bg-white p-6 shadow-sm transition-all hover:border-openmed-primary/30 hover:shadow-lg animate-fade-in-up opacity-0"
                style={{ animationDelay: `${i * 0.1}s`, animationFillMode: "forwards" }}
              >
                <div className="flex items-center gap-4">
                  <DoctorAvatar
                    name={doctor.name}
                    avatarColor={doctor.avatarColor}
                    image={doctor.image}
                    size="lg"
                  />
                  <div className="min-w-0">
                    <h3 className="text-lg font-bold text-openmed-secondary truncate group-hover:text-openmed-primary transition-colors">
                      {doctor.name}
                    </h3>
                    <p className="text-sm font-medium text-openmed-primary">
                      {specialty?.label}
                    </p>
                    <p className="text-sm text-openmed-text-muted truncate">
                      {clinic?.name}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <RatingStars rating={doctor.rating} size="sm" showValue reviewCount={doctor.reviewCount} />
                </div>

                <div className="mt-4 flex items-center justify-between pt-4 border-t border-openmed-muted-border">
                  <div>
                    <span className="text-xs text-openmed-text-muted">From</span>
                    <span className="ml-1 text-lg font-bold text-openmed-secondary">GH&#8373;{doctor.priceMin}</span>
                  </div>
                  <span className="text-sm font-medium text-openmed-primary group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                    Book now
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                    </svg>
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="mt-8 text-center sm:hidden">
          <Link
            href="/doctors"
            className="inline-flex items-center gap-1 text-base font-semibold text-openmed-primary"
          >
            View all doctors
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
