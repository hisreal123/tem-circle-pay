export function CirclePayLogo({ className = "" }: { className?: string }) {
  return (
    <div className={`inline-flex items-center gap-2 ${className}`}>
      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm">
        <span className="text-lg font-bold text-white">C</span>
      </div>
      <span className="text-lg font-bold text-white">CirclePay</span>
    </div>
  );
}
