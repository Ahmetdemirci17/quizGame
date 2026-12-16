import type { Club, CountryCode } from "@/data/clubs";

export const MAX_ATTEMPTS = 5;
export const TOTAL_ROUNDS = 10;
export const SCORE_BY_ATTEMPT = [500, 400, 300, 200, 100] as const;

export type MatchStatus = "exact" | "close" | "miss";
export type NumericDirection = "exact" | "higher" | "lower";

export interface CompassDirection {
  code: "K" | "KD" | "D" | "GD" | "G" | "GB" | "B" | "KB";
  label: string;
  degrees: number;
}

export interface GuessEvaluation {
  guess: Club;
  isCorrect: boolean;
  countryStatus: MatchStatus;
  foundedStatus: MatchStatus;
  foundedDir: NumericDirection;
  capacityStatus: MatchStatus;
  capacityDir: NumericDirection;
  distanceKm: number;
  distanceStatus: MatchStatus;
  bearingDeg: number | null;
  compass: CompassDirection | null;
}

export interface ClueSynthesis {
  lockedCountry: { name: string; code: CountryCode } | null;
  foundedMin: number | null;
  foundedMax: number | null;
  foundedExact: number | null;
  capacityMin: number | null;
  capacityMax: number | null;
  capacityExact: number | null;
  closestEval: GuessEvaluation | null;
}

const TURKISH_CHAR_MAP: Record<string, string> = {
  ç: "c",
  Ç: "c",
  ğ: "g",
  Ğ: "g",
  ı: "i",
  I: "i",
  İ: "i",
  ö: "o",
  Ö: "o",
  ş: "s",
  Ş: "s",
  ü: "u",
  Ü: "u",
};

/**
 * Normalizes Turkish & accented Latin strings for forgiving search matching.
 */
export function normalizeTurkish(value: string): string {
  const replaced = value.replace(/[çÇğĞıIİöÖşŞüÜ]/g, (ch) => TURKISH_CHAR_MAP[ch] ?? ch);
  return replaced
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Great-circle Haversine distance between two coordinates in kilometers.
 */
export function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371;
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c);
}

/**
 * Initial forward geographic bearing in degrees [0, 360), where 0 = North, 90 = East.
 */
export function initialBearingDegrees(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const toDeg = (rad: number) => (rad * 180) / Math.PI;
  const phi1 = toRad(lat1);
  const phi2 = toRad(lat2);
  const dLambda = toRad(lng2 - lng1);

  const y = Math.sin(dLambda) * Math.cos(phi2);
  const x =
    Math.cos(phi1) * Math.sin(phi2) -
    Math.sin(phi1) * Math.cos(phi2) * Math.cos(dLambda);
  const theta = Math.atan2(y, x);
  return Math.round((toDeg(theta) + 360) % 360);
}

const COMPASS_SECTORS: ReadonlyArray<{ code: CompassDirection["code"]; label: string }> = [
  { code: "K", label: "Kuzey" },
  { code: "KD", label: "Kuzeydoğu" },
  { code: "D", label: "Doğu" },
  { code: "GD", label: "Güneydoğu" },
  { code: "G", label: "Güney" },
  { code: "GB", label: "Güneybatı" },
  { code: "B", label: "Batı" },
  { code: "KB", label: "Kuzeybatı" },
];

export function bearingToCompass(degrees: number): CompassDirection {
  const normalized = ((degrees % 360) + 360) % 360;
  const idx = Math.round(normalized / 45) % 8;
  const sector = COMPASS_SECTORS[idx];
  return {
    code: sector.code,
    label: sector.label,
    degrees: Math.round(normalized),
  };
}

/**
 * Points awarded if the user solves the round on the upcoming guess,
 * given how many attempts (guesses + blur hints) have already been spent.
 */
export function getPotentialPoints(attemptsUsed: number): number {
  if (attemptsUsed < 0) return SCORE_BY_ATTEMPT[0];
  if (attemptsUsed >= SCORE_BY_ATTEMPT.length) return 0;
  return SCORE_BY_ATTEMPT[attemptsUsed];
}

export function evaluateGuess(guess: Club, target: Club): GuessEvaluation {
  const isCorrect = guess.id === target.id;

  const countryStatus: MatchStatus =
    guess.countryCode === target.countryCode
      ? "exact"
      : guess.region === target.region
        ? "close"
        : "miss";

  const yearDiff = target.founded - guess.founded;
  const foundedDir: NumericDirection =
    yearDiff === 0 ? "exact" : yearDiff > 0 ? "higher" : "lower";
  const foundedStatus: MatchStatus =
    yearDiff === 0 ? "exact" : Math.abs(yearDiff) <= 10 ? "close" : "miss";

  const capDiff = target.capacity - guess.capacity;
  const capacityDir: NumericDirection =
    capDiff === 0 ? "exact" : capDiff > 0 ? "higher" : "lower";
  const capacityStatus: MatchStatus =
    Math.abs(capDiff) <= 1500 ? "exact" : Math.abs(capDiff) <= 10000 ? "close" : "miss";

  const distanceKm = isCorrect ? 0 : haversineKm(guess.lat, guess.lng, target.lat, target.lng);
  const distanceStatus: MatchStatus =
    distanceKm === 0 ? "exact" : distanceKm <= 450 ? "close" : "miss";

  const bearingDeg =
    isCorrect || distanceKm === 0
      ? null
      : initialBearingDegrees(guess.lat, guess.lng, target.lat, target.lng);

  return {
    guess,
    isCorrect,
    countryStatus,
    foundedStatus,
    foundedDir,
    capacityStatus,
    capacityDir,
    distanceKm,
    distanceStatus,
    bearingDeg,
    compass: bearingDeg === null ? null : bearingToCompass(bearingDeg),
  };
}

/**
 * Synthesizes narrowed clue bounds from all guesses made so far in the current round.
 */
export function synthesizeClueBounds(evaluations: GuessEvaluation[]): ClueSynthesis {
  let lockedCountry: ClueSynthesis["lockedCountry"] = null;
  let foundedMin: number | null = null;
  let foundedMax: number | null = null;
  let foundedExact: number | null = null;
  let capacityMin: number | null = null;
  let capacityMax: number | null = null;
  let capacityExact: number | null = null;
  let closestEval: GuessEvaluation | null = null;

  for (const ev of evaluations) {
    if (ev.countryStatus === "exact") {
      lockedCountry = { name: ev.guess.country, code: ev.guess.countryCode };
    }

    if (ev.foundedDir === "exact") {
      foundedExact = ev.guess.founded;
    } else if (ev.foundedDir === "higher") {
      foundedMin = foundedMin === null ? ev.guess.founded : Math.max(foundedMin, ev.guess.founded);
    } else {
      foundedMax = foundedMax === null ? ev.guess.founded : Math.min(foundedMax, ev.guess.founded);
    }

    if (ev.capacityDir === "exact") {
      capacityExact = ev.guess.capacity;
    } else if (ev.capacityDir === "higher") {
      capacityMin =
        capacityMin === null ? ev.guess.capacity : Math.max(capacityMin, ev.guess.capacity);
    } else {
      capacityMax =
        capacityMax === null ? ev.guess.capacity : Math.min(capacityMax, ev.guess.capacity);
    }

    if (!closestEval || ev.distanceKm < closestEval.distanceKm) {
      closestEval = ev;
    }
  }

  return {
    lockedCountry,
    foundedMin,
    foundedMax,
    foundedExact,
    capacityMin,
    capacityMax,
    capacityExact,
    closestEval,
  };
}

export function formatNumberTR(value: number): string {
  return new Intl.NumberFormat("tr-TR").format(value);
}

export function formatCapacityCompact(capacity: number): string {
  if (capacity >= 1000) {
    const k = capacity / 1000;
    return `${k >= 100 ? Math.round(k) : Number(k.toFixed(1))}k`;
  }
  return String(capacity);
}

/**
 * Searches clubs strictly by club name and official name aliases (never by country, city, or league).
 */
export function searchClubs(
  clubs: readonly Club[],
  query: string,
  excludedIds: ReadonlySet<string>,
  limit = 8,
): Club[] {
  const q = normalizeTurkish(query);
  const available = clubs.filter((c) => !excludedIds.has(c.id));
  if (!q) {
    return available.slice(0, limit);
  }

  const scored: Array<{ club: Club; rank: number }> = [];
  for (const club of available) {
    const nameNorm = normalizeTurkish(club.name);
    const aliasNorms = club.aliases.map(normalizeTurkish);

    let rank = 999;
    if (nameNorm === q || aliasNorms.includes(q)) {
      rank = 0;
    } else if (nameNorm.startsWith(q)) {
      rank = 1;
    } else if (aliasNorms.some((a) => a.startsWith(q))) {
      rank = 2;
    } else if (nameNorm.includes(q)) {
      rank = 3;
    } else if (aliasNorms.some((a) => a.includes(q))) {
      rank = 4;
    }

    if (rank < 999) {
      scored.push({ club, rank });
    }
  }

  scored.sort((a, b) => a.rank - b.rank || a.club.name.localeCompare(b.club.name, "tr"));
  return scored.slice(0, limit).map((s) => s.club);
}

/**
 * Fisher-Yates shuffle returning a new array.
 */
export function shuffleClubs<T>(items: readonly T[], rng: () => number = Math.random): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
