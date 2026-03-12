"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { getDoctorById, getClinicById, getSlotById, getSpecialtyById } from "@/lib/mockData";
import { StepIndicator } from "@/components/StepIndicator";
import { DoctorAvatar } from "@/components/DoctorAvatar";

function ConfirmationContent() {
  const searchParams = useSearchParams();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const doctorId = searchParams.get("doctorId");
  const slotId = searchParams.get("slotId");

  const doctor = mounted && doctorId ? getDoctorById(doctorId) : null;
  const slot = mounted && slotId ? getSlotById(slotId) : null;
  const clinic = doctor ? getClinicById(doctor.clinicId) : null;
  const specialty = doctor ? getSpecialtyById(doctor.specialtyId) : null;

  const doctorName = doctor?.name ?? "Dr. Kwame Boateng";
  const slotLabel = slot?.label ?? "Tuesday -- 14:00";
  const clinicAddress = clinic
    ? `${clinic.name}, ${clinic.address}, ${clinic.city}`
    : "Insight Eye Clinic, 42 Health Avenue, Accra";

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Step Indicator */}
      <StepIndicator
        steps={["Select Doctor", "Confirm & Pay", "Done"]}
        currentStep={3}
        className="mb-10"
      />

      <div className="rounded-2xl border border-openmed-muted-border bg-white p-8 sm:p-10 shadow-sm text-center animate-scale-in">
        {/* Animated Checkmark */}
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-openmed-primary/10">
          <svg className="h-10 w-10 text-openmed-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" className="animate-checkmark" />
          </svg>
        </div>

        <h1 className="mt-6 text-2xl font-bold text-openmed-secondary sm:text-3xl">
          Appointment Confirmed!
        </h1>
        <p className="mt-2 text-lg text-openmed-text-muted">
          You will receive a reminder before your visit.
        </p>

        {/* Booking Details Card */}
        <div className="mt-8 rounded-xl bg-openmed-muted/50 p-6 text-left">
          {/* Doctor mini card */}
          {doctor && (
            <div className="flex items-center gap-4 mb-6 pb-6 border-b border-openmed-muted-border">
              <DoctorAvatar
                name={doctor.name}
                avatarColor={doctor.avatarColor}
                image={doctor.image}
                size="md"
              />
              <div>
                <div className="font-bold text-openmed-secondary">{doctor.name}</div>
                <div className="text-sm text-openmed-primary">{specialty?.label}</div>
              </div>
            </div>
          )}

          <dl className="space-y-4">
            <div className="flex items-start gap-3">
              <svg className="h-5 w-5 text-openmed-primary mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
              </svg>
              <div>
                <dt className="text-xs text-openmed-text-muted">Doctor</dt>
                <dd className="font-semibold text-openmed-secondary">{doctorName}</dd>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <svg className="h-5 w-5 text-openmed-primary mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
              </svg>
              <div>
                <dt className="text-xs text-openmed-text-muted">Date & Time</dt>
                <dd className="font-semibold text-openmed-secondary">{slotLabel}</dd>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <svg className="h-5 w-5 text-openmed-primary mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
              </svg>
              <div>
                <dt className="text-xs text-openmed-text-muted">Clinic Location</dt>
                <dd className="font-semibold text-openmed-secondary">{clinicAddress}</dd>
              </div>
            </div>
          </dl>
        </div>

        {/* What's Next */}
        <div className="mt-8 text-left">
          <h3 className="text-lg font-bold text-openmed-secondary mb-3">What&apos;s next?</h3>
          <div className="space-y-3">
            {[
              { icon: "M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75", text: "Check your email for a confirmation receipt" },
              { icon: "M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0", text: "You'll receive a reminder 24 hours before" },
              { icon: "M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z", text: "Show up at the clinic and see your doctor" },
            ].map((item) => (
              <div key={item.text} className="flex items-center gap-3">
                <svg className="h-5 w-5 text-openmed-primary flex-shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d={item.icon} />
                </svg>
                <span className="text-sm text-openmed-text-muted">{item.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <button
            type="button"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-openmed-muted-border bg-white px-5 py-3 text-sm font-semibold text-openmed-secondary hover:bg-openmed-muted transition-colors"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
            </svg>
            Download Receipt
          </button>
          <button
            type="button"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-openmed-muted-border bg-white px-5 py-3 text-sm font-semibold text-openmed-secondary hover:bg-openmed-muted transition-colors"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
            </svg>
            Add to Calendar
          </button>
          <Link
            href="/"
            className="inline-flex justify-center rounded-xl bg-openmed-primary px-6 py-3 text-sm font-semibold text-white hover:bg-openmed-primary-hover transition-colors shadow-sm"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function ConfirmationPage() {
  return (
    <Suspense fallback={<div className="min-h-[400px]" />}>
      <ConfirmationContent />
    </Suspense>
  );
}
