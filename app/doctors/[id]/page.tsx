import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  getDoctorById,
  getClinicById,
  getSlotsByDoctorId,
  getSpecialtyById,
  getReviewsByDoctorId,
} from "@/lib/mockData";
import { SlotPicker } from "@/components/SlotPicker";
import { DoctorAvatar } from "@/components/DoctorAvatar";
import { RatingStars } from "@/components/RatingStars";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function DoctorDetailPage({ params }: Props) {
  const { id } = await params;
  const doctor = getDoctorById(id);
  if (!doctor) notFound();

  const clinic = getClinicById(doctor.clinicId);
  const specialty = getSpecialtyById(doctor.specialtyId);
  const slots = getSlotsByDoctorId(doctor.id);
  const doctorReviews = getReviewsByDoctorId(doctor.id);

  return (
    <div className="bg-openmed-muted/30 min-h-screen">
      {/* Header Banner */}
      <div className="relative h-48 sm:h-56 bg-gradient-to-r from-openmed-primary to-emerald-600 overflow-hidden">
        {specialty && (
          <Image
            src={specialty.image}
            alt=""
            fill
            className="object-cover opacity-20"
          />
        )}
        <div className="relative mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <nav className="text-sm text-white/70">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/doctors" className="hover:text-white transition-colors">Doctors</Link>
            <span className="mx-2">/</span>
            <span className="text-white">{doctor.name}</span>
          </nav>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 -mt-20 relative z-10 pb-16">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* ── Left Column: Doctor Info ───────────── */}
          <div className="lg:col-span-2 space-y-6">
            {/* Doctor Profile Card */}
            <div className="rounded-2xl border border-openmed-muted-border bg-white p-6 sm:p-8 shadow-sm">
              <div className="flex flex-col sm:flex-row items-start gap-6">
                <DoctorAvatar
                  name={doctor.name}
                  avatarColor={doctor.avatarColor}
                  image={doctor.image}
                  size="xl"
                />
                <div className="flex-1">
                  <h1 className="text-2xl font-bold text-openmed-secondary sm:text-3xl">
                    {doctor.name}
                  </h1>
                  <p className="mt-1 text-lg font-medium text-openmed-primary">
                    {specialty?.label}
                  </p>
                  <div className="mt-3">
                    <RatingStars
                      rating={doctor.rating}
                      size="md"
                      showValue
                      reviewCount={doctor.reviewCount}
                    />
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-openmed-primary/10 px-3 py-1.5 text-sm font-medium text-openmed-primary">
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 00.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 00-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0112 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 01-.673-.38m0 0A2.18 2.18 0 013 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 013.413-.387m7.5 0V5.25A2.25 2.25 0 0013.5 3h-3a2.25 2.25 0 00-2.25 2.25v.894m7.5 0a48.667 48.667 0 00-7.5 0" />
                      </svg>
                      {doctor.yearsExperience} years experience
                    </span>
                    {doctor.languages.map((lang) => (
                      <span
                        key={lang}
                        className="inline-flex items-center rounded-full bg-openmed-muted px-3 py-1.5 text-sm font-medium text-openmed-text-muted"
                      >
                        {lang}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* About */}
              <div className="mt-8 pt-6 border-t border-openmed-muted-border">
                <h2 className="text-xl font-bold text-openmed-secondary">About</h2>
                <p className="mt-3 text-base text-openmed-text-muted leading-relaxed">
                  {doctor.description}
                </p>
              </div>
            </div>

            {/* Clinic Info Card */}
            {clinic && (
              <div className="rounded-2xl border border-openmed-muted-border bg-white p-6 shadow-sm">
                <h2 className="text-xl font-bold text-openmed-secondary">Clinic Information</h2>
                <div className="mt-4 space-y-3">
                  <div className="flex items-start gap-3">
                    <svg className="h-5 w-5 text-openmed-primary mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                    </svg>
                    <div>
                      <div className="font-semibold text-openmed-secondary">{clinic.name}</div>
                      <div className="text-sm text-openmed-text-muted">{clinic.address}, {clinic.city}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <svg className="h-5 w-5 text-openmed-primary flex-shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                    </svg>
                    <span className="text-sm text-openmed-text-muted">{clinic.phone}</span>
                  </div>
                </div>
              </div>
            )}

            {/* Patient Reviews */}
            {doctorReviews.length > 0 && (
              <div className="rounded-2xl border border-openmed-muted-border bg-white p-6 shadow-sm">
                <h2 className="text-xl font-bold text-openmed-secondary">
                  Patient Reviews ({doctorReviews.length})
                </h2>
                <div className="mt-6 space-y-6">
                  {doctorReviews.map((review) => (
                    <div key={review.id} className="flex gap-4">
                      <div
                        className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full text-sm font-bold text-white"
                        style={{ backgroundColor: review.avatarColor }}
                      >
                        {review.patientInitials}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3">
                          <span className="font-semibold text-openmed-secondary">{review.patientName}</span>
                          <span className="text-xs text-openmed-text-muted">{review.date}</span>
                        </div>
                        <div className="mt-1">
                          <RatingStars rating={review.rating} size="sm" />
                        </div>
                        <p className="mt-2 text-sm text-openmed-text-muted leading-relaxed">
                          {review.text}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* ── Right Column: Booking Card ─────────── */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 rounded-2xl border border-openmed-muted-border bg-white p-6 shadow-sm">
              <div className="text-center mb-6">
                <div className="text-sm text-openmed-text-muted">Consultation Fee</div>
                <div className="text-3xl font-bold text-openmed-secondary mt-1">
                  GH&#8373;{doctor.priceMin} &ndash; GH&#8373;{doctor.priceMax}
                </div>
              </div>

              <div className="border-t border-openmed-muted-border pt-6">
                <SlotPicker slots={slots} doctorId={doctor.id} />
              </div>

              {slots.length === 0 && (
                <div className="text-center py-8">
                  <p className="text-openmed-text-muted">No available slots at the moment.</p>
                  <p className="text-sm text-openmed-text-muted mt-1">Please check back later.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
