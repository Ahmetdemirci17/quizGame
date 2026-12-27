import type { Player } from "../data/players.ts";
import { normalizeTurkish, type MatchStatus, type NumericDirection } from "./geo.ts";

export const REFERENCE_YEAR = 2026;

export type PlayerLike = Omit<Player, "photoPath"> & {
  photoPath?: string;
  isRetired?: boolean;
};

export interface PlayerGuessEvaluation<T extends PlayerLike = PlayerLike> {
  guess: T;
  isCorrect: boolean;
  countryStatus: MatchStatus;
  positionStatus: MatchStatus;
  age: number;
  ageStatus: MatchStatus;
  ageDir: NumericDirection;
  heightStatus: MatchStatus;
  heightDir: NumericDirection;
  leagueStatus: MatchStatus;
  clubStatus: MatchStatus;
}

export function getPlayerAge(birthYear: number): number {
  return REFERENCE_YEAR - birthYear;
}

export function evaluatePlayerGuess<T extends PlayerLike>(
  guess: T,
  target: T,
): PlayerGuessEvaluation<T> {
  const isCorrect = guess.id === target.id;

  const countryStatus: MatchStatus =
    guess.countryCode === target.countryCode
      ? "exact"
      : guess.region === target.region
        ? "close"
        : "miss";

  const posDiff = Math.abs(guess.positionLine - target.positionLine);
  const positionStatus: MatchStatus =
    posDiff === 0 ? "exact" : posDiff === 1 ? "close" : "miss";

  const guessAge = getPlayerAge(guess.birthYear);
  const targetAge = getPlayerAge(target.birthYear);
  const ageDiff = targetAge - guessAge;
  const ageDir: NumericDirection =
    ageDiff === 0 ? "exact" : ageDiff > 0 ? "higher" : "lower";
  const ageStatus: MatchStatus =
    ageDiff === 0 ? "exact" : Math.abs(ageDiff) <= 3 ? "close" : "miss";

  const heightDiff = target.heightCm - guess.heightCm;
  const heightDir: NumericDirection =
    heightDiff === 0 ? "exact" : heightDiff > 0 ? "higher" : "lower";
  const heightStatus: MatchStatus =
    heightDiff === 0 ? "exact" : Math.abs(heightDiff) <= 5 ? "close" : "miss";

  const leagueStatus: MatchStatus =
    guess.league === target.league ? "exact" : "miss";

  const clubStatus: MatchStatus =
    guess.club === target.club ? "exact" : "miss";

  return {
    guess,
    isCorrect,
    countryStatus,
    positionStatus,
    age: guessAge,
    ageStatus,
    ageDir,
    heightStatus,
    heightDir,
    leagueStatus,
    clubStatus,
  };
}

/**
 * Searches footballers strictly by player name and known name aliases (never by country, club, or league).
 */
export function searchPlayers<T extends PlayerLike>(
  players: readonly T[],
  query: string,
  excludedIds: ReadonlySet<string>,
  limit = 8,
): T[] {
  const q = normalizeTurkish(query);
  const available = players.filter((pl) => !excludedIds.has(pl.id));
  if (!q) {
    return available.slice(0, limit);
  }

  const scored: Array<{ player: T; rank: number }> = [];
  for (const player of available) {
    const nameNorm = normalizeTurkish(player.name);
    const aliasNorms = player.aliases.map(normalizeTurkish);

    let rank = 999;
    if (nameNorm === q || aliasNorms.includes(q)) rank = 0;
    else if (nameNorm.startsWith(q)) rank = 1;
    else if (aliasNorms.some((a) => a.startsWith(q))) rank = 2;
    else if (nameNorm.includes(q)) rank = 3;
    else if (aliasNorms.some((a) => a.includes(q))) rank = 4;

    if (rank < 999) {
      scored.push({ player, rank });
    }
  }

  scored.sort((a, b) => a.rank - b.rank || a.player.name.localeCompare(b.player.name, "tr"));
  return scored.slice(0, limit).map((s) => s.player);
}
