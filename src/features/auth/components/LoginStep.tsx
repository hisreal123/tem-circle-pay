"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Shield,
} from "lucide-react";
import type { LoginFormData } from "../auth.types";
import { AuthInput, AuthSubmitButton } from "./AuthFormFields";

interface LoginStepProps {
  data: LoginFormData;
  onChange: <K extends keyof LoginFormData>(key: K, value: LoginFormData[K]) => void;
  onSubmit: () => void;
}

export function LoginStep({ data, onChange, onSubmit }: LoginStepProps) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <form
      className="space-y-6"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
    >
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Welcome back</h1>
        <p className="mt-2 text-sm text-foreground/60">
          Sign in to continue your savings journey.
        </p>
      </div>

      <div className="space-y-5">
        <label className="block">
          <span className="mb-2 inline-flex items-center gap-2 text-sm font-medium text-foreground/70">
            <Mail className="h-4 w-4" />
            Email Address
          </span>
          <AuthInput
            type="email"
            value={data.email}
            onChange={(event) => onChange("email", event.target.value)}
            placeholder="name@company.com"
            autoComplete="email"
          />
        </label>

        <label className="block">
          <span className="mb-2 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 text-sm font-medium text-foreground/70">
              <Lock className="h-4 w-4" />
              Password
            </span>
            <Link href="#" className="text-sm font-medium text-primary hover:text-primary-hover">
              forgot password?
            </Link>
          </span>
          <div className="relative">
            <AuthInput
              type={showPassword ? "text" : "password"}
              value={data.password}
              onChange={(event) => onChange("password", event.target.value)}
              placeholder="••••••••"
              autoComplete="current-password"
              className="pr-11"
            />
            <button
              type="button"
              onClick={() => setShowPassword((current) => !current)}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-foreground/40 hover:text-foreground"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </label>
      </div>

      <AuthSubmitButton disabled={!data.email.trim() || !data.password.trim()}>
        <span className="inline-flex items-center gap-2">
          Continue
          <ArrowRight className="h-4 w-4" />
        </span>
      </AuthSubmitButton>

      <p className="text-center text-sm text-foreground/60">
        Don&apos;t have an account?{" "}
        <Link href="/register" className="font-semibold text-primary hover:text-primary-hover">
          Sign up
        </Link>
      </p>

      <div className="pt-2 text-center">
        <div className="mb-2 flex items-center justify-center gap-2 text-foreground/30">
          <Shield className="h-3.5 w-3.5" />
          <Shield className="h-3.5 w-3.5" />
          <Shield className="h-3.5 w-3.5" />
        </div>
        <p className="text-[10px] font-semibold uppercase tracking-widest text-foreground/40">
          PCI-DSS Compliant • 256-Bit Encryption
        </p>
      </div>
    </form>
  );
}
