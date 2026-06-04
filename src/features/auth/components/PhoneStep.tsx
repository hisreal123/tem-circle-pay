"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { SignupFormData } from "../auth.types";
import { AuthField, AuthInput, AuthSubmitButton } from "./AuthFormFields";
import { SignupHorizontalStepper } from "./SignupHorizontalStepper";

interface PhoneStepProps {
  data: SignupFormData;
  onChange: (phone: string) => void;
  onSubmit: () => void;
}

export function PhoneStep({ data, onChange, onSubmit }: PhoneStepProps) {
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
    >
      <SignupHorizontalStepper currentStep="phone" />

      <h1 className="text-3xl font-bold tracking-tight text-foreground">Create your account</h1>
      <p className="mt-2 text-sm text-foreground/60">
        Enter your mobile number to get started with your secure account.
      </p>

      <div className="mt-8">
        <AuthField label="Mobile Number">
          <div className="flex overflow-hidden rounded-xl border border-border bg-surface focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20">
            <div className="flex shrink-0 items-center gap-2 border-r border-border bg-surface-muted px-3 py-3 text-sm font-medium text-foreground">
              <span aria-hidden>🇳🇬</span>
              +234
            </div>
            <input
              type="tel"
              inputMode="numeric"
              value={data.phone}
              onChange={(event) => onChange(event.target.value)}
              placeholder="801 234 5678"
              className="w-full bg-surface px-4 py-3 text-sm text-foreground outline-none placeholder:text-foreground/40"
            />
          </div>
        </AuthField>
      </div>

      <div className="mt-8 flex justify-center">
        <AuthSubmitButton disabled={data.phone.trim().length < 10}>
          <span className="inline-flex items-center gap-2">
            Send OTP
            <ArrowRight className="h-4 w-4" />
          </span>
        </AuthSubmitButton>
      </div>

      <p className="mt-6 text-center text-sm text-foreground/60">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-primary hover:text-primary-hover">
          Log in →
        </Link>
      </p>
    </form>
  );
}
