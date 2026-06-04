"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import type { SignupFormData, SignupStep } from "../auth.types";
import { initialSignupFormData } from "../auth.types";
import { AuthShell } from "./AuthShell";
import { PhoneBrandPanel, StepBrandPanel } from "./AuthBrandPanel";
import { PhoneStep } from "./PhoneStep";
import { ProfileStep } from "./ProfileStep";
import { SecurityStep } from "./SecurityStep";

export function SignupFlow() {
  const router = useRouter();
  const [step, setStep] = useState<SignupStep>("phone");
  const [data, setData] = useState<SignupFormData>(initialSignupFormData);
  const [submitting, setSubmitting] = useState(false);

  const updateField = useCallback(
    <K extends keyof SignupFormData>(key: K, value: SignupFormData[K]) => {
      setData((current) => ({ ...current, [key]: value }));
    },
    [],
  );

  const handleComplete = useCallback(async () => {
    setSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    setSubmitting(false);
    router.push("/");
  }, [router]);

  const brandPanel =
    step === "phone" ? <PhoneBrandPanel /> : <StepBrandPanel currentStep={step} />;

  return (
    <AuthShell brandPanel={brandPanel}>
      {step === "phone" ? (
        <PhoneStep
          data={data}
          onChange={(phone) => updateField("phone", phone)}
          onSubmit={() => setStep("profile")}
        />
      ) : null}

      {step === "profile" ? (
        <ProfileStep
          data={data}
          onChange={updateField}
          onSubmit={() => setStep("security")}
        />
      ) : null}

      {step === "security" ? (
        <SecurityStep
          data={data}
          onChange={updateField}
          onSubmit={handleComplete}
          submitting={submitting}
        />
      ) : null}
    </AuthShell>
  );
}
