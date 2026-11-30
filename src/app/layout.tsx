import Script from "next/script";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

const themeInitializationScript = `(() => {
  try {
    const storedTheme = window.localStorage.getItem("freeapps-theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const isDark = storedTheme === "dark" || (storedTheme !== "light" && prefersDark);
    document.documentElement.dataset.theme = isDark ? "dark" : "light";
  } catch {
    document.documentElement.dataset.theme = "light";
  }
})();`;

export const metadata: Metadata = {
  metadataBase: new URL("https://freeapps-wenodhs-projects.vercel.app"),
  title: { default: "FreeApps — Discover useful free software", template: "%s | FreeApps" },
  description: "Discover, understand, and compare useful free and open-source applications. A community-driven project built around transparency and access.",
  applicationName: "FreeApps",
  keywords: ["free software", "open source", "free apps", "software alternatives", "free tools"],
  manifest: "/manifest.webmanifest",
  icons: { icon: "/icon.svg" },
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "FreeApps — Discover useful free software",
    description: "A community-driven project making useful software easier to discover and understand.",
    type: "website",
    url: "/",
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
    <html lang="en" suppressHydrationWarning>
      <head>
        <Script id="theme-initialization" strategy="beforeInteractive">
          {themeInitializationScript}
        </Script>
      </head>
      <body>{children}</body>
    </html>
  );
}
