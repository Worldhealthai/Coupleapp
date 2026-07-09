import { BottomNav } from "@/components/BottomNav";
import { ToastHost } from "@/components/ToastHost";
import { AppBoot } from "@/components/AppBoot";

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative mx-auto min-h-dvh max-w-md pb-32">
      <AppBoot />
      {children}
      <ToastHost />
      <BottomNav />
    </div>
  );
}
