import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://venuy.vercel.app"),
  title: "Venusai Yalamanchili | Software Engineer & Freelance Developer",
  description:
    "Venusai Yalamanchili is a software engineer who builds AI products, full-stack platforms and real-time systems. Open to freelance projects.",
  keywords: [
    "Venusai Yalamanchili",
    "software engineer",
    "freelance developer",
    "full-stack developer",
    "AI engineer",
    "Next.js developer",
    "Hyderabad",
  ],
  openGraph: {
    title: "Venusai Yalamanchili | Software Engineer",
    description: "AI products, full-stack platforms and real-time systems. Open to freelance work.",
    url: "https://venuy.vercel.app",
    siteName: "Venusai Yalamanchili",
    type: "website",
    images: [{ url: "/me/hero.jpg", width: 1086, height: 1448, alt: "Venusai Yalamanchili" }],
  },
  twitter: { card: "summary_large_image", creator: "@__venusai" },
};

export const viewport: Viewport = { themeColor: "#0a0a0b" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        {/* lets CSS hide [data-reveal] elements only when JS will animate them in */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
