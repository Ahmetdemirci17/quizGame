import { CLUBS } from "../data/clubs.ts";
import { CAREER_PATHS, type CareerStop } from "../data/careers.ts";
import { PLAYERS, type Player } from "../data/players.ts";
import { getPlayerAge } from "./playerGame.ts";

export interface CareerClueSnapshot {
  position: Player["position"] | null;
  country: { name: string; code: Player["countryCode"] } | null;
  age: number | null;
  heightCm: number | null;
  initials: string | null;
}

const CLUB_LOGO_MAP = new Map<string, string>(CLUBS.map((c) => [c.id, c.logoPath]));

/**
 * Pool of footballers that have an authentic multi-club career chain defined.
 */
export const CAREER_PLAYERS: readonly Player[] = PLAYERS.filter((p) =>
  Boolean(CAREER_PATHS[p.id]?.length),
);

export function getCareerStops(playerId: string): readonly CareerStop[] {
  return CAREER_PATHS[playerId] ?? [];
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
  player: Player,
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
