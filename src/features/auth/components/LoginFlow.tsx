"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import type { LoginFormData } from "../auth.types";
import { initialLoginFormData } from "../auth.types";
import { AuthShell } from "./AuthShell";
import { LoginBrandPanel } from "./LoginBrandPanel";
import { LoginStep } from "./LoginStep";
import { OtpBrandPanel } from "./OtpBrandPanel";
import { OtpVerificationStep } from "./OtpVerificationStep";

type LoginStepId = "credentials" | "otp";

export function LoginFlow() {
  const router = useRouter();
  const [step, setStep] = useState<LoginStepId>("credentials");
  const [data, setData] = useState<LoginFormData>(initialLoginFormData);
  const [submitting, setSubmitting] = useState(false);

  const updateField = useCallback(
    <K extends keyof LoginFormData>(key: K, value: LoginFormData[K]) => {
      setData((current) => ({ ...current, [key]: value }));
    },
    [],
  );

  const handleVerify = useCallback(async () => {
    setSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    setSubmitting(false);
    router.push("/");
  }, [router]);

  const brandPanel = step === "credentials" ? <LoginBrandPanel /> : <OtpBrandPanel />;

  return (
    <AuthShell brandPanel={brandPanel}>
      {step === "credentials" ? (
        <LoginStep
          data={data}
          onChange={updateField}
          onSubmit={() => setStep("otp")}
        />
      ) : (
        <OtpVerificationStep
          data={data}
          onChange={(otp) => updateField("otp", otp)}
          onBack={() => setStep("credentials")}
          onSubmit={handleVerify}
          submitting={submitting}
        />
      )}
    </AuthShell>
  );
}
