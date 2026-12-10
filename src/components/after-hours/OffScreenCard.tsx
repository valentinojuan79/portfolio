"use client";

import { Volume2, VolumeX } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { LATELY_ITEMS } from "@/data/after-hours";

type PianoKey = {
  note: string;
  freq: number;
  shortcut: string;
  isSharp: boolean;
  leftPct?: number;
};

const WHITE_KEYS: PianoKey[] = [
  { note: "C4", freq: 261.63, shortcut: "A", isSharp: false },
  { note: "D4", freq: 293.66, shortcut: "S", isSharp: false },
  { note: "E4", freq: 329.63, shortcut: "D", isSharp: false },
  { note: "F4", freq: 349.23, shortcut: "F", isSharp: false },
  { note: "G4", freq: 392.0, shortcut: "G", isSharp: false },
  { note: "A4", freq: 440.0, shortcut: "H", isSharp: false },
  { note: "B4", freq: 493.88, shortcut: "J", isSharp: false },
  { note: "C5", freq: 523.25, shortcut: "K", isSharp: false },
];

const SHARP_KEYS: PianoKey[] = [
  { note: "C#4", freq: 277.18, shortcut: "W", isSharp: true, leftPct: 12.5 },
  { note: "D#4", freq: 311.13, shortcut: "E", isSharp: true, leftPct: 25.0 },
  { note: "F#4", freq: 369.99, shortcut: "T", isSharp: true, leftPct: 50.0 },
  { note: "G#4", freq: 415.3, shortcut: "Y", isSharp: true, leftPct: 62.5 },
  { note: "A#4", freq: 466.16, shortcut: "U", isSharp: true, leftPct: 75.0 },
];

const ALL_KEYS: PianoKey[] = [...WHITE_KEYS, ...SHARP_KEYS];
const KEY_BY_SHORTCUT = new Map(
  ALL_KEYS.map((k) => [k.shortcut.toLowerCase(), k])
);

const LOFI_CHORD_NOTES = ["C4", "E4", "G4", "B4", "D4"];
const SPEAKER_DOTS = Array.from({ length: 12 }, (_, i) => i);

class LofiPianoSynth {
  private ctx: AudioContext | null = null;
  private muted = false;

  public setMuted(muted: boolean) {
    this.muted = muted;
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public playNote(freq: number, velocity = 0.24) {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1650, now);
    filter.frequency.exponentialRampToValueAtTime(520, now + 0.95);
    filter.Q.setValueAtTime(1.1, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(velocity, now + 0.014);
    gain.gain.exponentialRampToValueAtTime(velocity * 0.42, now + 0.28);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.45);

    const oscMain = ctx.createOscillator();
    oscMain.type = "triangle";
    oscMain.frequency.setValueAtTime(freq, now);

    const oscOver = ctx.createOscillator();
    oscOver.type = "sine";
    oscOver.frequency.setValueAtTime(freq * 2, now);
    oscOver.detune.setValueAtTime(3.2, now);

    const overGain = ctx.createGain();
    overGain.gain.setValueAtTime(0.14, now);
    overGain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);

    oscMain.connect(filter);
    oscOver.connect(overGain);
    overGain.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    oscMain.start(now);
    oscOver.start(now);
    oscMain.stop(now + 1.5);
    oscOver.stop(now + 1.5);
  }

  public destroy() {
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
  }
}

export default function OffScreenCard() {
  const synthRef = useRef<LofiPianoSynth | null>(null);
  const timersRef = useRef<number[]>([]);
  const [muted, setMuted] = useState(false);
  const [activeNotes, setActiveNotes] = useState<string[]>([]);
  const [lastNote, setLastNote] = useState<string>("C4");
  const [keyboardArmed, setKeyboardArmed] = useState(false);

  useEffect(() => {
    const synth = new LofiPianoSynth();
    synthRef.current = synth;
    const timers = timersRef.current;

    return () => {
      for (const id of timers) {
        window.clearTimeout(id);
      }
      timers.length = 0;
      synth.destroy();
      synthRef.current = null;
    };
  }, []);

  const triggerNote = useCallback((key: PianoKey, velocity = 0.24) => {
    synthRef.current?.playNote(key.freq, velocity);
    setLastNote(key.note);
    setActiveNotes((prev) =>
      prev.includes(key.note) ? prev : [...prev, key.note]
    );
    const id = window.setTimeout(() => {
      setActiveNotes((prev) => prev.filter((n) => n !== key.note));
    }, 250);
    timersRef.current.push(id);
  }, []);

  const handleToggleMute = () => {
    const next = !muted;
    setMuted(next);
    synthRef.current?.setMuted(next);
  };

  const handlePlayChord = () => {
    LOFI_CHORD_NOTES.forEach((noteName, idx) => {
      const key = ALL_KEYS.find((k) => k.note === noteName);
      if (!key) return;
      const id = window.setTimeout(() => {
        triggerNote(key, 0.16);
      }, idx * 72);
      timersRef.current.push(id);
    });
  };

  useEffect(() => {
    if (!keyboardArmed) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }
      const match = KEY_BY_SHORTCUT.get(e.key.toLowerCase());
      if (match) {
        e.preventDefault();
        triggerNote(match);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [keyboardArmed, triggerNote]);

  return (
    <article
      onMouseEnter={() => setKeyboardArmed(true)}
      onMouseLeave={() => setKeyboardArmed(false)}
      onFocus={() => setKeyboardArmed(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setKeyboardArmed(false);
        }
      }}
      className="flex flex-col justify-between rounded-3xl border border-black/10 bg-[#EDEAE2] p-6 text-[#111112] sm:p-8 lg:col-span-6"
    >
      <div className="flex h-full flex-col justify-between gap-8">
        {/* Top Half: Braun / Teenage Engineering Inspired Pocket Synth */}
        <div>
          {/* Clean Header separated by 1px hairline */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/10 pb-4">
            <div className="flex items-center gap-3">
              {/* Tiny industrial speaker grille dots */}
              <div
                aria-hidden="true"
                className="grid grid-cols-4 gap-[3px]"
              >
                {SPEAKER_DOTS.map((dot) => (
                  <span
                    key={dot}
                    className="h-[3px] w-[3px] rounded-full bg-[#111112]/30"
                  />
                ))}
              </div>
              <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#111112]/80 uppercase">
                POCKET SYNTH // WEB AUDIO
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="rounded-full bg-[#141413] px-3 py-1 font-mono text-[10px] font-medium tracking-[0.14em] text-[#F4F1EA] uppercase tabular-nums">
                {lastNote}
              </span>

              <button
                type="button"
                onClick={handlePlayChord}
                className="cursor-pointer rounded-full bg-[#FF3B1D] px-3.5 py-1 font-mono text-[10px] font-semibold tracking-[0.12em] text-white uppercase transition-transform duration-100 hover:brightness-105 active:scale-95"
              >
                CHORD
              </button>

              <button
                type="button"
                onClick={handleToggleMute}
                aria-label={muted ? "Unmute synth" : "Mute synth"}
                aria-pressed={muted}
                className={`inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border transition-colors ${
                  muted
                    ? "border-[#FF3B1D] bg-[#FF3B1D]/15 text-[#FF3B1D]"
                    : "border-black/15 bg-transparent text-[#111112]/60 hover:border-[#111112] hover:text-[#111112]"
                }`}
              >
                {muted ? <VolumeX size={13} /> : <Volume2 size={13} />}
              </button>
            </div>
          </div>

          {/* Tactile 1-Octave Keyboard (C4 to C5) */}
          <div className="mt-6">
            <div className="relative h-[168px] w-full select-none sm:h-[196px]">
              {/* 8 Pure-Ivory White Keys */}
              <div className="grid h-full w-full grid-cols-8 gap-1.5">
                {WHITE_KEYS.map((key) => {
                  const pressed = activeNotes.includes(key.note);
                  return (
                    <button
                      key={key.note}
                      type="button"
                      aria-label={`Play ${key.note} (keyboard ${key.shortcut})`}
                      onPointerDown={(e) => {
                        e.preventDefault();
                        triggerNote(key);
                      }}
                      className={`relative flex h-full cursor-pointer flex-col items-center justify-end rounded-b-xl rounded-t-[4px] border pb-2.5 transition-all duration-75 focus:outline-none ${
                        pressed
                          ? "translate-y-[2px] border-[#FF3B1D] bg-[#FFF0EC] text-[#FF3B1D] shadow-none"
                          : "border-black/12 bg-[#FAF8F4] text-[#111112]/55 shadow-[0_3px_0_rgba(17,17,18,0.12)] hover:bg-white"
                      }`}
                    >
                      <span className="font-mono text-[9px] font-semibold tracking-[0.04em] sm:text-[10px]">
                        {key.note}
                      </span>
                      <span className="mt-0.5 hidden font-mono text-[8px] opacity-40 sm:inline">
                        {key.shortcut}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* 5 Matte Charcoal Sharp Keys */}
              {SHARP_KEYS.map((key) => {
                const pressed = activeNotes.includes(key.note);
                return (
                  <button
                    key={key.note}
                    type="button"
                    aria-label={`Play ${key.note} (keyboard ${key.shortcut})`}
                    onPointerDown={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      triggerNote(key);
                    }}
                    style={{ left: `${key.leftPct}%` }}
                    className={`absolute top-0 z-10 flex h-[58%] w-[8.4%] -translate-x-1/2 cursor-pointer flex-col items-center justify-end rounded-b-lg rounded-t-[2px] border pb-2 transition-all duration-75 focus:outline-none ${
                      pressed
                        ? "translate-y-[2px] border-[#FF3B1D] bg-[#FF3B1D] text-white"
                        : "border-black/40 bg-[#181716] text-white/45 shadow-[0_4px_10px_rgba(0,0,0,0.22)] hover:bg-[#262524]"
                    }`}
                  >
                    <span className="hidden font-mono text-[8px] sm:inline">
                      {key.shortcut}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-3 flex items-center justify-between font-mono text-[10px] tracking-[0.11em] text-[#111112]/45 uppercase">
              <span>CLICK OR TAP KEYS · C4–C5</span>
              <span className="hidden sm:inline">KEYBOARD: A–K + W E T Y U</span>
            </div>
          </div>
        </div>

        {/* Bottom Half: LATELY — Clean 3-Row Editorial Ledger (Zero Box Clutter) */}
        <div className="border-t border-black/10 pt-6">
          <p className="mb-3 font-mono text-[11px] font-semibold tracking-[0.14em] text-[#111112]/55 uppercase">
            LATELY
          </p>

          <dl className="divide-y divide-black/10 border-t border-black/10">
            {LATELY_ITEMS.map((item) => (
              <div
                key={item.label}
                className="flex flex-col gap-1.5 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
              >
                <dt className="inline-flex shrink-0 items-center gap-2 font-mono text-[11px] tracking-[0.12em] text-[#111112]/55 uppercase">
                  <span
                    aria-hidden="true"
                    style={{ backgroundColor: item.dotColor }}
                    className="inline-block h-1.5 w-1.5 rounded-full"
                  />
                  <span>{item.label}</span>
                </dt>
                <dd className="text-sm font-medium tracking-[-0.01em] text-[#111112] sm:text-right">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </article>
  );
}
