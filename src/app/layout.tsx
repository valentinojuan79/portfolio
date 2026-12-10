import type { Metadata } from "next";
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

export const metadata: Metadata = {
  title: "VALENTINO JUAN — Full-Stack Software Engineer",
  description:
    "Cinema Obsidian portfolio of Valentino Juan — Full-Stack Software Engineer based in Yogyakarta, Indonesia.",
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
