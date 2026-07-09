import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ServiceWorkerRegister } from "@/components/ServiceWorkerRegister";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Clink — where great couples click",
  description:
    "Two couples, one great night. Clink is the playful way for couples to meet other couples and find their double-date crew.",
  applicationName: "Clink",
  manifest: "/manifest.webmanifest",
  keywords: ["couples", "friends", "double date", "social", "meet couples"],
  openGraph: {
    title: "Clink — where great couples click",
    description:
      "Dating apps helped you find each other. Clink helps you two find another couple to laugh with, travel with, and split the tasting menu with.",
    url: "/",
    siteName: "Clink",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Clink — where great couples click" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Clink — where great couples click",
    description:
      "The playful way for couples to meet other couples — and turn matches into plans.",
    images: ["/og.png"],
  },
  appleWebApp: {
    capable: true,
    title: "Clink",
    statusBarStyle: "black-translucent",
  },
  icons: {
    icon: [
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#140910",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400..700;1,9..144,400..600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        {children}
        <ServiceWorkerRegister />
      </body>
    </html>
  );
}
