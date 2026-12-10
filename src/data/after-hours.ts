export type FormResult = "W" | "D" | "L";

export type PitchPlayer = {
  number: number;
  shortName: string;
  fullName: string;
  role: string;
  /** Percentage from left of pitch (0–100) */
  x: number;
  /** Percentage from top of pitch (0–100; 89 = GK, 16 = ST) */
  y: number;
};

export type ChelseaMatchData = {
  source: "live" | "fallback";
  nextMatch: {
    opponent: string;
    competition: string;
    venue: "HOME" | "AWAY";
    stadium: string;
    kickoffIso: string;
  };
  standings: {
    position: number;
    points: number;
    played: number;
    seasonLabel: string;
  };
  form: FormResult[];
};

export type FerrariSession = {
  label: string;
  iso: string;
};

export type FerrariF1Data = {
  source: "live" | "fallback";
  mode: "in-season" | "off-season";
  seasonYear: number;
  headlineEvent: {
    title: string;
    circuitId: string;
    circuitName: string;
    location: string;
    targetIso: string;
    sessions: FerrariSession[];
  };
  constructors: {
    position: number;
    points: number;
    wins: number;
  };
  drivers: Array<{
    code: string;
    name: string;
    shortName: string;
    number: string;
    position: number;
    points: number;
  }>;
  tifosiNote: string;
};

export type RotationTrackConfig = {
  id: string;
  title: string;
  artist: string;
  album: string;
  url: string;
  duration: string;
  /** Optional local or custom cover image URL override */
  customCoverUrl?: string;
  /** Optional local or custom 30s audio preview URL override (prioritized over iTunes) */
  customPreviewUrl?: string;
  /** Fallback tonal sleeve gradient & dynamic ambient highlight */
  sleeveFrom: string;
  sleeveTo: string;
  labelAccent: string;
};

export type ResolvedRotationTrack = RotationTrackConfig & {
  artworkUrl: string | null;
  previewUrl: string | null;
  listenUrl: string;
};

export type LatelyEntry = {
  label: string;
  value: string;
  dotColor: string;
};

export type LocalAfterHoursAssets = {
  chelseaLogo: string | null;
  chelseaPlayer: string | null;
  ferrariLogo: string | null;
  leclerc: string | null;
  hamilton: string | null;
};

/* ============================================================================
   EDITABLE CURATED DATA — CHELSEA FC STARTING XI (4-2-3-1)
   Martínez; Palestra, Acheampong, Colwill, Chavarria; Caicedo, Enzo; Madueke, Palmer, Neto; Jackson
   ============================================================================ */

export const CHELSEA_STARTING_XI: PitchPlayer[] = [
  { number: 1, shortName: "Emi", fullName: "Emiliano Martínez", role: "Goalkeeper", x: 50, y: 89 },
  { number: 27, shortName: "Palestra", fullName: "Marco Palestra", role: "Right Back", x: 82, y: 72 },
  { number: 29, shortName: "Acheampong", fullName: "Josh Acheampong", role: "Center Back", x: 61, y: 74 },
  { number: 6, shortName: "Colwill", fullName: "Levi Colwill", role: "Center Back", x: 39, y: 74 },
  { number: 3, shortName: "Chavarria", fullName: "Pep Chavarria", role: "Left Back", x: 18, y: 72 },
  { number: 25, shortName: "Caicedo", fullName: "Moisés Caicedo", role: "Defensive Midfielder", x: 37, y: 55 },
  { number: 8, shortName: "Lavia", fullName: "Romeo Lavia", role: "Central Midfielder", x: 63, y: 55 },
  { number: 11, shortName: "Cole Palmer", fullName: "Cole Palmer", role: "Right Winger", x: 80, y: 36 },
  { number: 20, shortName: "Rogers", fullName: "Morgan Rogers", role: "Attacking Midfielder", x: 50, y: 34 },
  { number: 7, shortName: "Neto", fullName: "Pedro Neto", role: "Left Winger", x: 20, y: 36 },
  { number: 15, shortName: "Emegha", fullName: "Emmanuel Emegha", role: "Striker", x: 50, y: 16 },
];

export function getFallbackChelseaData(now = new Date()): ChelseaMatchData {
  // Always ensure an upcoming Saturday 22:00 WIB (15:00 UTC) kickoff
  const target = new Date(now.getTime());
  const daysUntilSat = (6 - target.getUTCDay() + 7) % 7 || 7;
  target.setUTCDate(target.getUTCDate() + daysUntilSat);
  target.setUTCHours(15, 0, 0, 0);

  return {
    source: "fallback",
    nextMatch: {
      opponent: "Manchester City",
      competition: "Premier League R16",
      venue: "AWAY",
      stadium: "Etihad Stadium, Manchester",
      kickoffIso: target.toISOString(),
    },
    standings: {
      position: 4,
      points: 31,
      played: 16,
      seasonLabel: "2026/27",
    },
    form: ["W", "D", "W", "L", "W"],
  };
}

/* ============================================================================
   EDITABLE CURATED DATA — SCUDERIA FERRARI F1 FALLBACK & CIRCUIT OUTLINES
   ============================================================================ */

export function getFallbackFerrariData(now = new Date()): FerrariF1Data {
  const year = now.getUTCFullYear();
  const nextYear = year + 1;
  // Target next season Round 1 in Melbourne (early March)
  const opener = new Date(Date.UTC(nextYear, 2, 8, 4, 0, 0));
  const quali = new Date(Date.UTC(nextYear, 2, 7, 5, 0, 0));

  return {
    source: "fallback",
    mode: "off-season",
    seasonYear: year,
    headlineEvent: {
      title: `${nextYear} Australian GP`,
      circuitId: "albert_park",
      circuitName: "Albert Park Circuit",
      location: "Melbourne, Australia",
      targetIso: opener.toISOString(),
      sessions: [
        { label: "QUALI", iso: quali.toISOString() },
        { label: "LIGHTS OUT", iso: opener.toISOString() },
      ],
    },
    constructors: {
      position: 2,
      points: 548,
      wins: 5,
    },
    drivers: [
      {
        code: "LEC",
        name: "Charles Leclerc",
        shortName: "C. LECLERC",
        number: "16",
        position: 3,
        points: 262,
      },
      {
        code: "HAM",
        name: "Lewis Hamilton",
        shortName: "L. HAMILTON",
        number: "44",
        position: 5,
        points: 286,
      },
    ],
    tifosiNote: "NEXT YEAR™",
  };
}

export const CIRCUIT_SVG_PATHS: Record<string, string> = {
  albert_park:
    "M 34 76 L 96 76 C 110 76 116 68 124 62 L 154 62 C 166 62 174 52 184 44 L 222 44 C 234 44 236 58 226 66 L 204 82 C 194 90 176 92 162 88 L 128 84 L 84 92 C 56 96 28 90 26 80 C 25 77 29 76 34 76 Z",
  monza:
    "M 30 82 L 176 82 C 194 82 214 78 228 66 C 238 56 232 40 218 42 L 182 48 C 166 50 154 44 146 32 C 138 20 120 18 106 24 L 58 46 C 46 52 44 64 36 70 C 26 76 24 82 30 82 Z",
  bahrain:
    "M 34 84 L 182 84 C 198 84 210 74 206 62 C 202 52 188 52 174 58 L 146 66 C 132 70 124 58 134 48 L 170 30 C 182 24 176 16 160 18 L 88 28 C 72 30 66 42 74 52 L 96 64 C 102 68 96 76 84 74 L 42 66 C 28 64 24 84 34 84 Z",
  suzuka:
    "M 34 78 C 44 64 62 60 78 66 L 118 76 C 134 80 144 68 152 54 C 162 36 184 26 206 28 C 226 30 234 48 222 60 C 208 74 186 70 170 60 L 128 42 C 110 34 92 38 74 44 L 42 54 C 26 60 24 86 34 78 Z",
  monaco:
    "M 32 78 L 86 72 C 102 70 112 58 118 44 C 124 30 144 22 166 26 L 214 36 C 230 40 234 56 220 66 L 186 78 C 168 84 150 76 136 82 L 94 90 C 66 94 24 88 32 78 Z",
  silverstone:
    "M 36 72 L 92 42 C 106 34 122 36 134 46 L 154 28 C 168 16 196 20 212 34 L 228 52 C 236 62 224 76 208 74 L 166 70 C 150 68 140 84 122 88 L 62 90 C 38 90 24 80 36 72 Z",
  spa:
    "M 32 82 L 72 44 C 86 30 108 24 134 26 L 208 32 C 228 34 234 50 220 60 L 180 74 C 162 80 144 66 124 72 L 74 88 C 50 94 24 90 32 82 Z",
  yas_marina:
    "M 36 82 L 162 82 C 180 82 192 70 202 58 L 224 44 C 236 36 228 22 212 24 L 152 34 C 136 36 128 48 112 46 L 62 36 C 42 32 28 46 34 62 L 36 82 Z",
};

export function getCircuitPath(circuitId: string): string {
  return CIRCUIT_SVG_PATHS[circuitId] ?? CIRCUIT_SVG_PATHS.albert_park;
}

/* ============================================================================
   EDITABLE CURATED DATA — ON ROTATION PLAYLIST (EXACTLY 9 TRACKS)
   ============================================================================ */

export const ON_ROTATION_TRACKS: RotationTrackConfig[] = [
  {
    id: "o-holy-night",
    title: "O Holy Night",
    artist: "Josh Groban",
    album: "Noël",
    url: "https://open.spotify.com/search/O%20Holy%20Night%20Josh%20Groban",
    duration: "4:15",
    sleeveFrom: "#1E3A5F",
    sleeveTo: "#0B192C",
    labelAccent: "#2563EB",
  },
  {
    id: "merry-christmas-please-dont-call",
    title: "Merry Christmas Please Don't Call",
    artist: "Bleachers",
    album: "Single",
    url: "https://open.spotify.com/search/Merry%20Christmas%20Please%20Dont%20Call%20Bleachers",
    duration: "3:50",
    sleeveFrom: "#7F1D1D",
    sleeveTo: "#2B0909",
    labelAccent: "#DC2626",
  },
  {
    id: "the-cure",
    title: "the cure",
    artist: "Olivia Rodrigo",
    album: "you seem pretty sad for a girl so in love",
    url: "https://open.spotify.com/search/The%20Cure%20Olivia%20Rodrigo",
    duration: "3:18",
    sleeveFrom: "#6D28D9",
    sleeveTo: "#2E1065",
    labelAccent: "#7C3AED",
  },
  {
    id: "whats-wrong-with-me",
    title: "what's wrong with me",
    artist: "Olivia Rodrigo ft. Robert Smith",
    album: "you seem pretty sad for a girl so in love",
    url: "https://open.spotify.com/search/Whats%20Wrong%20With%20Me%20Olivia%20Rodrigo",
    duration: "3:34",
    sleeveFrom: "#581C87",
    sleeveTo: "#1E0B36",
    labelAccent: "#9333EA",
  },
  {
    id: "cigarette-smoke",
    title: "cigarette smoke",
    artist: "Olivia Rodrigo",
    album: "you seem pretty sad for a girl so in love",
    url: "https://open.spotify.com/search/Cigarette%20Smoke%20Olivia%20Rodrigo",
    duration: "3:12",
    sleeveFrom: "#4C1D95",
    sleeveTo: "#1C1030",
    labelAccent: "#8B5CF6",
  },
  {
    id: "maggots-for-brains",
    title: "maggots for brains",
    artist: "Olivia Rodrigo",
    album: "you seem pretty sad for a girl so in love",
    url: "https://open.spotify.com/search/Maggots%20for%20Brains%20Olivia%20Rodrigo",
    duration: "3:42",
    sleeveFrom: "#701A75",
    sleeveTo: "#2A0A2E",
    labelAccent: "#C026D3",
  },
  {
    id: "coming-up-roses",
    title: "Coming Up Roses",
    artist: "Harry Styles",
    album: "Kiss All The Time. Disco, Occasionally",
    url: "https://open.spotify.com/search/Coming%20Up%20Roses%20Harry%20Styles",
    duration: "3:28",
    sleeveFrom: "#BE185D",
    sleeveTo: "#500724",
    labelAccent: "#E11D48",
  },
  {
    id: "unkiss-me",
    title: "Unkiss Me",
    artist: "Maroon 5",
    album: "V",
    url: "https://open.spotify.com/search/Unkiss%20Me%20Maroon%205",
    duration: "3:58",
    sleeveFrom: "#EA580C",
    sleeveTo: "#7C2D12",
    labelAccent: "#EA580C",
  },
  {
    id: "surrender",
    title: "Surrender",
    artist: "Cheap Trick",
    album: "Heaven Tonight",
    url: "https://open.spotify.com/search/Surrender%20Cheap%20Trick",
    duration: "4:13",
    sleeveFrom: "#B45309",
    sleeveTo: "#451A03",
    labelAccent: "#D97706",
  },
];

/* ============================================================================
   EDITABLE CURATED DATA — LATELY LEDGER
   ============================================================================ */

export const LATELY_ITEMS: LatelyEntry[] = [
  {
    label: "PLAYING",
    value: "F1 Manager · Story of Seasons",
    dotColor: "#2563EB",
  },
  {
    label: "UNWINDING",
    value: "Digital piano & casual billiards",
    dotColor: "#FF5733",
  },
  {
    label: "LATE-NIGHT FUEL",
    value: "Hot ginger tea + cold tumbler water",
    dotColor: "#10B981",
  },
];
