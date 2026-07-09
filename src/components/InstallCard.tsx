"use client";

import { useEffect, useState } from "react";
import { Download, Share, Plus, X, Smartphone } from "lucide-react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export function InstallCard() {
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(null);
  const [isIOS, setIsIOS] = useState(false);
  const [standalone, setStandalone] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const ua = window.navigator.userAgent.toLowerCase();
    const ios = /iphone|ipad|ipod/.test(ua);
    const isStandalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      // iOS Safari
      (window.navigator as unknown as { standalone?: boolean }).standalone === true;
    setIsIOS(ios);
    setStandalone(isStandalone);

    const onPrompt = (e: Event) => {
      e.preventDefault();
      setDeferred(e as BeforeInstallPromptEvent);
    };
    const onInstalled = () => setStandalone(true);

    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  if (standalone || dismissed) return null;

  const install = async () => {
    if (!deferred) return;
    await deferred.prompt();
    await deferred.userChoice;
    setDeferred(null);
  };

  return (
    <div className="relative mt-5 overflow-hidden rounded-4xl border border-white/10 bg-ink-card p-4">
      <button
        onClick={() => setDismissed(true)}
        className="absolute right-3 top-3 text-cream/30 hover:text-cream/60"
        aria-label="Dismiss"
      >
        <X className="h-4 w-4" />
      </button>

      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-clink-gradient text-white shadow-glow-soft">
          <Smartphone className="h-5 w-5" />
        </div>
        <div>
          <p className="font-semibold">Add Clink to your home screen</p>
          <p className="text-sm text-cream/55">
            Install it like an app — full screen, no browser bar.
          </p>
        </div>
      </div>

      {deferred ? (
        <button onClick={install} className="btn-primary mt-4 w-full">
          <Download className="h-5 w-5" />
          Install app
        </button>
      ) : isIOS ? (
        <div className="mt-4 rounded-2xl border border-white/10 bg-white/[0.03] p-3 text-sm text-cream/70">
          In Safari, tap{" "}
          <Share className="mx-0.5 inline h-4 w-4 -translate-y-0.5" /> Share, then
          <span className="mx-1 inline-flex items-center gap-1 rounded-md bg-white/10 px-1.5 py-0.5">
            <Plus className="h-3.5 w-3.5" /> Add to Home Screen
          </span>
          .
        </div>
      ) : (
        <div className="mt-4 rounded-2xl border border-white/10 bg-white/[0.03] p-3 text-sm text-cream/70">
          Open this page on your phone (or use your browser's menu →{" "}
          <span className="font-medium text-cream/85">Install / Add to Home Screen</span>).
        </div>
      )}
    </div>
  );
}
