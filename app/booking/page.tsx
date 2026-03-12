"use client";

import { useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import {
  getDoctorById,
  getClinicById,
  getSlotById,
  getSpecialtyById,
} from "@/lib/mockData";
import { StepIndicator } from "@/components/StepIndicator";
import { DoctorAvatar } from "@/components/DoctorAvatar";

function BookingContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const doctorId = searchParams.get("doctorId");
  const slotId = searchParams.get("slotId");

  const [mounted, setMounted] = useState(false);
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvc, setCardCvc] = useState("");
  const [cardName, setCardName] = useState("");

  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  const doctor = doctorId ? getDoctorById(doctorId) : null;
  const slot = slotId ? getSlotById(slotId) : null;
  const clinic = doctor ? getClinicById(doctor.clinicId) : null;
  const specialty = doctor ? getSpecialtyById(doctor.specialtyId) : null;

  const consultationPrice = doctor ? Math.round((doctor.priceMin + doctor.priceMax) / 2) : 0;
  const platformFee = 25;
  const totalPrice = consultationPrice + platformFee;

  const handleConfirm = () => {
    router.push(`/confirmation?doctorId=${doctorId}&slotId=${slotId}`);
  };

  if (!doctor || !slot) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-openmed-muted">
          <svg className="h-10 w-10 text-openmed-text-muted" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
          </svg>
        </div>
        <h2 className="mt-4 text-2xl font-bold text-openmed-secondary">Missing booking details</h2>
        <p className="mt-2 text-openmed-text-muted">Please select a doctor and a time slot first.</p>
        <Link href="/doctors" className="mt-6 inline-flex rounded-xl bg-openmed-primary px-6 py-3 text-base font-semibold text-white hover:bg-openmed-primary-hover transition-colors">
          Find a Doctor
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Step Indicator */}
      <StepIndicator
        steps={["Select Doctor", "Confirm & Pay", "Done"]}
        currentStep={2}
        className="mb-10"
      />

      <h1 className="text-2xl font-bold text-openmed-secondary sm:text-3xl text-center mb-8">
        Confirm Your Booking
      </h1>

      <div className="grid gap-6 lg:grid-cols-5">
        {/* Left: Payment Form */}
        <div className="lg:col-span-3 space-y-6">
          {/* Doctor Mini Card */}
          <div className="rounded-2xl border border-openmed-muted-border bg-white p-5 shadow-sm">
            <div className="flex items-center gap-4">
              <DoctorAvatar
                name={doctor.name}
                avatarColor={doctor.avatarColor}
                image={doctor.image}
                size="md"
              />
              <div>
                <h3 className="font-bold text-openmed-secondary">{doctor.name}</h3>
                <p className="text-sm text-openmed-primary">{specialty?.label}</p>
                <p className="text-sm text-openmed-text-muted">{clinic?.name}</p>
              </div>
            </div>
            <div className="mt-4 flex items-center gap-2 rounded-lg bg-openmed-muted/50 px-4 py-3">
              <svg className="h-5 w-5 text-openmed-primary flex-shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
              </svg>
              <span className="text-sm font-medium text-openmed-secondary">{slot.label}</span>
            </div>
          </div>

          {/* Payment Form (visual only) */}
          <div className="rounded-2xl border border-openmed-muted-border bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-openmed-secondary mb-5">Payment Details</h2>
            <p className="text-xs text-openmed-text-muted mb-4 bg-openmed-muted/50 rounded-lg px-3 py-2">
              This is a prototype. No real payment will be processed.
            </p>

            <div className="space-y-4">
              <div>
                <label htmlFor="cardName" className="block text-sm font-medium text-openmed-secondary mb-1">
                  Cardholder Name
                </label>
                <input
                  id="cardName"
                  type="text"
                  value={cardName}
                  onChange={(e) => setCardName(e.target.value)}
                  placeholder="John Doe"
                  className="w-full rounded-xl border border-openmed-muted-border px-4 py-3 text-sm text-openmed-secondary focus:border-openmed-primary focus:outline-none focus:ring-2 focus:ring-openmed-primary/20"
                />
              </div>
              <div>
                <label htmlFor="cardNumber" className="block text-sm font-medium text-openmed-secondary mb-1">
                  Card Number
                </label>
                <input
                  id="cardNumber"
                  type="text"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  placeholder="4242 4242 4242 4242"
                  maxLength={19}
                  className="w-full rounded-xl border border-openmed-muted-border px-4 py-3 text-sm text-openmed-secondary focus:border-openmed-primary focus:outline-none focus:ring-2 focus:ring-openmed-primary/20"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="cardExpiry" className="block text-sm font-medium text-openmed-secondary mb-1">
                    Expiry Date
                  </label>
                  <input
                    id="cardExpiry"
                    type="text"
                    value={cardExpiry}
                    onChange={(e) => setCardExpiry(e.target.value)}
                    placeholder="MM/YY"
                    maxLength={5}
                    className="w-full rounded-xl border border-openmed-muted-border px-4 py-3 text-sm text-openmed-secondary focus:border-openmed-primary focus:outline-none focus:ring-2 focus:ring-openmed-primary/20"
                  />
                </div>
                <div>
                  <label htmlFor="cardCvc" className="block text-sm font-medium text-openmed-secondary mb-1">
                    CVC
                  </label>
                  <input
                    id="cardCvc"
                    type="text"
                    value={cardCvc}
                    onChange={(e) => setCardCvc(e.target.value)}
                    placeholder="123"
                    maxLength={4}
                    className="w-full rounded-xl border border-openmed-muted-border px-4 py-3 text-sm text-openmed-secondary focus:border-openmed-primary focus:outline-none focus:ring-2 focus:ring-openmed-primary/20"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Price Breakdown */}
        <div className="lg:col-span-2">
          <div className="sticky top-24 rounded-2xl border border-openmed-muted-border bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-openmed-secondary mb-4">Price Summary</h2>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-openmed-text-muted">Consultation fee</span>
                <span className="font-medium text-openmed-secondary">GH&#8373;{consultationPrice}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-openmed-text-muted">Platform fee</span>
                <span className="font-medium text-openmed-secondary">GH&#8373;{platformFee}</span>
              </div>
              <div className="border-t border-openmed-muted-border pt-3 flex justify-between">
                <span className="text-base font-bold text-openmed-secondary">Total</span>
                <span className="text-base font-bold text-openmed-primary">GH&#8373;{totalPrice}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleConfirm}
              className="mt-6 w-full rounded-xl bg-openmed-primary py-4 text-base font-semibold text-white hover:bg-openmed-primary-hover transition-colors shadow-lg shadow-openmed-primary/25 hover:shadow-xl"
            >
              Confirm & Pay GH&#8373;{totalPrice}
            </button>

            <p className="mt-3 text-center text-xs text-openmed-text-muted">
              Secure payment. Cancel anytime before the appointment.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function BookingPage() {
  return (
    <Suspense fallback={<div className="min-h-[400px]" />}>
      <BookingContent />
    </Suspense>
  );
}
