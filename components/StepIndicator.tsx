type StepIndicatorProps = {
  steps: string[];
  currentStep: number;
  className?: string;
};

export function StepIndicator({ steps, currentStep, className = "" }: StepIndicatorProps) {
  return (
    <div className={`flex items-center justify-center ${className}`}>
      {steps.map((label, i) => {
        const stepNum = i + 1;
        const isActive = stepNum === currentStep;
        const isCompleted = stepNum < currentStep;

        return (
          <div key={label} className="flex items-center">
            {/* Step circle + label */}
            <div className="flex flex-col items-center">
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold transition-colors ${
                  isCompleted
                    ? "bg-openmed-primary text-white"
                    : isActive
                    ? "bg-openmed-primary text-white ring-4 ring-openmed-primary/20"
                    : "bg-openmed-muted text-openmed-text-muted border border-openmed-muted-border"
                }`}
              >
                {isCompleted ? (
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                ) : (
                  stepNum
                )}
              </div>
              <span
                className={`mt-2 text-xs font-medium whitespace-nowrap ${
                  isActive || isCompleted
                    ? "text-openmed-primary"
                    : "text-openmed-text-muted"
                }`}
              >
                {label}
              </span>
            </div>

            {/* Connector line */}
            {i < steps.length - 1 && (
              <div
                className={`mx-3 h-0.5 w-12 sm:w-20 ${
                  isCompleted ? "bg-openmed-primary" : "bg-openmed-muted-border"
                }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
