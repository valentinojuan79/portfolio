import Footer from "@/components/Footer";
import MobileNav from "@/components/MobileNav";
import Sidebar from "@/components/Sidebar";
import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
});

export const metadata: Metadata = {
  title: "Valentino Juan | Full-Stack Software Engineer",
  description: "Portfolio website of Valentino Juan",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
  <html
    lang="en"
    className={`${inter.variable} ${spaceGrotesk.variable} dark h-full antialiased`}
  >
    <body className="min-h-full bg-background text-foreground">
      <Sidebar />
      <MobileNav />

      <div className="min-h-screen lg:pl-24">
        {children}
        <Footer />
      </div>
    </body>
  </html>
);
}