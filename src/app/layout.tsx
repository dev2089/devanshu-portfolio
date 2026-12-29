import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-serif",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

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
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased selection:bg-sky-500/30">{children}</body>
    </html>
  );
}
