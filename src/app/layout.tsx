import type { Metadata } from "next";
import "@fontsource/jetbrains-mono/400.css";
import "./globals.css";
import { themeInitScript } from "@/lib/theme";
import FloatingDock from "@/components/dock/FloatingDock";
import PageSwipe from "@/components/PageSwipe";
import { CASE_HEROES } from "@/lib/caseHeroes";

export const metadata: Metadata = {
  metadataBase: new URL("https://domenicoloia.com"),
  title: "Domenico Loia - Portfolio",
  description: "Work of Domenico Loia.",
  robots: { "max-image-preview": "large" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* sets light or dark before the first paint, so the page never flashes the wrong theme */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <link rel="preload" href="/fonts/inter-display-latin.woff2" as="font" type="font/woff2" crossOrigin="" />
      </head>
      <body>
        <div className="dl-glow" aria-hidden="true" />
        <PageSwipe heroes={CASE_HEROES}>{children}</PageSwipe>
        <FloatingDock />
      </body>
    </html>
  );
}
