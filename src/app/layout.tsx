import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { profileData } from "@/data/profile";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ||
      "https://kevin-tarsariya-portfolio.vercel.app"
  ),
  title: "Kevin Tarsariya (Mr.K) — Full Stack & MERN Stack Developer Portfolio",
  description:
    "Official portfolio of Kevin Tarsariya (Mr.K), a Full Stack, MERN Stack, React, and Frontend Developer from Surat, Gujarat, India.",
  alternates: {
    canonical: "/",
  },
  verification: {
    google: "zCtq9ol1j653hEVtR_KN8NTPRYfrlya1T7PFN8FZ9gw",
  },
  keywords: [
    "kevin tarsariya",
    "kevin",
    "Mr.K",
    "Mr.K portfolio",
    "Kevin Tarsariya",
    "Kevin Tarsariya portfolio",
    "Kevin Tarsariya Surat",
    "MERN Stack Developer",
    "React Developer",
    "Frontend Developer",
    "Surat Web Developer",
    "Gujarat Web Developer",
    "web development portfolio",
    "Full Stack Developer",
    "MIT-ADT",
    "MCA (C.C)",
  ],
  authors: [{ name: profileData.name }],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Kevin Tarsariya (Mr.K) — MERN Stack & Frontend Developer Portfolio",
    description:
      "Kevin Tarsariya (Mr.K) — MERN Stack Developer, React Developer, and Frontend Developer based in Surat, Gujarat, India.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kevin Tarsariya (Mr.K) — Web Development Portfolio",
    description: profileData.tagline,
  },
};

export const viewport: Viewport = {
  themeColor: "#101010",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen bg-[#101010] text-[#F5F5F5] antialiased selection:bg-[#FF6B24]/30">
        {children}
      </body>
    </html>
  );
}
