import fs from "node:fs";
import path from "node:path";
import {
  ON_ROTATION_TRACKS,
  getFallbackChelseaData,
  getFallbackFerrariData,
  type ChelseaMatchData,
  type FerrariF1Data,
  type FormResult,
  type LocalAfterHoursAssets,
  type ResolvedRotationTrack,
} from "@/data/after-hours";

const SPORTS_REVALIDATE = 3600;
const ITUNES_REVALIDATE = 86400;
const FETCH_TIMEOUT_MS = 4500;

async function fetchJsonWithTimeout<T>(
  url: string,
  opts?: { headers?: Record<string, string>; revalidate?: number }
): Promise<T | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      headers: opts?.headers,
      signal: controller.signal,
      next: { revalidate: opts?.revalidate ?? SPORTS_REVALIDATE },
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

/* ============================================================================
   LOCAL PUBLIC ASSET DETECTION (/public/after-hours/*.png)
   Returns null when files haven't been dropped in yet (zero browser 404 spam),
   and activates automatically the moment you place them in /public/after-hours/.
   ============================================================================ */

function resolvePublicAsset(filename: string): string | null {
  try {
    const absPath = path.join(
      process.cwd(),
      "public",
      "after-hours",
      filename
    );
    return fs.existsSync(absPath) ? `/after-hours/${filename}` : null;
  } catch {
    return null;
  }
}

export function getLocalAfterHoursAssets(): LocalAfterHoursAssets {
  return {
    chelseaLogo: resolvePublicAsset("chelsea-logo.png"),
    chelseaPlayer: resolvePublicAsset("chelsea-player.png"),
    ferrariLogo: resolvePublicAsset("ferrari-logo.png"),
    leclerc: resolvePublicAsset("leclerc.png"),
    hamilton: resolvePublicAsset("hamilton.png"),
  };
}

/* ============================================================================
   CHELSEA FC — football-data.org (Team ID 61) + Graceful Fallback
   ============================================================================ */

type FootballDataMatchesResp = {
  matches?: Array<{
    utcDate?: string;
    venue?: string | null;
    competition?: { name?: string };
    homeTeam?: { id?: number; shortName?: string; name?: string };
    awayTeam?: { id?: number; shortName?: string; name?: string };
    score?: { winner?: "HOME_TEAM" | "AWAY_TEAM" | "DRAW" | null };
  }>;
};

type FootballDataStandingsResp = {
  season?: { startDate?: string; endDate?: string };
  standings?: Array<{
    type?: string;
    table?: Array<{
      position?: number;
      points?: number;
      playedGames?: number;
      team?: { id?: number };
    }>;
  }>;
};

export async function getChelseaData(): Promise<ChelseaMatchData> {
  const fallback = getFallbackChelseaData();
  const apiKey = process.env.FOOTBALL_DATA_API_KEY;
  if (!apiKey) {
    return fallback;
  }

  try {
    const headers = { "X-Auth-Token": apiKey };

    const [scheduledRes, finishedRes, standingsRes] = await Promise.all([
      fetchJsonWithTimeout<FootballDataMatchesResp>(
        "https://api.football-data.org/v4/teams/61/matches?status=SCHEDULED&limit=1",
        { headers }
      ),
      fetchJsonWithTimeout<FootballDataMatchesResp>(
        "https://api.football-data.org/v4/teams/61/matches?status=FINISHED&limit=5",
        { headers }
      ),
      fetchJsonWithTimeout<FootballDataStandingsResp>(
        "https://api.football-data.org/v4/competitions/PL/standings",
        { headers }
      ),
    ]);

    const next = scheduledRes?.matches?.[0];
    const nowMs = Date.now();
    let nextMatch = fallback.nextMatch;

    if (next?.utcDate && new Date(next.utcDate).getTime() > nowMs) {
      const isHome = next.homeTeam?.id === 61;
      const opponent = isHome
        ? next.awayTeam?.shortName ||
          next.awayTeam?.name ||
          fallback.nextMatch.opponent
        : next.homeTeam?.shortName ||
          next.homeTeam?.name ||
          fallback.nextMatch.opponent;
      const stadium =
        next.venue ||
        (isHome ? "Stamford Bridge" : `${opponent} Stadium`);

      nextMatch = {
        opponent,
        competition: next.competition?.name || "Premier League",
        venue: isHome ? "HOME" : "AWAY",
        stadium,
        kickoffIso: next.utcDate,
      };
    }

    const totalTable = standingsRes?.standings?.find(
      (s) => s.type === "TOTAL"
    )?.table;
    const chelseaRow = totalTable?.find((row) => row.team?.id === 61);
    const startYr = standingsRes?.season?.startDate?.slice(0, 4);
    const endYr = standingsRes?.season?.endDate?.slice(2, 4);

    const standings =
      chelseaRow && typeof chelseaRow.position === "number"
        ? {
            position: chelseaRow.position,
            points: chelseaRow.points ?? fallback.standings.points,
            played: chelseaRow.playedGames ?? fallback.standings.played,
            seasonLabel:
              startYr && endYr
                ? `${startYr}/${endYr}`
                : fallback.standings.seasonLabel,
          }
        : fallback.standings;

    const formMatches = finishedRes?.matches?.slice(-5) ?? [];
    const parsedForm: FormResult[] = formMatches.map((m) => {
      const isHome = m.homeTeam?.id === 61;
      const winner = m.score?.winner;
      if (winner === "DRAW") return "D";
      if (
        (isHome && winner === "HOME_TEAM") ||
        (!isHome && winner === "AWAY_TEAM")
      ) {
        return "W";
      }
      return "L";
    });

    return {
      source: "live",
      nextMatch,
      standings,
      form: parsedForm.length === 5 ? parsedForm : fallback.form,
    };
  } catch {
    return fallback;
  }
}

/* ============================================================================
   SCUDERIA FERRARI F1 — Jolpica Ergast API + Automatic Off-Season Mode
   ============================================================================ */

type JolpicaRace = {
  season?: string;
  raceName?: string;
  date?: string;
  time?: string;
  Qualifying?: { date?: string; time?: string };
  Circuit?: {
    circuitId?: string;
    circuitName?: string;
    Location?: { locality?: string; country?: string };
  };
};

type JolpicaScheduleResp = {
  MRData?: {
    RaceTable?: {
      season?: string;
      Races?: JolpicaRace[];
    };
  };
};

type JolpicaConstructorStandingsResp = {
  MRData?: {
    StandingsTable?: {
      StandingsLists?: Array<{
        season?: string;
        ConstructorStandings?: Array<{
          position?: string;
          points?: string;
          wins?: string;
          Constructor?: { constructorId?: string };
        }>;
      }>;
    };
  };
};

type JolpicaDriverStandingsResp = {
  MRData?: {
    StandingsTable?: {
      StandingsLists?: Array<{
        DriverStandings?: Array<{
          position?: string;
          points?: string;
          Driver?: {
            code?: string;
            givenName?: string;
            familyName?: string;
            permanentNumber?: string;
          };
          Constructors?: Array<{ constructorId?: string }>;
        }>;
      }>;
    };
  };
};

function toIso(date?: string, time?: string): string | null {
  if (!date) return null;
  const cleanTime = time
    ? time.endsWith("Z")
      ? time
      : `${time}Z`
    : "12:00:00Z";
  const parsed = new Date(`${date}T${cleanTime}`);
  return Number.isNaN(parsed.getTime()) ? null : parsed.toISOString();
}

export async function getFerrariF1Data(): Promise<FerrariF1Data> {
  const fallback = getFallbackFerrariData();

  try {
    const [scheduleRes, constructorRes, driverRes] = await Promise.all([
      fetchJsonWithTimeout<JolpicaScheduleResp>(
        "https://api.jolpi.ca/ergast/f1/current.json"
      ),
      fetchJsonWithTimeout<JolpicaConstructorStandingsResp>(
        "https://api.jolpi.ca/ergast/f1/current/constructorStandings.json"
      ),
      fetchJsonWithTimeout<JolpicaDriverStandingsResp>(
        "https://api.jolpi.ca/ergast/f1/current/driverStandings.json"
      ),
    ]);

    if (!scheduleRes && !constructorRes && !driverRes) {
      return fallback;
    }

    const nowMs = Date.now();
    const races = scheduleRes?.MRData?.RaceTable?.Races ?? [];
    const seasonYear = Number(
      scheduleRes?.MRData?.RaceTable?.season ||
        constructorRes?.MRData?.StandingsTable?.StandingsLists?.[0]?.season ||
        fallback.seasonYear
    );

    const upcomingRace = races.find((race) => {
      const iso = toIso(race.date, race.time);
      return iso !== null && new Date(iso).getTime() > nowMs;
    });

    const constructorList =
      constructorRes?.MRData?.StandingsTable?.StandingsLists?.[0]
        ?.ConstructorStandings ?? [];
    const ferrariConstructor = constructorList.find(
      (c) => c.Constructor?.constructorId === "ferrari"
    );

    const constructors = ferrariConstructor
      ? {
          position:
            Number(ferrariConstructor.position) ||
            fallback.constructors.position,
          points:
            Number(ferrariConstructor.points) || fallback.constructors.points,
          wins: Number(ferrariConstructor.wins) || 0,
        }
      : fallback.constructors;

    const driverList =
      driverRes?.MRData?.StandingsTable?.StandingsLists?.[0]?.DriverStandings ??
      [];
    const ferrariDrivers = driverList
      .filter((d) =>
        d.Constructors?.some((c) => c.constructorId === "ferrari")
      )
      .slice(0, 2)
      .map((d) => {
        const given = d.Driver?.givenName || "";
        const family = d.Driver?.familyName || "";
        return {
          code:
            d.Driver?.code ||
            family.slice(0, 3).toUpperCase() ||
            "FER",
          name: `${given} ${family}`.trim(),
          shortName: given
            ? `${given[0].toUpperCase()}. ${family.toUpperCase()}`
            : family.toUpperCase(),
          number: d.Driver?.permanentNumber || "—",
          position: Number(d.position) || 0,
          points: Number(d.points) || 0,
        };
      });

    if (upcomingRace) {
      const raceIso =
        toIso(upcomingRace.date, upcomingRace.time) ??
        fallback.headlineEvent.targetIso;
      const qualiIso = toIso(
        upcomingRace.Qualifying?.date,
        upcomingRace.Qualifying?.time
      );
      const loc = upcomingRace.Circuit?.Location;

      return {
        source: "live",
        mode: "in-season",
        seasonYear,
        headlineEvent: {
          title: upcomingRace.raceName || "Next Grand Prix",
          circuitId: upcomingRace.Circuit?.circuitId || "monza",
          circuitName: upcomingRace.Circuit?.circuitName || "Grand Prix Circuit",
          location: loc
            ? [loc.locality, loc.country].filter(Boolean).join(", ")
            : "Formula 1",
          targetIso: raceIso,
          sessions: [
            ...(qualiIso ? [{ label: "QUALI", iso: qualiIso }] : []),
            { label: "RACE", iso: raceIso },
          ],
        },
        constructors,
        drivers: ferrariDrivers.length > 0 ? ferrariDrivers : fallback.drivers,
        tifosiNote: "NEXT YEAR™ OPTIMISM: 100%",
      };
    }

    const nextSeasonYear = Math.max(
      seasonYear + 1,
      new Date().getUTCFullYear() + 1
    );
    const nextScheduleRes = await fetchJsonWithTimeout<JolpicaScheduleResp>(
      `https://api.jolpi.ca/ergast/f1/${nextSeasonYear}.json`
    );
    const round1 = nextScheduleRes?.MRData?.RaceTable?.Races?.[0];
    const round1Iso = toIso(round1?.date, round1?.time);

    if (round1 && round1Iso && new Date(round1Iso).getTime() > nowMs) {
      const qualiIso = toIso(round1.Qualifying?.date, round1.Qualifying?.time);
      const loc = round1.Circuit?.Location;
      return {
        source: "live",
        mode: "off-season",
        seasonYear,
        headlineEvent: {
          title: `${nextSeasonYear} ${round1.raceName || "Season Opener"}`,
          circuitId: round1.Circuit?.circuitId || "albert_park",
          circuitName: round1.Circuit?.circuitName || "Round 1 Circuit",
          location: loc
            ? [loc.locality, loc.country].filter(Boolean).join(", ")
            : `${nextSeasonYear} Calendar`,
          targetIso: round1Iso,
          sessions: [
            ...(qualiIso ? [{ label: "QUALI", iso: qualiIso }] : []),
            { label: "ROUND 1", iso: round1Iso },
          ],
        },
        constructors,
        drivers: ferrariDrivers.length > 0 ? ferrariDrivers : fallback.drivers,
        tifosiNote: "NEXT YEAR™ OPTIMISM: 100%",
      };
    }

    return {
      ...fallback,
      source: "live",
      mode: "off-season",
      seasonYear,
      constructors,
      drivers: ferrariDrivers.length > 0 ? ferrariDrivers : fallback.drivers,
    };
  } catch {
    return fallback;
  }
}

/* ============================================================================
   ON ROTATION — iTunes Search API (Real 600x600 Album Art + 30s Audio Preview)
   ============================================================================ */

type ITunesSearchResp = {
  results?: Array<{
    trackName?: string;
    artistName?: string;
    artworkUrl100?: string;
    previewUrl?: string;
    trackViewUrl?: string;
  }>;
};

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export async function getRotationTracks(): Promise<ResolvedRotationTrack[]> {
  const results = await Promise.all(
    ON_ROTATION_TRACKS.map(async (track): Promise<ResolvedRotationTrack> => {
      const primaryArtist = track.artist.split(/\s+ft\.?\s+/i)[0];
      const query = encodeURIComponent(`${primaryArtist} ${track.title}`);
      const res = await fetchJsonWithTimeout<ITunesSearchResp>(
        `https://itunes.apple.com/search?term=${query}&entity=song&limit=5`,
        { revalidate: ITUNES_REVALIDATE }
      );

      const targetTitle = normalizeText(track.title);
      const targetArtist = normalizeText(primaryArtist);

      const hit = res?.results?.find((item) => {
        const itemTitle = normalizeText(item.trackName ?? "");
        const itemArtist = normalizeText(item.artistName ?? "");
        const titleMatches =
          itemTitle.includes(targetTitle) || targetTitle.includes(itemTitle);
        const artistMatches =
          itemArtist.includes(targetArtist) || targetArtist.includes(itemArtist);
        return titleMatches && artistMatches;
      });

      const hiResArt = hit?.artworkUrl100
        ? hit.artworkUrl100.replace(
            /100x100bb\.(jpg|png|webp)$/i,
            "600x600bb.$1"
          )
        : null;

      return {
        ...track,
        artworkUrl: track.customCoverUrl ?? hiResArt,
        previewUrl: track.customPreviewUrl ?? hit?.previewUrl ?? null,
        listenUrl: hit?.trackViewUrl || track.url,
      };
    })
  );

  return results;
}
