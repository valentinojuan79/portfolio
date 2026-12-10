import type { Metadata } from "next";
import {
  AfterHoursFooter,
  AfterHoursTopBar,
} from "@/components/after-hours/AfterHoursChrome";
import ChelseaCard from "@/components/after-hours/ChelseaCard";
import FerrariCard from "@/components/after-hours/FerrariCard";
import OffScreenCard from "@/components/after-hours/OffScreenCard";
import OnRotationCard from "@/components/after-hours/OnRotationCard";
import { MaskedLine } from "@/components/MotionPrimitives";
import {
  getChelseaData,
  getFerrariF1Data,
  getLocalAfterHoursAssets,
  getRotationTracks,
} from "@/lib/after-hours-api";

export const metadata: Metadata = {
  title: "After Hours",
  description:
    "Off the clock — Chelsea FC, Scuderia Ferrari, 9 tracks on repeat, a playable pocket synth, and what keeps me busy once the code editor is closed.",
  alternates: {
    canonical: "/after-hours",
  },
  openGraph: {
    title: "After Hours — Valentino Juan",
    description:
      "Off the clock — Chelsea FC, Scuderia Ferrari, 9 tracks on repeat, a playable pocket synth, and what keeps me busy once the code editor is closed.",
    url: "/after-hours",
  },
};

export default async function AfterHoursPage() {
  const [chelseaData, ferrariData, rotationTracks] = await Promise.all([
    getChelseaData(),
    getFerrariF1Data(),
    getRotationTracks(),
  ]);
  const localAssets = getLocalAfterHoursAssets();

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#F5F2EB] text-[#111112] selection:bg-[#FF3B1D] selection:text-white">
      {/* Sticky Floating Frosted Top Pill Bar — exact max-w-[1440px] site alignment */}
      <AfterHoursTopBar />

      <main id="main-content" className="relative z-10">
        {/* Daylight Editorial Magazine Header — exact max-w-[1440px] px-5 sm:px-8 lg:px-10 */}
        <header className="mx-auto w-full max-w-[1440px] px-5 pt-16 pb-10 sm:px-8 md:pt-24 md:pb-12 lg:px-10">
          <div className="border-b border-black/10 pb-8 sm:pb-10">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.15em] text-[#FF3B1D] uppercase">
              <span aria-hidden="true">✦</span>
              <span>OFF THE CLOCK</span>
            </p>

            <div className="mt-4 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
              <h1 className="font-display text-[clamp(3.6rem,9.5vw,8.5rem)] leading-[0.95] tracking-[-0.01em] text-[#111112] uppercase">
                <MaskedLine>AFTER HOURS</MaskedLine>
              </h1>

              <p className="max-w-md text-sm leading-relaxed text-[#111112]/65 sm:text-base lg:pb-2">
                Football, motorsport, music on repeat, and what keeps me busy
                when the code editor is closed.
              </p>
            </div>
          </div>
        </header>

        {/* 12-Column Editorial Spread Grid — exact max-w-[1440px] px-5 sm:px-8 lg:px-10 */}
        <section
          aria-label="After hours personal bento grid"
          className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-6 px-5 pb-16 sm:px-8 lg:grid-cols-12 lg:px-10"
        >
          {/* Row 1: Chelsea FC Editorial Poster (7 cols) + Scuderia Ferrari Press-Kit Poster (5 cols) */}
          <ChelseaCard
            data={chelseaData}
            logoSrc={localAssets.chelseaLogo}
            playerSrc={localAssets.chelseaPlayer}
          />
          <FerrariCard
            data={ferrariData}
            logoSrc={localAssets.ferrariLogo}
            leclercSrc={localAssets.leclerc}
            hamiltonSrc={localAssets.hamilton}
          />

          {/* Row 2: 9-Track Editorial Hi-Fi Deck (6 cols) + Industrial Pocket Synth & Lately (6 cols) */}
          <OnRotationCard tracks={rotationTracks} />
          <OffScreenCard />
        </section>

        {/* Relaxed Personal Footer — exact max-w-[1440px] site alignment */}
        <AfterHoursFooter />
      </main>
    </div>
  );
}
