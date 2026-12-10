import { Chakra_Petch, Outfit, Titillium_Web } from "next/font/google";
import type { ReactNode } from "react";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
  variable: "--font-pl",
  display: "swap",
});

const chakraPetch = Chakra_Petch({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-f1-display",
  display: "swap",
});

const titilliumWeb = Titillium_Web({
  subsets: ["latin"],
  weight: ["600", "700", "900"],
  variable: "--font-f1-body",
  display: "swap",
});

export default function AfterHoursLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div
      className={`${outfit.variable} ${chakraPetch.variable} ${titilliumWeb.variable}`}
    >
      {children}
    </div>
  );
}
