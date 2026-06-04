"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, LogIn, Shield } from "lucide-react";
import type { LoginFormData } from "../auth.types";
import { AuthSubmitButton } from "./AuthFormFields";
import { OtpInput } from "./OtpInput";

interface OtpVerificationStepProps {
  data: LoginFormData;
  onChange: (otp: string) => void;
  onBack: () => void;
  onSubmit: () => void;
  submitting?: boolean;
}

function formatCountdown(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const remainder = seconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(remainder).padStart(2, "0")}`;
}

export function OtpVerificationStep({
  data,
  onChange,
  onBack,
  onSubmit,
  submitting = false,
}: OtpVerificationStepProps) {
  const [secondsLeft, setSecondsLeft] = useState(117);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = setInterval(() => setSecondsLeft((current) => current - 1), 1000);
    return () => clearInterval(timer);
  }, [secondsLeft]);

  return (
    <form
      className="space-y-6"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
    >
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary-hover"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </button>
        <button
          type="button"
          onClick={onBack}
          className="text-sm font-medium text-primary hover:text-primary-hover"
        >
          Change email
        </button>
      </div>

      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Verify your identity</h1>
        <p className="mt-2 text-sm text-foreground/60">
          A 6-digit code was sent to{" "}
          <span className="font-semibold text-foreground">
            {data.email || "alex.daniels@gmail.com"}
          </span>
          .
        </p>
      </div>

      <OtpInput value={data.otp} onChange={onChange} />

      <p className="text-sm text-foreground/50">
        Didn&apos;t receive the code?{" "}
        {secondsLeft > 0 ? (
          <span>Resend code in {formatCountdown(secondsLeft)}</span>
        ) : (
          <button type="button" className="font-medium text-primary hover:text-primary-hover">
            Resend code
          </button>
        )}
      </p>

      <AuthSubmitButton disabled={data.otp.length !== 6 || submitting}>
        <span className="inline-flex items-center gap-2">
          {submitting ? "Verifying..." : "Verify & Sign In"}
          <LogIn className="h-4 w-4" />
        </span>
      </AuthSubmitButton>

      <div className="rounded-xl border border-primary/20 border-l-4 border-l-primary bg-primary-soft/40 p-4">
        <div className="flex gap-3">
          <Shield className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
          <div>
            <p className="text-sm font-semibold text-foreground">Secure verification</p>
            <p className="mt-1 text-sm leading-relaxed text-foreground/70">
              Your privacy is our priority. We use end-to-end encryption to ensure your
              verification data is never stored or shared with third parties.
            </p>
          </div>
        </div>
      </div>

      <p className="text-center text-sm text-foreground/50">
        Need help?{" "}
        <button type="button" className="font-medium text-primary hover:text-primary-hover">
          Contact CirclePay Support
        </button>
      </p>
    </form>
  );
}
