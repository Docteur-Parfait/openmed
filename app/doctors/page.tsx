import { getDoctorsBySpecialty, getSpecialtyBySlug, specialties } from "@/lib/mockData";
import { DoctorCard } from "@/components/DoctorCard";
import { SearchBar } from "@/components/SearchBar";
import Link from "next/link";
import Image from "next/image";

type Props = {
  searchParams: Promise<{ specialty?: string }>;
};

export default async function DoctorsPage({ searchParams }: Props) {
  const { specialty: specialtySlug } = await searchParams;
  const specialty = specialtySlug ? getSpecialtyBySlug(specialtySlug) : null;
  const list = specialty ? getDoctorsBySpecialty(specialty.id) : getDoctorsBySpecialty("");

  return (
    <div>
      {/* Page Header */}
      <section className="relative bg-openmed-muted/50 py-12 sm:py-16 overflow-hidden">
        {specialty && (
          <div className="absolute inset-0 opacity-10">
            <Image
              src={specialty.image}
              alt=""
              fill
              className="object-cover"
            />
          </div>
        )}
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav className="mb-4 text-sm text-openmed-text-muted">
            <Link href="/" className="hover:text-openmed-primary transition-colors">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-openmed-secondary font-medium">
              {specialty ? specialty.label : "All Doctors"}
            </span>
          </nav>
          <h1 className="text-3xl font-bold text-openmed-secondary sm:text-4xl lg:text-5xl">
            {specialty ? `${specialty.label}s` : "Find a Doctor"}
          </h1>
          <p className="mt-3 text-lg text-openmed-text-muted max-w-2xl">
            {specialty
              ? `${list.length} ${specialty.label.toLowerCase()} providers available. Compare prices and view availability.`
              : `${list.length} doctors available. Browse by specialty or search below.`}
          </p>
          <div className="mt-6 max-w-lg">
            <SearchBar />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Specialty Filter Pills */}
        <div className="mb-8 flex flex-wrap gap-2">
          <Link
            href="/doctors"
            className={`rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${
              !specialty
                ? "bg-openmed-primary text-white"
                : "bg-white border border-openmed-muted-border text-openmed-secondary hover:border-openmed-primary hover:text-openmed-primary"
            }`}
          >
            All Specialties
          </Link>
          {specialties.map((s) => (
            <Link
              key={s.id}
              href={`/doctors?specialty=${s.slug}`}
              className={`rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${
                specialty?.id === s.id
                  ? "bg-openmed-primary text-white"
                  : "bg-white border border-openmed-muted-border text-openmed-secondary hover:border-openmed-primary hover:text-openmed-primary"
              }`}
            >
              {s.label}
            </Link>
          ))}
        </div>

        {/* Results count */}
        <div className="mb-6 flex items-center justify-between">
          <p className="text-base text-openmed-text-muted">
            Showing <span className="font-semibold text-openmed-secondary">{list.length}</span> doctor{list.length !== 1 ? "s" : ""}
          </p>
          <div className="hidden sm:flex items-center gap-2 text-sm text-openmed-text-muted">
            <span>Sort by:</span>
            <select className="rounded-lg border border-openmed-muted-border bg-white px-3 py-2 text-sm font-medium text-openmed-secondary focus:border-openmed-primary focus:outline-none">
              <option>Rating (highest)</option>
              <option>Price (lowest)</option>
              <option>Experience</option>
            </select>
          </div>
        </div>

        {/* Doctor Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((doctor) => (
            <DoctorCard key={doctor.id} doctor={doctor} />
          ))}
        </div>

        {list.length === 0 && (
          <div className="py-16 text-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-openmed-muted">
              <svg className="h-10 w-10 text-openmed-text-muted" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.182 16.318A4.486 4.486 0 0012.016 15a4.486 4.486 0 00-3.198 1.318M21 12a9 9 0 11-18 0 9 9 0 0118 0zM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75zm-.375 0h.008v.015h-.008V9.75zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75zm-.375 0h.008v.015h-.008V9.75z" />
              </svg>
            </div>
            <h3 className="mt-4 text-xl font-semibold text-openmed-secondary">No doctors found</h3>
            <p className="mt-2 text-openmed-text-muted">Try another specialty or search term.</p>
            <Link href="/doctors" className="mt-4 inline-flex text-openmed-primary font-medium hover:underline">
              View all doctors
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
