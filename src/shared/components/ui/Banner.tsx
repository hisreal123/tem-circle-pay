import clsx from "clsx";
import type { HTMLAttributes, ReactNode } from "react";

type BannerVariant = "info" | "success" | "warning" | "danger";

interface BannerProps extends HTMLAttributes<HTMLDivElement> {
  variant?: BannerVariant;
  title?: string;
  action?: ReactNode;
}

const variantClasses: Record<BannerVariant, string> = {
  info: "border-blue-200 bg-blue-50 text-blue-900",
  success: "border-success/20 bg-success-soft text-emerald-900",
  warning: "border-amber-200 bg-amber-50 text-amber-900",
  danger: "border-red-200 bg-danger-soft text-red-900",
};

export function Banner({
  className,
  variant = "info",
  title,
  action,
  children,
  ...props
}: BannerProps) {
  return (
    <div
      className={clsx(
        "flex items-center justify-between gap-4 rounded-xl border px-4 py-3",
        variantClasses[variant],
        className,
      )}
      {...props}
    >
      <div className="min-w-0">
        {title ? <p className="font-medium">{title}</p> : null}
        {children ? <div className={clsx("text-sm", title && "mt-0.5")}>{children}</div> : null}
      </div>
      {action}
    </div>
  );
}
