import clsx from "clsx";

interface ProgressBarProps {
  value: number;
  max?: number;
  className?: string;
  label?: string;
  showPercentage?: boolean;
  barClassName?: string;
}

export function ProgressBar({
  value,
  max = 100,
  className,
  label,
  showPercentage = false,
  barClassName,
}: ProgressBarProps) {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));

  return (
    <div className={clsx("space-y-2", className)}>
      {(label || showPercentage) && (
        <div className="flex items-center justify-between text-xs text-foreground/60">
          {label ? <span>{label}</span> : <span />}
          {showPercentage ? <span>{Math.round(percentage)}%</span> : null}
        </div>
      )}
      <div className="progress-track">
        <div
          className={clsx(
            "progress-fill transition-all",
            barClassName ?? "bg-primary",
          )}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
