import type { Metadata, Viewport } from "next";
import { Anton, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import CinemaPreloader from "@/components/CinemaPreloader";
import Footer from "@/components/Footer";
import MotionRoot from "@/components/MotionRoot";
import Navbar from "@/components/Navbar";
import "./globals.css";

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const SITE_URL = "https://valentinojuan.my.id";
const SITE_TITLE = "Valentino Juan — Full-Stack Software Engineer";
const SITE_DESCRIPTION =
  "Full-stack software engineer based in Yogyakarta, Indonesia. Building fast, sharp web apps with Next.js, TypeScript, React, and Node.js.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s — Valentino Juan",
  },
  description: SITE_DESCRIPTION,
  authors: [{ name: "Valentino Juan", url: SITE_URL }],
  creator: "Valentino Juan",
  keywords: [
    "Full-Stack Software Engineer",
    "Frontend Engineer",
    "Next.js",
    "TypeScript",
    "React",
    "Node.js",
    "Valentino Juan",
    "Portfolio",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Valentino Juan",
    locale: "en_US",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-obsidian font-sans text-ivory selection:bg-vermilion selection:text-ivory">
        <MotionRoot>
          <a href="#main-content" className="skip-link">
            Skip to content
          </a>
          <CinemaPreloader />
          <Navbar />
          <div id="site-content" className="flex min-h-screen flex-col">
            <div className="flex-1">{children}</div>
            <Footer />
          </div>
        </MotionRoot>
      </body>
    </html>
  );
}
