import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "FreeApps — Discover useful free software", template: "%s | FreeApps" },
  description: "Discover, understand, and compare useful free and open-source applications. A community-driven project built around transparency and access.",
  applicationName: "FreeApps",
  keywords: ["free software", "open source", "free apps", "software alternatives", "free tools"],
  manifest: "/manifest.webmanifest",
  openGraph: {
    title: "FreeApps — Discover useful free software",
    description: "A community-driven project making useful software easier to discover and understand.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f8f5" },
    { media: "(prefers-color-scheme: dark)", color: "#101318" },
  ],
  colorScheme: "light dark",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
