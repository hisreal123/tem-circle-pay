import { Gauge, Shield } from "lucide-react";
import { CirclePayLogo } from "./CirclePayLogo";

export function OtpBrandPanel() {
  return (
    <div className="relative flex h-full flex-col overflow-hidden px-10 py-12 xl:px-14">
      <CirclePayLogo />

      <div className="relative z-10 flex flex-1 flex-col justify-center">
        <h2 className="max-w-md text-3xl font-bold leading-tight text-white xl:text-4xl">
          Empowering your financial future.
        </h2>
        <p className="mt-4 max-w-sm text-base text-white/75">
          Join thousands of users managing their wealth with the speed of thought and the
          security of a vault.
        </p>
      </div>

      <div className="relative z-10 flex flex-wrap gap-3">
        <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm text-white/90 backdrop-blur-sm">
          <Shield className="h-4 w-4" />
          Bank-Grade Security
        </span>
        <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm text-white/90 backdrop-blur-sm">
          <Gauge className="h-4 w-4" />
          Instant Transfers
        </span>
      </div>

      <div className="pointer-events-none absolute -bottom-10 -left-10 h-56 w-56 rounded-full bg-white/10 blur-2xl" />
      <div className="pointer-events-none absolute bottom-20 right-8 h-32 w-32 rounded-full bg-violet-400/20 blur-xl" />
      <div className="pointer-events-none absolute bottom-32 left-1/3 h-24 w-24 rounded-2xl bg-white/5 rotate-12" />
    </div>
  );
}
