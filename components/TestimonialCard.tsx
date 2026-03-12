import type { Testimonial } from "@/lib/mockData";
import { RatingStars } from "./RatingStars";

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <article className="flex flex-col rounded-2xl border border-openmed-muted-border bg-white p-6 shadow-sm transition-all hover:shadow-md">
      {/* Rating */}
      <RatingStars rating={testimonial.rating} size="sm" />

      {/* Quote */}
      <p className="mt-4 flex-1 text-base leading-relaxed text-openmed-secondary">
        &ldquo;{testimonial.text}&rdquo;
      </p>

      {/* Patient info */}
      <div className="mt-6 flex items-center gap-3 border-t border-openmed-muted-border pt-4">
        <div
          className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full text-sm font-bold text-white"
          style={{ backgroundColor: testimonial.avatarColor }}
        >
          {testimonial.patientInitials}
        </div>
        <div>
          <div className="text-sm font-semibold text-openmed-secondary">
            {testimonial.patientName}
          </div>
          <div className="text-xs text-openmed-text-muted">
            Patient of {testimonial.doctorName} &middot; {testimonial.date}
          </div>
        </div>
      </div>
    </article>
  );
}
