import clsx from "clsx";
import { Check, Shield, User } from "lucide-react";
import type { SignupStep } from "../auth.types";

const brandPanelClassName = "relative flex h-full w-full flex-col justify-center px-10 py-12 xl:px-14";

export function PhoneBrandPanel() {
  return (
    <div className={brandPanelClassName}>
      <h2 className="text-3xl font-bold leading-tight text-white xl:text-4xl">
        Your community.
        <br />
        Your money.
        <br />
        Protected.
      </h2>
      <p className="mt-4 max-w-sm text-base text-white/80">
        Join 40,000+ Nigerians saving smarter with CirclePay.
      </p>

      <div className="mt-8 flex items-center gap-3">
        <div className="flex -space-x-2">
          {["A", "B", "C"].map((initial, index) => (
            <div
              key={initial}
              className={clsx(
                "flex h-9 w-9 items-center justify-center rounded-full border-2 border-primary text-xs font-semibold text-white",
                index === 0 && "bg-emerald-500",
                index === 1 && "bg-sky-500",
                index === 2 && "bg-amber-500",
              )}
            >
              {initial}
            </div>
          ))}
        </div>
        <span className="text-sm font-medium text-white/90">+40k members</span>
      </div>
    </div>
  );
}

interface StepBrandPanelProps {
  currentStep: SignupStep;
}

const stepItems = [
  { id: "phone" as const, label: "Phone", icon: Check },
  { id: "profile" as const, label: "Profile", icon: User },
  { id: "security" as const, label: "Security", icon: Shield },
];

export function StepBrandPanel({ currentStep }: StepBrandPanelProps) {
  return (
    <div className={brandPanelClassName}>
      <div className="relative z-10">
        <h2 className="text-3xl font-bold leading-tight text-white xl:text-4xl">
          Your community.
          <br />
          Your money.
          <br />
          Protected.
        </h2>
        <p className="mt-4 max-w-sm text-base text-white/80">
          Join over 2 million users moving money with confidence.
        </p>

        <nav className="mt-10 space-y-4">
          {stepItems.map((item) => {
            const Icon = item.icon;
            const isActive = item.id === currentStep;

            return (
              <div
                key={item.id}
                className={clsx(
                  "flex items-center gap-3 border-l-4 py-1 pl-4 transition",
                  isActive ? "border-white text-white" : "border-transparent text-white/50",
                )}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className={clsx("text-sm font-medium", isActive && "font-semibold")}>
                  {item.label}
                </span>
              </div>
            );
          })}
        </nav>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[var(--color-primary-900)] to-transparent" />
      <div className="pointer-events-none absolute bottom-8 left-10 flex items-end gap-3 xl:left-14">
        {[24, 32, 20, 28, 16].map((size, index) => (
          <div
            key={index}
            className="rounded-full bg-white/10 backdrop-blur-sm"
            style={{ width: size * 4, height: size * 4 }}
          />
        ))}
      </div>
    </div>
  );
}
