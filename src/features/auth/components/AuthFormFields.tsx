import clsx from "clsx";

const inputClassName =
  "w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm text-foreground outline-none transition placeholder:text-foreground/40 focus:border-primary focus:ring-2 focus:ring-primary/20";

interface AuthFieldProps {
  label: string;
  optional?: boolean;
  children: React.ReactNode;
}

export function AuthField({ label, optional, children }: AuthFieldProps) {
  return (
    <label className="block">
      <span className="mb-2 flex items-center justify-between gap-2">
        <span className="text-sm font-medium text-foreground/70">{label}</span>
        {optional ? (
          <span className="text-xs font-normal text-foreground/40">Optional</span>
        ) : null}
      </span>
      {children}
    </label>
  );
}

export function AuthInput({
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input className={clsx(inputClassName, className)} {...props} />;
}

export function AuthSelect(props: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className={clsx(
        inputClassName,
        "appearance-none bg-[length:16px] bg-[right_1rem_center] bg-no-repeat pr-10",
        "bg-[url('data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%2216%22%20height%3D%2216%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%236b7280%22%20stroke-width%3D%222%22%3E%3Cpath%20d%3D%22m6%209%206%206%206-6%22/%3E%3C/svg%3E')]",
      )}
      {...props}
    />
  );
}

export function AuthSubmitButton({
  className,
  children,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="submit"
      className={clsx(
        "inline-flex w-full items-center justify-center rounded-xl bg-primary px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-primary/20 transition hover:bg-primary-hover disabled:opacity-50",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function AuthEncryptedFooter() {
  return (
    <p className="mt-6 flex items-center justify-center gap-2 text-center text-xs text-foreground/50">
      <span aria-hidden>🔒</span>
      Your data is encrypted and never shared.
    </p>
  );
}
