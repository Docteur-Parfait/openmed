import { howItWorksSteps } from "@/lib/mockData";

const iconPaths: Record<string, string> = {
  search:
    "M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z",
  calendar:
    "M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5",
  check:
    "M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
};

export function HowItWorks({ className = "" }: { className?: string }) {
  return (
    <section className={`py-16 sm:py-24 bg-openmed-muted/30 ${className}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-openmed-secondary sm:text-4xl">
            How It Works
          </h2>
          <p className="mt-4 text-lg text-openmed-text-muted max-w-2xl mx-auto">
            Book your appointment in 3 simple steps. No phone calls, no waiting.
          </p>
        </div>

        <div className="relative">
          {/* Connecting line (desktop) */}
          <div className="hidden lg:block absolute top-16 left-1/2 -translate-x-1/2 w-2/3 h-0.5 bg-openmed-primary/20" />

          <div className="grid gap-12 lg:grid-cols-3 lg:gap-8">
            {howItWorksSteps.map((step, i) => {
              const iconPath = iconPaths[step.icon] ?? iconPaths.check;
              return (
                <div
                  key={step.step}
                  className="relative flex flex-col items-center text-center animate-fade-in-up opacity-0"
                  style={{ animationDelay: `${i * 0.15}s`, animationFillMode: "forwards" }}
                >
                  {/* Step circle */}
                  <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full bg-openmed-primary text-white shadow-lg shadow-openmed-primary/25">
                    <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d={iconPath} />
                    </svg>
                  </div>
                  {/* Step number badge */}
                  <div className="absolute -top-1 -right-1 z-20 flex h-7 w-7 items-center justify-center rounded-full bg-openmed-secondary text-xs font-bold text-white lg:left-1/2 lg:translate-x-5 lg:-top-1 lg:right-auto">
                    {step.step}
                  </div>
                  <h3 className="mt-6 text-xl font-bold text-openmed-secondary">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-base text-openmed-text-muted max-w-xs">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
