import { stats } from "@/lib/mockData";

export function StatsBar({ className = "" }: { className?: string }) {
  return (
    <section className={`bg-white py-12 sm:py-16 ${className}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`text-center animate-fade-in-up opacity-0`}
              style={{ animationDelay: `${i * 0.1}s`, animationFillMode: "forwards" }}
            >
              <div className="text-4xl font-extrabold text-openmed-primary sm:text-5xl">
                {stat.value}
              </div>
              <div className="mt-2 text-lg font-semibold text-openmed-secondary">
                {stat.label}
              </div>
              <div className="mt-1 text-sm text-openmed-text-muted">
                {stat.description}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
