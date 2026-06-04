import Link from "next/link";

interface RefundStatusBannerProps {
  message: string;
  learnMoreHref: string;
}

export function RefundStatusBanner({ message, learnMoreHref }: RefundStatusBannerProps) {
  return (
    <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
      {message}{" "}
      <Link href={learnMoreHref} className="font-semibold uppercase underline">
        Learn more
      </Link>
    </div>
  );
}
