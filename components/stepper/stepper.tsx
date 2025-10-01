import { steps } from "./steps";

interface StepperProps {
  currentStep: number;
  onStepClick: (stepId: number) => void;
}

const Stepper: React.FC<StepperProps> = ({ currentStep, onStepClick }) => {
  const getStepStatus = (
    stepId: number
  ): "completed" | "current" | "upcoming" => {
    if (stepId < currentStep) return "completed";
    if (stepId === currentStep) return "current";
    return "upcoming";
  };

  const isClickable = (stepId: number): boolean => {
    return stepId <= currentStep;
  };

  return (
    <div className="flex items-center justify-center p-4 mb-6 lg:mb-0">
      <div className="flex items-center justify-center w-full">
        {steps.map((step, index) => {
          const status = getStepStatus(step.id);
          const clickable = isClickable(step.id);
          const isLast = index === steps.length - 1;

          return (
            <div
              key={step.id}
              className={`flex items-center  ${isLast ? "" : "flex-grow"}`}
            >
              <div className="relative">
                <button
                  onClick={() => clickable && onStepClick(step.id)}
                  disabled={!clickable}
                  className={`w-[30px] h-[30px] lg:w-10 lg:h-10 rounded-full flex items-center justify-center
                    text-xs lg:text-sm font-semibold transition-colors
                    ${
                      status === "completed" || status === "current"
                        ? "bg-blue-500 text-white"
                        : "bg-gray-200 text-gray-700"
                    }
                    ${
                      clickable
                        ? "cursor-pointer hover:opacity-80"
                        : "cursor-not-allowed"
                    }`}
                  aria-label={`Step ${step.id}: ${step.label}`}
                  aria-current={status === "current" ? "step" : undefined}
                >
                  {step.id}
                </button>

                <span
                  className={`absolute top-full left-1/2 transform -translate-x-1/2 mt-1 lg:mt-1 text-xs lg:text-base font-semibold whitespace-nowrap
                    ${
                      status === "completed" || status === "current"
                        ? "text-gray-700"
                        : "text-gray-500"
                    }`}
                >
                  {step.label}
                </span>
              </div>

              {!isLast && (
                <div
                  className={`h-1 lg:h-1.5 flex-grow ${
                    status === "completed" ? "bg-blue-500" : "bg-gray-200"
                  }`}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Stepper;
