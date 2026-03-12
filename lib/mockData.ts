export type Specialty = {
  id: string;
  slug: string;
  label: string;
  description: string;
  image: string;
  doctorCount: number;
};

export type Clinic = {
  id: string;
  name: string;
  address: string;
  city: string;
  phone: string;
};

export type Doctor = {
  id: string;
  name: string;
  specialtyId: string;
  clinicId: string;
  location: string;
  priceMin: number;
  priceMax: number;
  description: string;
  avatarColor: string;
  image?: string;
  rating: number;
  reviewCount: number;
  yearsExperience: number;
  languages: string[];
  featured?: boolean;
};

export type Slot = {
  id: string;
  doctorId: string;
  day: string;
  time: string;
  label: string;
};

export type Testimonial = {
  id: string;
  patientName: string;
  patientInitials: string;
  avatarColor: string;
  rating: number;
  text: string;
  doctorName: string;
  specialty: string;
  date: string;
};

export type Stat = {
  label: string;
  value: string;
  description: string;
};

export type HowItWorksStep = {
  step: number;
  title: string;
  description: string;
  icon: string;
};

export type Review = {
  id: string;
  doctorId: string;
  patientName: string;
  patientInitials: string;
  avatarColor: string;
  rating: number;
  text: string;
  date: string;
};

// ─── Specialties ─────────────────────────────────────────────

export const specialties: Specialty[] = [
  {
    id: "1",
    slug: "ophthalmologist",
    label: "Ophthalmologist",
    description: "Eye care and vision health specialists. Comprehensive exams, glaucoma screening, and more.",
    image: "/assets/ophtamologist.jpg",
    doctorCount: 3,
  },
  {
    id: "2",
    slug: "dentist",
    label: "Dentist",
    description: "Dental care and oral health. Cleanings, fillings, orthodontics, and preventive care.",
    image: "/assets/dentist.jpg",
    doctorCount: 3,
  },
  {
    id: "3",
    slug: "dermatologist",
    label: "Dermatologist",
    description: "Skin, hair and nail conditions. Acne treatment, skin checks, and cosmetic procedures.",
    image: "/assets/Dermatology.jpg",
    doctorCount: 3,
  },
  {
    id: "4",
    slug: "general-practitioner",
    label: "General Practitioner",
    description: "General health check-ups, vaccinations, referrals, and management of common conditions.",
    image: "/assets/10243.jpg",
    doctorCount: 3,
  },
];

// ─── Clinics ──────────────────────────────────────────────────

export const clinics: Clinic[] = [
  {
    id: "c1",
    name: "Insight Eye Clinic",
    address: "42 Health Avenue",
    city: "Accra",
    phone: "+233 30 277 1234",
  },
  {
    id: "c2",
    name: "Bright Smile Dental",
    address: "15 Commerce Street",
    city: "Accra",
    phone: "+233 30 277 2345",
  },
  {
    id: "c3",
    name: "ClearSkin Dermatology",
    address: "8 Wellness Boulevard",
    city: "Accra",
    phone: "+233 30 277 3456",
  },
  {
    id: "c4",
    name: "Family Care Medical Center",
    address: "23 Main Road",
    city: "Accra",
    phone: "+233 30 277 4567",
  },
  {
    id: "c5",
    name: "Vision Plus Eye Center",
    address: "10 Independence Ave",
    city: "Accra",
    phone: "+233 30 277 5678",
  },
  {
    id: "c6",
    name: "Pearl Dental Studio",
    address: "77 Oxford Street",
    city: "Accra",
    phone: "+233 30 277 6789",
  },
  {
    id: "c7",
    name: "SkinHealth Clinic",
    address: "3 Liberation Road",
    city: "Accra",
    phone: "+233 30 277 7890",
  },
  {
    id: "c8",
    name: "MedFirst Polyclinic",
    address: "55 Ring Road East",
    city: "Accra",
    phone: "+233 30 277 8901",
  },
];

// ─── Doctors (12 total — 3 per specialty) ─────────────────────

export const doctors: Doctor[] = [
  // Ophthalmologists (specialtyId: "1")
  {
    id: "d1",
    name: "Dr. Kwame Boateng",
    specialtyId: "1",
    clinicId: "c1",
    location: "Insight Eye Clinic, Accra",
    priceMin: 350,
    priceMax: 600,
    description:
      "Dr. Kwame Boateng is an experienced ophthalmologist specializing in routine eye exams, glaucoma screening, and cataract assessments. He has over 12 years of experience in eye care and is known for his patient-first approach.",
    avatarColor: "#0891b2",
    image: "/assets/2222.jpg",
    rating: 4.9,
    reviewCount: 127,
    yearsExperience: 12,
    languages: ["English", "Twi"],
    featured: true,
  },
  {
    id: "d5",
    name: "Dr. Abena Osei",
    specialtyId: "1",
    clinicId: "c5",
    location: "Vision Plus Eye Center, Accra",
    priceMin: 400,
    priceMax: 650,
    description:
      "Dr. Abena Osei is a board-certified ophthalmologist with expertise in pediatric eye care, refractive surgery consultations, and diabetic retinopathy screening. She brings 8 years of clinical excellence.",
    avatarColor: "#7c3aed",
    image: "/assets/2148814212.jpg",
    rating: 4.8,
    reviewCount: 93,
    yearsExperience: 8,
    languages: ["English", "Twi", "French"],
    featured: true,
  },
  {
    id: "d9",
    name: "Dr. Yaw Mensah",
    specialtyId: "1",
    clinicId: "c1",
    location: "Insight Eye Clinic, Accra",
    priceMin: 480,
    priceMax: 720,
    description:
      "Dr. Yaw Mensah is a senior ophthalmologist specializing in advanced cataract surgery and laser eye treatments. With 15 years of practice, he is one of the most experienced eye surgeons in the region.",
    avatarColor: "#059669",
    rating: 4.7,
    reviewCount: 156,
    yearsExperience: 15,
    languages: ["English", "Ga"],
  },

  // Dentists (specialtyId: "2")
  {
    id: "d2",
    name: "Dr. Ama Mensah",
    specialtyId: "2",
    clinicId: "c2",
    location: "Bright Smile Dental, Accra",
    priceMin: 550,
    priceMax: 950,
    description:
      "Dr. Ama Mensah offers comprehensive dental care including check-ups, cleanings, and preventive treatments. She is committed to making every visit comfortable and uses the latest dental technologies.",
    avatarColor: "#dc2626",
    image: "/assets/2148814212.jpg",
    rating: 4.8,
    reviewCount: 204,
    yearsExperience: 10,
    languages: ["English", "Twi"],
    featured: true,
  },
  {
    id: "d6",
    name: "Dr. Nana Owusu",
    specialtyId: "2",
    clinicId: "c6",
    location: "Pearl Dental Studio, Accra",
    priceMin: 600,
    priceMax: 1100,
    description:
      "Dr. Nana Owusu specializes in cosmetic dentistry, orthodontics, and dental implants. His patients appreciate his gentle technique and thorough explanations of every procedure.",
    avatarColor: "#2563eb",
    rating: 4.6,
    reviewCount: 88,
    yearsExperience: 7,
    languages: ["English", "Twi"],
  },
  {
    id: "d10",
    name: "Dr. Akua Darko",
    specialtyId: "2",
    clinicId: "c2",
    location: "Bright Smile Dental, Accra",
    priceMin: 480,
    priceMax: 900,
    description:
      "Dr. Akua Darko focuses on pediatric dentistry and preventive oral health. She creates a welcoming environment for children and anxious patients alike.",
    avatarColor: "#e11d48",
    rating: 4.9,
    reviewCount: 112,
    yearsExperience: 9,
    languages: ["English", "Twi", "Ewe"],
  },

  // Dermatologists (specialtyId: "3")
  {
    id: "d3",
    name: "Dr. Kofi Asante",
    specialtyId: "3",
    clinicId: "c3",
    location: "ClearSkin Dermatology, Accra",
    priceMin: 650,
    priceMax: 1100,
    description:
      "Dr. Kofi Asante specializes in skin conditions, acne treatment, and skin cancer screenings. He uses evidence-based approaches and the latest dermatological techniques for all consultations.",
    avatarColor: "#ea580c",
    image: "/assets/2222.jpg",
    rating: 4.7,
    reviewCount: 165,
    yearsExperience: 11,
    languages: ["English", "Twi"],
    featured: true,
  },
  {
    id: "d7",
    name: "Dr. Adjoa Frimpong",
    specialtyId: "3",
    clinicId: "c7",
    location: "SkinHealth Clinic, Accra",
    priceMin: 720,
    priceMax: 1200,
    description:
      "Dr. Adjoa Frimpong is an expert in cosmetic dermatology, laser treatments, and management of chronic skin conditions like eczema and psoriasis. She has published research on dermatology for melanin-rich skin.",
    avatarColor: "#9333ea",
    rating: 4.9,
    reviewCount: 78,
    yearsExperience: 6,
    languages: ["English", "French"],
  },
  {
    id: "d11",
    name: "Dr. Samuel Tetteh",
    specialtyId: "3",
    clinicId: "c3",
    location: "ClearSkin Dermatology, Accra",
    priceMin: 600,
    priceMax: 1000,
    description:
      "Dr. Samuel Tetteh brings 13 years of dermatology experience with a focus on surgical dermatology and treatment of skin infections. He is known for his thorough consultations.",
    avatarColor: "#0d9488",
    rating: 4.6,
    reviewCount: 134,
    yearsExperience: 13,
    languages: ["English", "Ga"],
  },

  // General Practitioners (specialtyId: "4")
  {
    id: "d4",
    name: "Dr. Efua Addo",
    specialtyId: "4",
    clinicId: "c4",
    location: "Family Care Medical Center, Accra",
    priceMin: 300,
    priceMax: 550,
    description:
      "Dr. Efua Addo provides general health check-ups, vaccinations, and management of common conditions. She focuses on preventive care, patient education, and building long-term health relationships.",
    avatarColor: "#0ea5e9",
    image: "/assets/2148814212.jpg",
    rating: 4.8,
    reviewCount: 231,
    yearsExperience: 14,
    languages: ["English", "Twi", "Fante"],
    featured: true,
  },
  {
    id: "d8",
    name: "Dr. Kojo Amponsah",
    specialtyId: "4",
    clinicId: "c8",
    location: "MedFirst Polyclinic, Accra",
    priceMin: 250,
    priceMax: 480,
    description:
      "Dr. Kojo Amponsah is a family medicine specialist with a passion for community health. He provides comprehensive primary care, health screenings, and chronic disease management.",
    avatarColor: "#16a34a",
    rating: 4.5,
    reviewCount: 89,
    yearsExperience: 5,
    languages: ["English", "Twi"],
  },
  {
    id: "d12",
    name: "Dr. Akosua Badu",
    specialtyId: "4",
    clinicId: "c4",
    location: "Family Care Medical Center, Accra",
    priceMin: 350,
    priceMax: 600,
    description:
      "Dr. Akosua Badu specializes in women's health and preventive medicine. With 10 years of experience, she provides personalized care plans and holistic health assessments.",
    avatarColor: "#c026d3",
    rating: 4.7,
    reviewCount: 97,
    yearsExperience: 10,
    languages: ["English", "Twi"],
  },
];

// ─── Slots ────────────────────────────────────────────────────

export const slots: Slot[] = [
  // Dr. Kwame Boateng (d1)
  { id: "s1", doctorId: "d1", day: "Monday", time: "10:00", label: "Monday -- 10:00" },
  { id: "s2", doctorId: "d1", day: "Tuesday", time: "14:00", label: "Tuesday -- 14:00" },
  { id: "s3", doctorId: "d1", day: "Thursday", time: "09:30", label: "Thursday -- 09:30" },
  { id: "s28", doctorId: "d1", day: "Friday", time: "11:00", label: "Friday -- 11:00" },

  // Dr. Ama Mensah (d2)
  { id: "s4", doctorId: "d2", day: "Monday", time: "11:00", label: "Monday -- 11:00" },
  { id: "s5", doctorId: "d2", day: "Wednesday", time: "15:00", label: "Wednesday -- 15:00" },
  { id: "s29", doctorId: "d2", day: "Friday", time: "09:00", label: "Friday -- 09:00" },

  // Dr. Kofi Asante (d3)
  { id: "s6", doctorId: "d3", day: "Tuesday", time: "09:00", label: "Tuesday -- 09:00" },
  { id: "s7", doctorId: "d3", day: "Friday", time: "14:30", label: "Friday -- 14:30" },
  { id: "s30", doctorId: "d3", day: "Wednesday", time: "10:00", label: "Wednesday -- 10:00" },

  // Dr. Efua Addo (d4)
  { id: "s8", doctorId: "d4", day: "Monday", time: "08:30", label: "Monday -- 08:30" },
  { id: "s9", doctorId: "d4", day: "Thursday", time: "16:00", label: "Thursday -- 16:00" },
  { id: "s31", doctorId: "d4", day: "Wednesday", time: "13:00", label: "Wednesday -- 13:00" },

  // Dr. Abena Osei (d5)
  { id: "s10", doctorId: "d5", day: "Monday", time: "09:00", label: "Monday -- 09:00" },
  { id: "s11", doctorId: "d5", day: "Wednesday", time: "11:30", label: "Wednesday -- 11:30" },
  { id: "s12", doctorId: "d5", day: "Friday", time: "15:00", label: "Friday -- 15:00" },

  // Dr. Nana Owusu (d6)
  { id: "s13", doctorId: "d6", day: "Tuesday", time: "10:00", label: "Tuesday -- 10:00" },
  { id: "s14", doctorId: "d6", day: "Thursday", time: "14:00", label: "Thursday -- 14:00" },

  // Dr. Adjoa Frimpong (d7)
  { id: "s15", doctorId: "d7", day: "Monday", time: "13:00", label: "Monday -- 13:00" },
  { id: "s16", doctorId: "d7", day: "Wednesday", time: "09:30", label: "Wednesday -- 09:30" },
  { id: "s17", doctorId: "d7", day: "Friday", time: "11:00", label: "Friday -- 11:00" },

  // Dr. Kojo Amponsah (d8)
  { id: "s18", doctorId: "d8", day: "Monday", time: "08:00", label: "Monday -- 08:00" },
  { id: "s19", doctorId: "d8", day: "Tuesday", time: "15:30", label: "Tuesday -- 15:30" },
  { id: "s20", doctorId: "d8", day: "Thursday", time: "10:00", label: "Thursday -- 10:00" },

  // Dr. Yaw Mensah (d9)
  { id: "s21", doctorId: "d9", day: "Tuesday", time: "11:00", label: "Tuesday -- 11:00" },
  { id: "s22", doctorId: "d9", day: "Thursday", time: "14:30", label: "Thursday -- 14:30" },

  // Dr. Akua Darko (d10)
  { id: "s23", doctorId: "d10", day: "Monday", time: "10:30", label: "Monday -- 10:30" },
  { id: "s24", doctorId: "d10", day: "Wednesday", time: "14:00", label: "Wednesday -- 14:00" },

  // Dr. Samuel Tetteh (d11)
  { id: "s25", doctorId: "d11", day: "Tuesday", time: "08:30", label: "Tuesday -- 08:30" },
  { id: "s26", doctorId: "d11", day: "Friday", time: "13:00", label: "Friday -- 13:00" },

  // Dr. Akosua Badu (d12)
  { id: "s27", doctorId: "d12", day: "Wednesday", time: "11:00", label: "Wednesday -- 11:00" },
  { id: "s32", doctorId: "d12", day: "Friday", time: "09:30", label: "Friday -- 09:30" },
];

// ─── Testimonials ─────────────────────────────────────────────

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    patientName: "Esi Owusu",
    patientInitials: "EO",
    avatarColor: "#7c3aed",
    rating: 5,
    text: "The whole process was so smooth. I found Dr. Kwame in minutes, compared prices, and booked my eye exam. No phone calls, no waiting. This is how healthcare should work!",
    doctorName: "Dr. Kwame Boateng",
    specialty: "Ophthalmologist",
    date: "2 weeks ago",
  },
  {
    id: "t2",
    patientName: "Kofi Badu",
    patientInitials: "KB",
    avatarColor: "#0891b2",
    rating: 5,
    text: "I was dreading going to the dentist, but Dr. Ama made it easy. Being able to see the price upfront took all the stress away. Highly recommend OpenMed!",
    doctorName: "Dr. Ama Mensah",
    specialty: "Dentist",
    date: "1 month ago",
  },
  {
    id: "t3",
    patientName: "Abena Serwaa",
    patientInitials: "AS",
    avatarColor: "#dc2626",
    rating: 4,
    text: "Finally a platform that lets me compare doctors and prices before committing. The booking was instant and Dr. Kofi was excellent with my skin concerns.",
    doctorName: "Dr. Kofi Asante",
    specialty: "Dermatologist",
    date: "3 weeks ago",
  },
  {
    id: "t4",
    patientName: "Nana Agyeman",
    patientInitials: "NA",
    avatarColor: "#16a34a",
    rating: 5,
    text: "Dr. Efua is the best GP I have ever visited. She took her time, explained everything clearly, and followed up after. OpenMed made finding her so easy.",
    doctorName: "Dr. Efua Addo",
    specialty: "General Practitioner",
    date: "1 week ago",
  },
  {
    id: "t5",
    patientName: "Yaa Asantewaa",
    patientInitials: "YA",
    avatarColor: "#ea580c",
    rating: 5,
    text: "I used to spend hours calling clinics to find availability. With OpenMed, I booked a dermatology appointment in under 2 minutes. Game changer!",
    doctorName: "Dr. Adjoa Frimpong",
    specialty: "Dermatologist",
    date: "2 months ago",
  },
  {
    id: "t6",
    patientName: "Kwesi Appiah",
    patientInitials: "KA",
    avatarColor: "#2563eb",
    rating: 5,
    text: "The price transparency is incredible. No hidden fees, no surprises. I knew exactly what I was paying before I walked into the clinic. OpenMed is a must-have.",
    doctorName: "Dr. Nana Owusu",
    specialty: "Dentist",
    date: "1 month ago",
  },
];

// ─── Stats ────────────────────────────────────────────────────

export const stats: Stat[] = [
  { label: "Verified Doctors", value: "400+", description: "Trusted healthcare professionals" },
  { label: "Happy Patients", value: "15,000+", description: "Appointments booked successfully" },
  { label: "Health Services", value: "100+", description: "Across all medical specialties" },
  { label: "Cities Covered", value: "12", description: "Growing across Ghana" },
];

// ─── How It Works ─────────────────────────────────────────────

export const howItWorksSteps: HowItWorksStep[] = [
  {
    step: 1,
    title: "Search & Compare",
    description: "Browse doctors by specialty, compare consultation prices, and read patient reviews.",
    icon: "search",
  },
  {
    step: 2,
    title: "Book Instantly",
    description: "Choose a time slot that works for you and book your appointment in seconds.",
    icon: "calendar",
  },
  {
    step: 3,
    title: "Visit Your Doctor",
    description: "Show up at the clinic, see your doctor, and pay the exact price shown. No surprises.",
    icon: "check",
  },
];

// ─── Reviews ──────────────────────────────────────────────────

export const reviews: Review[] = [
  {
    id: "r1",
    doctorId: "d1",
    patientName: "Esi Owusu",
    patientInitials: "EO",
    avatarColor: "#7c3aed",
    rating: 5,
    text: "Dr. Kwame was thorough and professional. My eye exam was quick and he explained everything about my results clearly. Highly recommended!",
    date: "2 weeks ago",
  },
  {
    id: "r2",
    doctorId: "d1",
    patientName: "Kofi Mensah",
    patientInitials: "KM",
    avatarColor: "#059669",
    rating: 5,
    text: "Excellent experience. Dr. Boateng caught an early sign of glaucoma that my previous doctor missed. Very grateful for his expertise.",
    date: "1 month ago",
  },
  {
    id: "r3",
    doctorId: "d1",
    patientName: "Abena Nyarko",
    patientInitials: "AN",
    avatarColor: "#dc2626",
    rating: 4,
    text: "Good consultation overall. The clinic was clean and well-organized. Wait time was minimal.",
    date: "3 weeks ago",
  },
  {
    id: "r4",
    doctorId: "d2",
    patientName: "Kwesi Appiah",
    patientInitials: "KA",
    avatarColor: "#2563eb",
    rating: 5,
    text: "Dr. Ama is amazing! She made my dental cleaning comfortable and pain-free. The clinic has modern equipment too.",
    date: "1 week ago",
  },
  {
    id: "r5",
    doctorId: "d2",
    patientName: "Yaa Serwah",
    patientInitials: "YS",
    avatarColor: "#e11d48",
    rating: 4,
    text: "Very professional. She took time to explain my treatment options and didn't push unnecessary procedures.",
    date: "2 weeks ago",
  },
  {
    id: "r6",
    doctorId: "d3",
    patientName: "Nana Agyeman",
    patientInitials: "NA",
    avatarColor: "#16a34a",
    rating: 5,
    text: "Dr. Kofi treated my chronic acne when nothing else worked. After 3 months of his treatment plan, my skin has never looked better.",
    date: "1 month ago",
  },
  {
    id: "r7",
    doctorId: "d3",
    patientName: "Akua Boateng",
    patientInitials: "AB",
    avatarColor: "#9333ea",
    rating: 4,
    text: "Knowledgeable doctor. He diagnosed my skin condition accurately on the first visit and the treatment worked well.",
    date: "3 weeks ago",
  },
  {
    id: "r8",
    doctorId: "d4",
    patientName: "Kofi Badu",
    patientInitials: "KB",
    avatarColor: "#0891b2",
    rating: 5,
    text: "Dr. Efua is the most patient and caring GP I have ever met. She spent 30 minutes with me, answering all my questions. Amazing doctor!",
    date: "2 weeks ago",
  },
  {
    id: "r9",
    doctorId: "d4",
    patientName: "Ama Asantewaa",
    patientInitials: "AA",
    avatarColor: "#ea580c",
    rating: 5,
    text: "She truly cares about her patients. Got my full health screening done and she followed up with me by phone the next day.",
    date: "1 week ago",
  },
  {
    id: "r10",
    doctorId: "d5",
    patientName: "Samuel Oduro",
    patientInitials: "SO",
    avatarColor: "#0d9488",
    rating: 5,
    text: "Dr. Abena was fantastic with my son's eye checkup. She is great with kids and very thorough.",
    date: "2 weeks ago",
  },
  {
    id: "r11",
    doctorId: "d7",
    patientName: "Grace Amoah",
    patientInitials: "GA",
    avatarColor: "#c026d3",
    rating: 5,
    text: "Dr. Adjoa is a skin expert! Her laser treatment completely cleared my dark spots. Worth every cedi.",
    date: "1 month ago",
  },
  {
    id: "r12",
    doctorId: "d8",
    patientName: "Emmanuel Tetteh",
    patientInitials: "ET",
    avatarColor: "#059669",
    rating: 4,
    text: "Good GP. Dr. Kojo is still young but very knowledgeable. He explained my condition clearly and prescribed effective medication.",
    date: "3 weeks ago",
  },
];

// ─── Helper Functions ─────────────────────────────────────────

export function getSpecialtyBySlug(slug: string): Specialty | undefined {
  return specialties.find((s) => s.slug === slug);
}

export function getDoctorsBySpecialty(specialtyIdOrSlug: string): Doctor[] {
  const byId = specialties.find((s) => s.id === specialtyIdOrSlug);
  const spec = byId ?? getSpecialtyBySlug(specialtyIdOrSlug);
  if (!spec) return doctors;
  return doctors.filter((d) => d.specialtyId === spec.id);
}

export function getDoctorById(id: string): Doctor | undefined {
  return doctors.find((d) => d.id === id);
}

export function getClinicById(id: string): Clinic | undefined {
  return clinics.find((c) => c.id === id);
}

export function getSlotsByDoctorId(doctorId: string): Slot[] {
  return slots.filter((s) => s.doctorId === doctorId);
}

export function getSlotById(id: string): Slot | undefined {
  return slots.find((s) => s.id === id);
}

export function getReviewsByDoctorId(doctorId: string): Review[] {
  return reviews.filter((r) => r.doctorId === doctorId);
}

export function getFeaturedDoctors(): Doctor[] {
  return doctors.filter((d) => d.featured);
}

export function getSpecialtyById(id: string): Specialty | undefined {
  return specialties.find((s) => s.id === id);
}
