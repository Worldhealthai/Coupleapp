import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/Logo";

export const metadata: Metadata = {
  title: "Privacy Policy — Clink",
  description: "How Clink handles your data.",
};

export default function Privacy() {
  return (
    <main className="mx-auto max-w-2xl px-5 pb-20">
      <header className="flex items-center justify-between py-6">
        <Link href="/">
          <Logo size="sm" />
        </Link>
        <Link
          href="/"
          className="text-sm font-semibold text-cream/60 transition-colors hover:text-cream"
        >
          Back home
        </Link>
      </header>

      <h1 className="mt-8 font-display text-4xl font-semibold">
        Privacy Policy
      </h1>
      <p className="mt-2 text-sm text-cream/45">Last updated: July 2026</p>

      <div className="mt-8 space-y-8 text-[0.95rem] leading-relaxed text-cream/70">
        <section>
          <h2 className="mb-2 font-display text-xl font-semibold text-cream">
            The short version
          </h2>
          <p>
            Clink is currently an early-access preview. Your profile, matches,
            and messages are stored locally on your own device — not on our
            servers. Clearing your browser data (or tapping “Reset demo data”
            in the app) removes everything.
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-display text-xl font-semibold text-cream">
            What we collect
          </h2>
          <p>
            The information you enter during setup — first names, city, vibe,
            and interests — is used solely to power your experience inside the
            app. We don&apos;t sell data, we don&apos;t run third-party ad
            trackers, and we never post anywhere on your behalf.
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-display text-xl font-semibold text-cream">
            What other couples see
          </h2>
          <p>
            Only what you&apos;d expect: your first names, your card, your
            vibe, and your interests. Your exact location is never shared —
            other couples see approximate distance only.
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-display text-xl font-semibold text-cream">
            Questions
          </h2>
          <p>
            Email us at{" "}
            <a
              href="mailto:hello@clink.social"
              className="text-blush-300 underline"
            >
              hello@clink.social
            </a>{" "}
            and a human will reply.
          </p>
        </section>
      </div>
    </main>
  );
}
