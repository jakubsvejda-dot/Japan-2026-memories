import type { Metadata } from "next";
import "./globals.css";
import { PwaRegister } from "./components/PwaRegister";

export const metadata: Metadata = {
  title: {
    default: "Japan 2026 — naše cesta",
    template: "%s · Japan 2026",
  },
  description:
    "Interaktivní rodinná vzpomínka na cestu Japonskem, 20. července až 5. srpna 2026.",
  applicationName: "Japan 2026 Memories",
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Japan 2026",
  },
  icons: {
    icon: [
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/icons/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    locale: "cs_CZ",
    title: "Japan 2026 — naše cesta",
    description: "Táta, Filip a Nelča. Sedmnáct dní napříč Japonskem.",
    images: [{ url: "/og.png", width: 1737, height: 905, alt: "Japan 2026 — Táta, Filip a Nelča" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Japan 2026 — naše cesta",
    description: "Táta, Filip a Nelča. Sedmnáct dní napříč Japonskem.",
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="cs">
      <body>
        {children}
        <PwaRegister />
      </body>
    </html>
  );
}
