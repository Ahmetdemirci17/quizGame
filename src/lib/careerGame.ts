import { CLUBS } from "../data/clubs.ts";
import { CAREER_PATHS, CAREER_ROSTER, type CareerPlayer, type CareerStop } from "../data/careers.ts";
import { getPlayerAge, type PlayerLike } from "./playerGame.ts";

export type CareerPoolFilter = "all" | "active" | "legends" | "super_lig";

export interface CareerClueSnapshot {
  position: PlayerLike["position"] | null;
  country: { name: string; code: PlayerLike["countryCode"] } | null;
  age: number | null;
  heightCm: number | null;
  initials: string | null;
}

const CLUB_LOGO_MAP = new Map<string, string>(CLUBS.map((c) => [c.id, c.logoPath]));
const SUPER_LIG_CLUB_ID_SET = new Set<string>(
  CLUBS.filter((c) => c.leagueKey === "super_lig").map((c) => c.id),
);

/**
 * Full curated pool of active stars and retired legends across the Top 100 world clubs.
 */
export const CAREER_PLAYERS: readonly CareerPlayer[] = CAREER_ROSTER;

export function getCareerStops(playerId: string): readonly CareerStop[] {
  return CAREER_PATHS[playerId] ?? [];
}

/**
 * Returns deduplicated `clubId` values for a footballer's career stops.
 */
export function getCareerClubIds(
  player: CareerPlayer,
  options: { includeYouth?: boolean } = {},
): string[] {
  const { includeYouth = false } = options;
  const seen = new Set<string>();
  for (const stop of player.stops) {
    if (!stop.clubId) continue;
    if (!includeYouth && stop.youth) continue;
    seen.add(stop.clubId);
  }
  return Array.from(seen);
}

/**
 * Filters the Career Chain pool by active/retired status or Süper Lig connection.
 */
export function filterCareerPlayers(filter: CareerPoolFilter): readonly CareerPlayer[] {
  if (filter === "all") return CAREER_PLAYERS;
  if (filter === "active") return CAREER_PLAYERS.filter((p) => !p.isRetired);
  if (filter === "legends") return CAREER_PLAYERS.filter((p) => p.isRetired);
  return CAREER_PLAYERS.filter((p) =>
    p.stops.some((stop) => Boolean(stop.clubId && SUPER_LIG_CLUB_ID_SET.has(stop.clubId))),
  );
}

export function resolveCareerClubLogo(clubId?: string): string | null {
  if (!clubId) return null;
  return CLUB_LOGO_MAP.get(clubId) ?? null;
}

/**
 * Reveals only the first letter of each word in a player's name (e.g. "Hakan Çalhanoğlu" -> "H•••• Ç•••••••••").
 */
export function getMaskedPlayerInitials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .map((part) => {
      const chars = Array.from(part);
      if (chars.length <= 1) return part;
      return chars[0] + "•".repeat(chars.length - 1);
    })
    .join(" ");
}

/**
 * Progressively unlocks player bio clues across levels 2..5 (or everything when revealed).
 */
export function getCareerClues(
  player: PlayerLike,
  focusLevel: number,
  isRevealed = false,
): CareerClueSnapshot {
  const lvl = isRevealed ? 5 : focusLevel;
  return {
    position: lvl >= 2 ? player.position : null,
    country: lvl >= 3 ? { name: player.country, code: player.countryCode } : null,
    age: lvl >= 4 ? getPlayerAge(player.birthYear) : null,
    heightCm: lvl >= 4 ? player.heightCm : null,
    initials: lvl >= 5 ? getMaskedPlayerInitials(player.name) : null,
  };
}
