import Link from "next/link";
import { ClinkBadge } from "@/components/ClinkMark";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center px-6 text-center">
      <ClinkBadge className="h-16 w-16 rounded-2xl shadow-glow" />
      <h1 className="mt-6 font-display text-4xl font-semibold">
        This table doesn&apos;t exist.
      </h1>
      <p className="mt-3 max-w-sm text-cream/60">
        The page you&apos;re looking for moved on to better plans. Let&apos;s
        get you back to yours.
      </p>
      <Link href="/" className="btn-primary mt-8">
        Back to Clink
      </Link>
    </main>
  );
}
