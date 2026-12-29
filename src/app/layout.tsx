import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#060914" },
    { media: "(prefers-color-scheme: light)", color: "#f4f6fa" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://devanshu-portfolio-psi.vercel.app"),
  title: "Devanshu Sharma (dev2089) — AI Systems Builder & DEVRAYOG Studio",
  description:
    "Playable 3D WebGL2 portfolio and engineering proof index for Devanshu Sharma (dev2089): Swavlamban WAF-ML, Universal Ad Intel OS, KrayProof by DEVRAYOG, DIVYA Android 11, AI Mansion 3D, and 3× NDA Written track.",
  openGraph: {
    title: "Devanshu Sharma (dev2089) — AI Systems Builder & DEVRAYOG Studio",
    description:
      "Interactive 3D archipelago & fast recruiter proof index across 12 verified engineering and studio systems.",
    type: "website",
    url: "https://devanshu-portfolio-psi.vercel.app",
  },
  twitter: {
    card: "summary",
    title: "Devanshu Sharma (dev2089) — AI Systems Builder",
    description:
      "Playable 3D WebGL2 portfolio with 12 verified engineering stations & interactive demos.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased selection:bg-sky-500/30">{children}</body>
    </html>
  );
}
