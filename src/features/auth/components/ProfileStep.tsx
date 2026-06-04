"use client";

import { useMemo } from "react";
import { ArrowRight, Calendar, Check } from "lucide-react";
import clsx from "clsx";
import type { SignupFormData } from "../auth.types";
import {
  AuthEncryptedFooter,
  AuthField,
  AuthInput,
  AuthSelect,
  AuthSubmitButton,
} from "./AuthFormFields";

interface ProfileStepProps {
  data: SignupFormData;
  onChange: <K extends keyof SignupFormData>(key: K, value: SignupFormData[K]) => void;
  onSubmit: () => void;
}

function isHandleAvailable(handle: string) {
  return /^[a-z0-9_]{3,20}$/.test(handle);
}

export function ProfileStep({ data, onChange, onSubmit }: ProfileStepProps) {
  const handleAvailable = useMemo(
    () => data.handle.length > 0 && isHandleAvailable(data.handle),
    [data.handle],
  );

  const canContinue =
    data.firstName.trim().length > 0 &&
    data.lastName.trim().length > 0 &&
    data.dateOfBirth.length > 0 &&
    data.gender.length > 0 &&
    handleAvailable;

  return (
    <form
      className="space-y-5"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
    >
      <h1 className="text-3xl font-bold tracking-tight text-primary">Tell us about yourself</h1>
      <p className="text-sm text-foreground/60">
        This information helps us verify your identity and protect your account.
      </p>

      <div className="grid gap-5 sm:grid-cols-2">
        <AuthField label="First Name">
          <AuthInput
            value={data.firstName}
            onChange={(event) => onChange("firstName", event.target.value)}
            placeholder="Jane"
          />
        </AuthField>
        <AuthField label="Last Name">
          <AuthInput
            value={data.lastName}
            onChange={(event) => onChange("lastName", event.target.value)}
            placeholder="Doe"
          />
        </AuthField>
      </div>

      <AuthField label="Email Address" optional>
        <AuthInput
          type="email"
          value={data.email}
          onChange={(event) => onChange("email", event.target.value)}
          placeholder="jane.doe@example.com"
        />
      </AuthField>

      <div className="grid gap-5 sm:grid-cols-2">
        <AuthField label="Date of Birth">
          <div className="relative">
            <AuthInput
              type="date"
              value={data.dateOfBirth}
              onChange={(event) => onChange("dateOfBirth", event.target.value)}
              className="pr-10"
            />
            <Calendar className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground/40" />
          </div>
        </AuthField>
        <AuthField label="Gender">
          <AuthSelect
            value={data.gender}
            onChange={(event) => onChange("gender", event.target.value)}
          >
            <option value="">Select</option>
            <option value="female">Female</option>
            <option value="male">Male</option>
            <option value="other">Prefer not to say</option>
          </AuthSelect>
        </AuthField>
      </div>

      <div className="rounded-xl border border-primary/20 border-l-4 border-l-primary bg-primary-soft/40 p-4">
        <AuthField label="CirclePay Handle">
          <div className="flex overflow-hidden rounded-xl border border-border bg-surface focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20">
            <span className="flex items-center border-r border-border bg-surface-muted px-3 text-sm font-medium text-foreground/60">
              @
            </span>
            <input
              value={data.handle}
              onChange={(event) =>
                onChange("handle", event.target.value.toLowerCase().replace(/[^a-z0-9_]/g, ""))
              }
              placeholder="jane_doe"
              className="w-full bg-surface px-4 py-3 text-sm text-foreground outline-none placeholder:text-foreground/40"
            />
          </div>
        </AuthField>

        {data.handle ? (
          <p
            className={clsx(
              "mt-2 inline-flex items-center gap-1.5 text-sm font-medium",
              handleAvailable ? "text-success" : "text-foreground/50",
            )}
          >
            {handleAvailable ? (
              <>
                <Check className="h-4 w-4" />
                Available
              </>
            ) : (
              "Use 3–20 lowercase letters, numbers, or underscores"
            )}
          </p>
        ) : null}

        <p className="mt-2 text-xs text-foreground/50">
          This is your unique identifier for receiving payments.
        </p>
      </div>

      <AuthSubmitButton disabled={!canContinue}>
        Continue
        <ArrowRight className="h-4 w-4" />
      </AuthSubmitButton>

      <AuthEncryptedFooter />
    </form>
  );
}
