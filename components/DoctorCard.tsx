import Link from "next/link";
import type { Doctor } from "@/lib/mockData";
import { getClinicById, getSpecialtyById } from "@/lib/mockData";
import { DoctorAvatar } from "./DoctorAvatar";
import { RatingStars } from "./RatingStars";

export function DoctorCard({ doctor }: { doctor: Doctor }) {
  const clinic = getClinicById(doctor.clinicId);
  const specialty = getSpecialtyById(doctor.specialtyId);

  return (
    <article className="flex flex-col rounded-2xl border border-openmed-muted-border bg-white p-6 shadow-sm transition-all hover:border-openmed-primary/30 hover:shadow-lg">
      <div className="flex items-start gap-4">
        <DoctorAvatar
          name={doctor.name}
          avatarColor={doctor.avatarColor}
          image={doctor.image}
          size="lg"
        />
        <div className="min-w-0 flex-1">
          <h3 className="text-lg font-bold text-openmed-secondary">{doctor.name}</h3>
          <p className="text-sm font-medium text-openmed-primary">{specialty?.label}</p>
          <p className="mt-1 text-sm text-openmed-text-muted">{clinic?.name ?? doctor.location}</p>
          <div className="mt-2">
            <RatingStars
              rating={doctor.rating}
              size="sm"
              showValue
              reviewCount={doctor.reviewCount}
            />
          </div>
        </div>
      </div>

      {/* Experience + Languages */}
      <div className="mt-4 flex flex-wrap gap-2">
        <span className="inline-flex items-center rounded-full bg-openmed-primary/10 px-3 py-1 text-xs font-medium text-openmed-primary">
          {doctor.yearsExperience} yrs experience
        </span>
        {doctor.languages.slice(0, 2).map((lang) => (
          <span
            key={lang}
            className="inline-flex items-center rounded-full bg-openmed-muted px-3 py-1 text-xs font-medium text-openmed-text-muted"
          >
            {lang}
          </span>
        ))}
      </div>

      {/* Price + CTA */}
      <div className="mt-auto pt-4 flex items-center justify-between border-t border-openmed-muted-border mt-4">
        <div>
          <span className="text-xs text-openmed-text-muted">Consultation</span>
          <div className="text-lg font-bold text-openmed-secondary">
            GH&#8373;{doctor.priceMin} &ndash; GH&#8373;{doctor.priceMax}
          </div>
        </div>
        <Link
          href={`/doctors/${doctor.id}`}
          className="inline-flex rounded-xl bg-openmed-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-openmed-primary-hover transition-colors shadow-sm hover:shadow-md"
        >
          View Availability
        </Link>
      </div>
    </article>
  );
}
