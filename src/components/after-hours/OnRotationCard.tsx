"use client";

import { ArrowUpRight, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { ResolvedRotationTrack } from "@/data/after-hours";

function formatSeconds(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

function AlbumThumb({
  track,
  sizeClass,
  radiusClass = "rounded-md",
}: {
  track: ResolvedRotationTrack;
  sizeClass: string;
  radiusClass?: string;
}) {
  const [failed, setFailed] = useState(false);
  const showArtwork = Boolean(track.artworkUrl && !failed);

  if (showArtwork) {
    return (
      <div
        className={`relative shrink-0 overflow-hidden border border-black/10 bg-black/5 ${radiusClass} ${sizeClass}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={track.artworkUrl!}
          alt={`${track.title} by ${track.artist} cover art`}
          onError={() => setFailed(true)}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      style={{
        background: `linear-gradient(135deg, ${track.sleeveFrom}, ${track.sleeveTo})`,
      }}
      className={`relative flex shrink-0 items-center justify-center overflow-hidden border border-black/10 ${radiusClass} ${sizeClass}`}
    >
      <div className="flex h-[58%] w-[58%] items-center justify-center rounded-full border border-white/25 bg-[#111112]">
        <span
          style={{ backgroundColor: track.labelAccent }}
          className="h-[44%] w-[44%] rounded-full opacity-90"
        />
      </div>
    </div>
  );
}

export default function OnRotationCard({
  tracks,
}: {
  tracks: ResolvedRotationTrack[];
}) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [activeId, setActiveId] = useState<string>(tracks[0]?.id ?? "");
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(30);

  const activeTrack = tracks.find((t) => t.id === activeId) ?? tracks[0];

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = "";
        audioRef.current = null;
      }
    };
  }, []);

  const ensureAudio = () => {
    if (!audioRef.current) {
      const audio = new Audio();
      audio.preload = "none";
      audio.addEventListener("timeupdate", () => {
        setCurrentTime(audio.currentTime);
      });
      audio.addEventListener("loadedmetadata", () => {
        if (Number.isFinite(audio.duration) && audio.duration > 0) {
          setDuration(audio.duration);
        }
      });
      audio.addEventListener("ended", () => {
        setIsPlaying(false);
        setCurrentTime(0);
      });
      audio.addEventListener("error", () => {
        setIsPlaying(false);
      });
      audioRef.current = audio;
    }
    return audioRef.current;
  };

  const playTrack = (track: ResolvedRotationTrack) => {
    setActiveId(track.id);
    if (!track.previewUrl) {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      setIsPlaying(false);
      setCurrentTime(0);
      return;
    }

    const audio = ensureAudio();
    if (audio.src !== track.previewUrl) {
      audio.src = track.previewUrl;
      setCurrentTime(0);
      setDuration(30);
    }

    void audio
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => setIsPlaying(false));
  };

  const handleTogglePlay = () => {
    if (!activeTrack) return;
    if (isPlaying) {
      audioRef.current?.pause();
      setIsPlaying(false);
    } else {
      playTrack(activeTrack);
    }
  };

  const handleRowSelect = (track: ResolvedRotationTrack) => {
    if (track.id === activeId && isPlaying) {
      audioRef.current?.pause();
      setIsPlaying(false);
      return;
    }
    playTrack(track);
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const audio = audioRef.current;
    if (!audio || !activeTrack?.previewUrl || !duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(
      0,
      Math.min(1, (e.clientX - rect.left) / Math.max(1, rect.width))
    );
    audio.currentTime = ratio * duration;
    setCurrentTime(audio.currentTime);
  };

  const progressPct =
    duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;
  const trackCountLabel = String(tracks.length).padStart(2, "0");

  if (!activeTrack) return null;

  return (
    <article className="flex flex-col justify-between rounded-3xl border border-black/10 bg-[#FDFCF9] p-6 text-[#111112] sm:p-8 lg:col-span-6">
      <div className="flex h-full flex-col justify-between gap-6">
        {/* Clean Header separated by 1px hairline */}
        <div className="flex items-baseline justify-between gap-3 border-b border-black/10 pb-4">
          <h2 className="font-mono text-xs font-semibold tracking-[0.14em] text-[#111112] uppercase">
            ON ROTATION
          </h2>
          <span className="font-mono text-[11px] tracking-[0.12em] text-[#111112]/50 uppercase">
            {trackCountLabel} TRACKS
          </span>
        </div>

        {/* Now-Playing Stage — Clean Horizontal Split directly on card surface */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-6">
          {/* Square Real Album Cover + Subtle Peeking Dark Vinyl Disc */}
          <div className="relative flex shrink-0 items-center self-start pr-9 sm:self-center sm:pr-10">
            <div
              aria-hidden="true"
              className={`absolute left-12 flex h-[88px] w-[88px] items-center justify-center rounded-full border border-black/30 bg-[#151516] shadow-sm transition-transform duration-500 sm:left-14 sm:h-[98px] sm:w-[98px] ${
                isPlaying
                  ? "translate-x-2 animate-[spin_5s_linear_infinite]"
                  : "translate-x-0"
              }`}
            >
              <span className="absolute inset-2 rounded-full border border-white/10" />
              <span className="absolute inset-4 rounded-full border border-white/10" />
              <span
                style={{ backgroundColor: activeTrack.labelAccent }}
                className="h-6 w-6 rounded-full border-2 border-black/40"
              />
              <span className="absolute h-1.5 w-1.5 rounded-full bg-[#FDFCF9]" />
            </div>

            <div className="relative z-10">
              <AlbumThumb
                key={activeTrack.id}
                track={activeTrack}
                sizeClass="h-[96px] w-[96px] sm:h-[108px] sm:w-[108px]"
                radiusClass="rounded-xl"
              />
            </div>
          </div>

          {/* Track Metadata + Crisp Dark-Ink Play/Pause + Razor-Thin Progress Bar */}
          <div className="flex min-w-0 flex-1 flex-col justify-between gap-3.5">
            <div>
              <h3 className="truncate text-xl font-semibold tracking-[-0.02em] text-[#111112]">
                {activeTrack.title}
              </h3>
              <p className="mt-0.5 truncate text-sm text-[#111112]/65">
                {activeTrack.artist}
              </p>
              <p className="mt-1 truncate font-mono text-[10px] tracking-[0.06em] text-[#111112]/45 uppercase">
                {activeTrack.album}
              </p>
            </div>

            <div className="flex items-center gap-3.5">
              {activeTrack.previewUrl ? (
                <button
                  type="button"
                  onClick={handleTogglePlay}
                  aria-label={
                    isPlaying
                      ? `Pause ${activeTrack.title}`
                      : `Play preview of ${activeTrack.title}`
                  }
                  className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#111112] text-[#FDFCF9] transition-transform duration-150 hover:scale-105 active:scale-95"
                >
                  {isPlaying ? (
                    <Pause size={14} fill="currentColor" strokeWidth={2} />
                  ) : (
                    <Play
                      size={14}
                      fill="currentColor"
                      strokeWidth={2}
                      className="translate-x-[1px]"
                    />
                  )}
                </button>
              ) : (
                <span className="shrink-0 font-mono text-[10px] tracking-[0.12em] text-[#111112]/45 uppercase">
                  NO PREVIEW
                </span>
              )}

              <div className="flex flex-1 flex-col gap-1.5">
                <div
                  role="progressbar"
                  aria-valuenow={Math.round(progressPct)}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  onClick={handleSeek}
                  className={`h-[2px] w-full overflow-hidden rounded-full bg-black/10 ${
                    activeTrack.previewUrl ? "cursor-pointer" : "cursor-default"
                  }`}
                >
                  <div
                    style={{ width: `${progressPct}%` }}
                    className="h-full bg-[#111112] transition-[width] duration-150"
                  />
                </div>
                <div className="flex items-center justify-between font-mono text-[10px] tabular-nums text-[#111112]/45">
                  <span>{formatSeconds(currentTime)}</span>
                  <span>
                    {isPlaying && activeTrack.previewUrl
                      ? formatSeconds(duration)
                      : activeTrack.duration}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 9-Track Editorial Index */}
        <ul className="border-t border-black/10">
          {tracks.map((track, idx) => {
            const isSelected = track.id === activeTrack.id;
            const rowPlaying = isSelected && isPlaying;
            return (
              <li
                key={track.id}
                className="border-b border-black/[0.07] last:border-b-0"
              >
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => handleRowSelect(track)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handleRowSelect(track);
                    }
                  }}
                  className={`group flex cursor-pointer items-center justify-between gap-3 py-2.5 transition-colors duration-150 ${
                    isSelected
                      ? "bg-black/[0.03]"
                      : "hover:bg-black/[0.02]"
                  } -mx-2 rounded-lg px-2`}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="w-4 shrink-0 font-mono text-[10px] tabular-nums text-[#111112]/40">
                      {String(idx + 1).padStart(2, "0")}
                    </span>

                    <AlbumThumb
                      track={track}
                      sizeClass="h-9 w-9"
                      radiusClass="rounded-md"
                    />

                    <div className="min-w-0">
                      <p className="truncate text-[13px] font-medium tracking-[-0.01em] text-[#111112]">
                        {track.title}
                      </p>
                      <p className="truncate text-[11px] text-[#111112]/55">
                        {track.artist}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-3">
                    <span className="hidden max-w-[155px] truncate font-mono text-[10px] text-[#111112]/40 sm:inline">
                      {track.album}
                    </span>

                    <div
                      aria-hidden="true"
                      className={`flex h-3 items-end gap-[2px] ${
                        rowPlaying ? "eq-active" : ""
                      }`}
                    >
                      <span
                        className={`eq-bar eq-bar-1 h-full w-[2px] rounded-full ${
                          isSelected ? "bg-[#111112]" : "bg-black/20"
                        }`}
                      />
                      <span
                        className={`eq-bar eq-bar-2 h-full w-[2px] rounded-full ${
                          isSelected ? "bg-[#111112]" : "bg-black/20"
                        }`}
                      />
                      <span
                        className={`eq-bar eq-bar-3 h-full w-[2px] rounded-full ${
                          isSelected ? "bg-[#111112]" : "bg-black/20"
                        }`}
                      />
                    </div>

                    <a
                      href={track.listenUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${track.title} by ${track.artist}`}
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex h-6 w-6 items-center justify-center text-[#111112]/45 transition-all duration-150 hover:translate-x-0.5 hover:-translate-y-0.5 hover:text-[#111112]"
                    >
                      <ArrowUpRight size={14} strokeWidth={1.8} />
                    </a>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </article>
  );
}
