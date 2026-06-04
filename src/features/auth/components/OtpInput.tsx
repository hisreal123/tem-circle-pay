"use client";

import { useRef } from "react";
import clsx from "clsx";

interface OtpInputProps {
  value: string;
  onChange: (value: string) => void;
  length?: number;
}

export function OtpInput({ value, onChange, length = 6 }: OtpInputProps) {
  const inputsRef = useRef<Array<HTMLInputElement | null>>([]);
  const digits = value.padEnd(length, " ").slice(0, length).split("");

  const updateAtIndex = (index: number, digit: string) => {
    const next = digits.map((char, i) => (i === index ? digit : char === " " ? "" : char));
    onChange(next.join("").replace(/\s/g, "").slice(0, length));
  };

  return (
    <div className="flex justify-between gap-2 sm:gap-3">
      {digits.map((digit, index) => (
        <input
          key={index}
          ref={(element) => {
            inputsRef.current[index] = element;
          }}
          type="text"
          inputMode="numeric"
          maxLength={1}
          value={digit.trim()}
          onChange={(event) => {
            const nextDigit = event.target.value.replace(/\D/g, "").slice(-1);
            updateAtIndex(index, nextDigit);
            if (nextDigit && index < length - 1) {
              inputsRef.current[index + 1]?.focus();
            }
          }}
          onKeyDown={(event) => {
            if (event.key === "Backspace" && !digit.trim() && index > 0) {
              inputsRef.current[index - 1]?.focus();
            }
          }}
          onPaste={(event) => {
            event.preventDefault();
            const pasted = event.clipboardData.getData("text").replace(/\D/g, "").slice(0, length);
            onChange(pasted);
            inputsRef.current[Math.min(pasted.length, length - 1)]?.focus();
          }}
          className={clsx(
            "h-12 w-full max-w-12 rounded-xl border border-border bg-surface text-center text-lg font-semibold text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20 sm:h-14 sm:max-w-14",
          )}
        />
      ))}
    </div>
  );
}
