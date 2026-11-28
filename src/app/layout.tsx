import type { Metadata } from "next";
import { Orbitron, Rajdhani, Share_Tech_Mono } from "next/font/google";
import "./globals.css";

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
  display: "swap",
});

const rajdhani = Rajdhani({
  variable: "--font-rajdhani",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const shareTechMono = Share_Tech_Mono({
  variable: "--font-share-tech-mono",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "RSPE — Smart IT Solutions That Keep Your Business Moving",
  description:
    "RSPE provides software solutions, IT consultation, and network and hardware setup for growing businesses. Request a free consultation or a quote today.",
  keywords: [
    "IT solutions",
    "software solutions",
    "IT consultation",
    "network setup",
    "hardware setup",
    "RSPE",
  ],
  openGraph: {
    title: "RSPE — Smart IT Solutions That Keep Your Business Moving",
    description:
      "Software, IT consultation, and network and hardware setup — tailored, end-to-end, and security-minded. Request a free consultation.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${orbitron.variable} ${rajdhani.variable} ${shareTechMono.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-[#05070d] font-sans text-slate-100 antialiased">
        {children}
      </body>
    </html>
  );
}
