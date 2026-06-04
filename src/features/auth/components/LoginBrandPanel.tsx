import { CheckCircle2 } from "lucide-react";
import { CirclePayLogo } from "./CirclePayLogo";

const features = [
  {
    title: "AJO circles",
    description: "Collaborative rotational savings with trusted peers.",
  },
  {
    title: "Personal vaults",
    description: "Secure lock-ups for your long-term financial goals.",
  },
  {
    title: "CircleBoost",
    description: "Accelerate your interest with our AI-driven yield optimizer.",
  },
] as const;

export function LoginBrandPanel() {
  return (
    <div className="flex h-full flex-col px-10 py-12 xl:px-14">
      <CirclePayLogo />

      <div className="flex flex-1 flex-col justify-center">
        <h2 className="max-w-md text-3xl font-bold leading-tight text-white xl:text-4xl">
          Your savings circle is waiting for you.
        </h2>

        <ul className="mt-8 space-y-5">
          {features.map((feature) => (
            <li key={feature.title} className="flex gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
              <div>
                <p className="font-semibold text-white">{feature.title}</p>
                <p className="mt-0.5 text-sm text-white/70">{feature.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex items-center gap-4 text-xs text-white/50">
        <span className="h-px flex-1 bg-white/20" />
        Secured by CirclePay Encryption
        <span className="h-px flex-1 bg-white/20" />
      </div>
    </div>
  );
}
