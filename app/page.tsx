import { FeaturedDoctors } from "@/components/FeaturedDoctors";
import { HowItWorks } from "@/components/HowItWorks";
import { SearchBar } from "@/components/SearchBar";
import { SpecialtyCard } from "@/components/SpecialtyCard";
import { StatsBar } from "@/components/StatsBar";
import { TestimonialCard } from "@/components/TestimonialCard";
import { specialties, testimonials } from "@/lib/mockData";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div>
      {/* ── Hero ────────────────────────────────────────────── */}
      <section className="relative overflow-hidden gradient-hero">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-2 lg:gap-16 lg:py-32">
            {/* Left: Content */}
            <div className="max-w-2xl animate-fade-in-up">
              <div className="inline-flex items-center gap-2 rounded-full bg-openmed-primary/10 px-4 py-1.5 text-sm font-medium text-openmed-primary mb-6">
                <span className="flex h-2 w-2 rounded-full bg-openmed-primary animate-pulse-soft" />
                Trusted by 15,000+ patients
              </div>
              <h1 className="text-4xl font-extrabold tracking-tight text-openmed-secondary sm:text-5xl lg:text-6xl !leading-tight">
                Take care of your{" "}
                <span className="text-openmed-primary">health</span>
              </h1>
              <p className="mt-6 text-lg text-openmed-text-muted sm:text-xl max-w-xl leading-relaxed">
                Compare consultation prices and book appointments with trusted
                healthcare providers. No surprises — see costs and availability
                before you book.
              </p>
              <div className="mt-8 max-w-lg">
                <SearchBar />
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Link
                  href="/doctors"
                  className="inline-flex rounded-xl bg-openmed-primary px-8 py-4 text-lg font-semibold text-white shadow-lg shadow-openmed-primary/25 hover:bg-openmed-primary-hover transition-all hover:shadow-xl hover:shadow-openmed-primary/30"
                >
                  Find a Doctor
                </Link>
                <Link
                  href="#how-it-works"
                  className="inline-flex items-center gap-2 rounded-xl border-2 border-openmed-muted-border px-6 py-4 text-lg font-semibold text-openmed-secondary hover:border-openmed-primary hover:text-openmed-primary transition-colors"
                >
                  How It Works
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19.5 13.5L12 21m0 0l-7.5-7.5M12 21V3"
                    />
                  </svg>
                </Link>
              </div>
            </div>

            {/* Right: Hero Image */}
            <div
              className="relative hidden lg:block animate-fade-in opacity-0 animation-delay-300"
              style={{ animationFillMode: "forwards" }}
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src="/assets/doctors.jpg"
                  alt="Team of healthcare professionals"
                  width={700}
                  height={500}
                  priority
                  className="w-full h-auto object-cover"
                />
                {/* Floating stats card */}
                <div className="absolute -bottom-4 -left-4 rounded-2xl bg-white p-4 shadow-xl animate-float">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-openmed-primary/10">
                      <svg
                        className="h-6 w-6 text-openmed-primary"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={2}
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    </div>
                    <div>
                      <div className="text-sm font-bold text-openmed-secondary">
                        400+ Doctors
                      </div>
                      <div className="text-xs text-openmed-text-muted">
                        Verified & Trusted
                      </div>
                    </div>
                  </div>
                </div>
                {/* Floating rating card */}
                <div
                  className="absolute -top-2 -right-2 rounded-2xl bg-white p-4 shadow-xl animate-float animation-delay-500"
                  style={{ animationDelay: "1.5s" }}
                >
                  <div className="flex items-center gap-2">
                    <div className="flex text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <svg
                          key={i}
                          className="h-4 w-4"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <span className="text-sm font-bold text-openmed-secondary">
                      4.8/5
                    </span>
                  </div>
                  <div className="text-xs text-openmed-text-muted mt-1">
                    Average rating
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats Bar ───────────────────────────────────────── */}
      <StatsBar className="border-b border-openmed-muted-border" />

      {/* ── Specialties ─────────────────────────────────────── */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-openmed-secondary sm:text-4xl">
              Find experienced doctors across all specialties
            </h2>
            <p className="mt-4 text-lg text-openmed-text-muted max-w-2xl mx-auto">
              Choose a specialty to see available providers and compare
              consultation prices.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {specialties.map((spec, i) => (
              <div
                key={spec.id}
                className="animate-fade-in-up opacity-0"
                style={{
                  animationDelay: `${i * 0.1}s`,
                  animationFillMode: "forwards",
                }}
              >
                <SpecialtyCard specialty={spec} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How It Works ────────────────────────────────────── */}
      <div id="how-it-works">
        <HowItWorks />
      </div>

      {/* ── Featured Doctors ────────────────────────────────── */}
      <FeaturedDoctors />

      {/* ── Testimonials ────────────────────────────────────── */}
      <section className="py-16 sm:py-24 bg-openmed-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-openmed-secondary sm:text-4xl">
              What our patients say
            </h2>
            <p className="mt-4 text-lg text-openmed-text-muted max-w-2xl mx-auto">
              Real stories from patients who found their perfect doctor on
              OpenMed.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.slice(0, 6).map((t, i) => (
              <div
                key={t.id}
                className="animate-fade-in-up opacity-0"
                style={{
                  animationDelay: `${i * 0.1}s`,
                  animationFillMode: "forwards",
                }}
              >
                <TestimonialCard testimonial={t} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why Choose Us ───────────────────────────────────── */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-openmed-secondary text-center sm:text-4xl">
            Why choose OpenMed
          </h2>
          <p className="mt-4 text-lg text-openmed-text-muted text-center max-w-2xl mx-auto">
            We are building the most transparent healthcare booking experience
            in Africa.
          </p>
          <div className="mt-16 grid gap-10 sm:grid-cols-3">
            {[
              {
                icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
                title: "Patient Safety First",
                desc: "We work with verified, licensed healthcare providers so you can book with confidence. Every doctor on our platform is vetted.",
              },
              {
                icon: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
                title: "Transparent Pricing",
                desc: "See exact consultation costs before you book. No hidden fees, no surprise charges. What you see is what you pay.",
              },
              {
                icon: "M13 10V3L4 14h7v7l9-11h-7z",
                title: "Instant Booking",
                desc: "No phone calls, no waiting rooms. Search, compare, and book your appointment in seconds — available 24/7.",
              },
            ].map((item, i) => (
              <div
                key={item.title}
                className="text-center animate-fade-in-up opacity-0"
                style={{
                  animationDelay: `${i * 0.15}s`,
                  animationFillMode: "forwards",
                }}
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-openmed-primary/10 text-openmed-primary">
                  <svg
                    className="h-8 w-8"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d={item.icon}
                    />
                  </svg>
                </div>
                <h3 className="mt-6 text-xl font-bold text-openmed-secondary">
                  {item.title}
                </h3>
                <p className="mt-3 text-base text-openmed-text-muted leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ──────────────────────────────────────── */}
      <section className="gradient-primary py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            Ready to book your appointment?
          </h2>
          <p className="mt-4 text-lg text-white/90 max-w-xl mx-auto">
            Search by specialty, compare prices, and choose a time that works
            for you. Your health deserves the best.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/doctors"
              className="inline-flex rounded-xl bg-white px-8 py-4 text-lg font-semibold text-openmed-primary shadow-lg hover:bg-openmed-muted transition-all hover:shadow-xl"
            >
              Find a Doctor
            </Link>
            <Link
              href="/signup"
              className="inline-flex rounded-xl border-2 border-white/30 px-8 py-4 text-lg font-semibold text-white hover:bg-white/10 transition-colors"
            >
              Create Free Account
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
