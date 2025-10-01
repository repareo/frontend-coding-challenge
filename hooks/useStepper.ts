import { useState } from "react";
import { steps } from "../components/stepper/steps";

const useStepper = () => {
  const [currentStep, setCurrentStep] = useState(1);

  const handleNextStep = () => {
    setCurrentStep((prev) => Math.min(prev + 1, steps.length));
  };

  const handlePrevStep = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const handleStepClick = (stepId: number) => {
    if (stepId <= currentStep) {
      setCurrentStep(stepId);
    }
  };

  const isFirstStep = currentStep === 1;
  const isLastStep = currentStep === steps.length;

  return {
    currentStep,
    handleNextStep,
    handlePrevStep,
    handleStepClick,
    isFirstStep,
    isLastStep,
  };
};

export default useStepper;
