import clsx from "clsx";
import type { SignupStep } from "../auth.types";
import { signupSteps } from "../auth.types";

interface SignupHorizontalStepperProps {
  currentStep: SignupStep;
}

export function SignupHorizontalStepper({ currentStep }: SignupHorizontalStepperProps) {
  const currentIndex = signupSteps.findIndex((step) => step.id === currentStep);

  return (
    <div className="mb-8">
      <div className="flex gap-2">
        {signupSteps.map((step, index) => (
          <div
            key={step.id}
            className={clsx(
              "h-1.5 flex-1 rounded-full transition",
              index <= currentIndex ? "bg-primary" : "bg-surface-muted",
            )}
          />
        ))}
      </div>
      <div className="mt-3 flex justify-between text-xs font-medium">
        {signupSteps.map((step, index) => (
          <span
            key={step.id}
            className={clsx(index === currentIndex ? "text-primary" : "text-foreground/40")}
          >
            {step.label}
          </span>
        ))}
      </div>
    </div>
  );
}
