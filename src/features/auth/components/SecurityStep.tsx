"use client";

import { ArrowRight } from "lucide-react";
import type { SignupFormData } from "../auth.types";
import {
  AuthEncryptedFooter,
  AuthField,
  AuthInput,
  AuthSubmitButton,
} from "./AuthFormFields";

interface SecurityStepProps {
  data: SignupFormData;
  onChange: <K extends keyof SignupFormData>(key: K, value: SignupFormData[K]) => void;
  onSubmit: () => void;
  submitting?: boolean;
}

export function SecurityStep({ data, onChange, onSubmit, submitting = false }: SecurityStepProps) {
  const canComplete =
    data.pin.length === 6 && data.confirmPin.length === 6 && data.pin === data.confirmPin;

  return (
    <form
      className="space-y-5"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
    >
      <h1 className="text-3xl font-bold tracking-tight text-primary">Secure your account</h1>
      <p className="text-sm text-foreground/60">
        Create a 6-digit PIN to protect your CirclePay wallet and transactions.
      </p>

      <AuthField label="Create PIN">
        <AuthInput
          type="password"
          inputMode="numeric"
          maxLength={6}
          value={data.pin}
          onChange={(event) =>
            onChange("pin", event.target.value.replace(/\D/g, "").slice(0, 6))
          }
          placeholder="••••••"
        />
      </AuthField>

      <AuthField label="Confirm PIN">
        <AuthInput
          type="password"
          inputMode="numeric"
          maxLength={6}
          value={data.confirmPin}
          onChange={(event) =>
            onChange("confirmPin", event.target.value.replace(/\D/g, "").slice(0, 6))
          }
          placeholder="••••••"
        />
      </AuthField>

      {data.confirmPin.length === 6 && data.pin !== data.confirmPin ? (
        <p className="text-sm text-danger">PINs do not match.</p>
      ) : null}

      <AuthSubmitButton disabled={!canComplete || submitting}>
        {submitting ? "Creating account..." : "Complete Sign Up"}
        <ArrowRight className="h-4 w-4" />
      </AuthSubmitButton>

      <AuthEncryptedFooter />
    </form>
  );
}
