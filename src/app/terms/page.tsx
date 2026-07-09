import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/Logo";

export const metadata: Metadata = {
  title: "Terms of Service — Clink",
  description: "The ground rules for using Clink.",
};

export default function Terms() {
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
        Terms of Service
      </h1>
      <p className="mt-2 text-sm text-cream/45">Last updated: July 2026</p>

      <div className="mt-8 space-y-8 text-[0.95rem] leading-relaxed text-cream/70">
        <section>
          <h2 className="mb-2 font-display text-xl font-semibold text-cream">
            1. What Clink is
          </h2>
          <p>
            Clink is a social app for couples to meet other couples for
            friendship and shared activities. It is currently offered as a free
            early-access preview, and features may change as we build.
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-display text-xl font-semibold text-cream">
            2. Be a good table guest
          </h2>
          <p>
            You agree to use Clink respectfully: real names, honest profiles,
            no harassment, no spam, and no commercial solicitation. Both
            partners should know about and consent to the shared profile.
            We may remove profiles that break these rules.
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-display text-xl font-semibold text-cream">
            3. Meeting in person
          </h2>
          <p>
            Clink helps you meet people, but you&apos;re responsible for your
            own plans. Meet in public places first, tell someone where
            you&apos;re going, and trust your instincts — the good ones and the
            bad ones.
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-display text-xl font-semibold text-cream">
            4. No warranties
          </h2>
          <p>
            The service is provided &ldquo;as is&rdquo; during early access,
            without warranties of any kind. We can&apos;t guarantee matches,
            uptime, or that your trivia team will win.
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-display text-xl font-semibold text-cream">
            5. Contact
          </h2>
          <p>
            Questions about these terms:{" "}
            <a
              href="mailto:hello@clink.social"
              className="text-blush-300 underline"
            >
              hello@clink.social
            </a>
            .
          </p>
        </section>
      </div>
    </main>
  );
}
