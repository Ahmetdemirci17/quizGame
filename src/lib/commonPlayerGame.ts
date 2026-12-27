import { CLUBS, type Club } from "../data/clubs.ts";
import { CAREER_ROSTER, type CareerPlayer, type CareerStop } from "../data/careers.ts";
import { isTop100Club, TOP_100_CLUB_ID_SET } from "../data/topClubs.ts";

export interface CommonPlayerMatch {
  player: CareerPlayer;
  stopsA: readonly CareerStop[];
  stopsB: readonly CareerStop[];
}

export interface RarityTier {
  label: "Ender" | "Zor" | "Orta" | "Klasik";
  bonus: number;
}

export interface CommonScoreBreakdown {
  base: number;
  rarityBonus: number;
  streakBonus: number;
  rarityLabel: RarityTier["label"];
}

export type CommonMissReason = "only_a" | "only_b" | "neither";

export interface CommonGuessResult {
  isCorrect: boolean;
  guess: CareerPlayer;
  guessStopsA: readonly CareerStop[];
  guessStopsB: readonly CareerStop[];
  missReason: CommonMissReason | null;
  nextStreak: number;
  points: number;
  breakdown: CommonScoreBreakdown;
  validPlayers: readonly CommonPlayerMatch[];
  otherValidPlayers: readonly CommonPlayerMatch[];
}

export interface CommonPlayerIndex {
  clubById: ReadonlyMap<string, Club>;
  playersByClubId: ReadonlyMap<string, readonly CareerPlayer[]>;
  partnerIdsByClubId: ReadonlyMap<string, readonly string[]>;
  playableClubs: readonly Club[];
}

const BASE_WIN_POINTS = 100;
const STREAK_STEP_POINTS = 25;
const MAX_STREAK_BONUS_STEPS = 10;

/**
 * Order-independent canonical key for a pair of club IDs.
 */
export function makePairKey(clubAId: string, clubBId: string): string {
  return clubAId < clubBId ? `${clubAId}::${clubBId}` : `${clubBId}::${clubAId}`;
}

/**
 * Returns all senior (non-youth) stops a footballer has for a given club ID.
 */
export function getSeniorStopsForClub(
  player: CareerPlayer,
  clubId: string,
): readonly CareerStop[] {
  return player.stops.filter((stop) => stop.clubId === clubId && !stop.youth);
}

/**
 * Builds an inverted club-to-player and club-to-partner graph using strictly senior appearances.
 */
export function buildCommonPlayerIndex(
  players: readonly CareerPlayer[],
  clubs: readonly Club[],
): CommonPlayerIndex {
  const clubById = new Map<string, Club>(clubs.map((club) => [club.id, club]));
  const playersByClubMap = new Map<string, CareerPlayer[]>();
  const partnerSetByClub = new Map<string, Set<string>>();

  for (const player of players) {
    const seniorClubIds = Array.from(
      new Set(
        player.stops
          .filter((stop) => Boolean(stop.clubId && !stop.youth && clubById.has(stop.clubId)))
          .map((stop) => stop.clubId as string),
      ),
    );

    for (const clubId of seniorClubIds) {
      let list = playersByClubMap.get(clubId);
      if (!list) {
        list = [];
        playersByClubMap.set(clubId, list);
      }
      list.push(player);

      let partners = partnerSetByClub.get(clubId);
      if (!partners) {
        partners = new Set<string>();
        partnerSetByClub.set(clubId, partners);
      }
      for (const otherId of seniorClubIds) {
        if (otherId !== clubId) partners.add(otherId);
      }
    }
  }

  const partnerIdsByClubId = new Map<string, readonly string[]>();
  for (const [clubId, partnerSet] of partnerSetByClub.entries()) {
    const sorted = Array.from(partnerSet).sort((a, b) => {
      const aTop = isTop100Club(a) ? 0 : 1;
      const bTop = isTop100Club(b) ? 0 : 1;
      if (aTop !== bTop) return aTop - bTop;
      const nameA = clubById.get(a)?.name ?? a;
      const nameB = clubById.get(b)?.name ?? b;
      return nameA.localeCompare(nameB, "tr");
    });
    partnerIdsByClubId.set(clubId, sorted);
  }

  // Sort playable clubs with Top 100 first (ordered by player pool richness) so defaults feel immediately relevant
  const playableClubs = clubs
    .filter((club) => (partnerIdsByClubId.get(club.id)?.length ?? 0) > 0)
    .sort((a, b) => {
      const aTop = TOP_100_CLUB_ID_SET.has(a.id) ? 0 : 1;
      const bTop = TOP_100_CLUB_ID_SET.has(b.id) ? 0 : 1;
      if (aTop !== bTop) return aTop - bTop;
      const aCount = playersByClubMap.get(a.id)?.length ?? 0;
      const bCount = playersByClubMap.get(b.id)?.length ?? 0;
      if (bCount !== aCount) return bCount - aCount;
      return a.name.localeCompare(b.name, "tr");
    });

  return {
    clubById,
    playersByClubId: playersByClubMap,
    partnerIdsByClubId,
    playableClubs,
  };
}

export const DEFAULT_COMMON_PLAYER_INDEX: CommonPlayerIndex = buildCommonPlayerIndex(
  CAREER_ROSTER,
  CLUBS,
);

/**
 * All clubs in `CLUBS` that share at least 1 common senior player with another club
 * (100% of `TOP_100_CLUB_IDS` are guaranteed to be included at the front).
 */
export const PLAYABLE_COMMON_CLUBS: readonly Club[] = DEFAULT_COMMON_PLAYER_INDEX.playableClubs;

/**
 * Returns every footballer who played senior football for BOTH `clubAId` and `clubBId`.
 */
export function findCommonPlayers(
  clubAId: string,
  clubBId: string,
  index: CommonPlayerIndex = DEFAULT_COMMON_PLAYER_INDEX,
): CommonPlayerMatch[] {
  if (!clubAId || !clubBId || clubAId === clubBId) return [];

  const playersA = index.playersByClubId.get(clubAId);
  const playersB = index.playersByClubId.get(clubBId);
  if (!playersA?.length || !playersB?.length) return [];

  const bIds = new Set(playersB.map((p) => p.id));
  const matches: CommonPlayerMatch[] = [];

  for (const player of playersA) {
    if (!bIds.has(player.id)) continue;
    const stopsA = getSeniorStopsForClub(player, clubAId);
    const stopsB = getSeniorStopsForClub(player, clubBId);
    if (stopsA.length > 0 && stopsB.length > 0) {
      matches.push({ player, stopsA, stopsB });
    }
  }

  matches.sort((a, b) => a.player.name.localeCompare(b.player.name, "tr"));
  return matches;
}

/**
 * Picks a random partner club for the Bot that is guaranteed to share at least 1 common
 * senior footballer with `userClubId`. Prefers Top-100 clubs and avoids recent repeats.
 */
export function pickBotClub(
  userClubId: string,
  recentPairKeys: ReadonlySet<string> = new Set(),
  rng: () => number = Math.random,
  index: CommonPlayerIndex = DEFAULT_COMMON_PLAYER_INDEX,
): Club | null {
  const allPartnerIds = index.partnerIdsByClubId.get(userClubId);
  if (!allPartnerIds?.length) return null;

  const topPartners = allPartnerIds.filter((id) => isTop100Club(id));
  const primaryPool = topPartners.length > 0 ? topPartners : allPartnerIds;

  const unseenPrimary = primaryPool.filter(
    (id) => !recentPairKeys.has(makePairKey(userClubId, id)),
  );
  const unseenAll = allPartnerIds.filter(
    (id) => !recentPairKeys.has(makePairKey(userClubId, id)),
  );

  const candidates =
    unseenPrimary.length > 0
      ? unseenPrimary
      : unseenAll.length > 0
        ? unseenAll
        : primaryPool;

  const rawIndex = Math.floor(rng() * candidates.length);
  const safeIndex = Math.max(0, Math.min(candidates.length - 1, rawIndex));
  const chosenId = candidates[safeIndex];
  return index.clubById.get(chosenId) ?? null;
}

/**
 * Scores rarity of a club pairing based on how few valid common players exist.
 */
export function getRarityTier(commonCount: number): RarityTier {
  if (commonCount <= 2) return { label: "Ender", bonus: 150 };
  if (commonCount <= 5) return { label: "Zor", bonus: 100 };
  if (commonCount <= 10) return { label: "Orta", bonus: 50 };
  return { label: "Klasik", bonus: 0 };
}

/**
 * Evaluates a Hardcore single-guess attempt for the Ortak Oyuncu mode.
 */
export function evaluateCommonPlayerGuess(
  guess: CareerPlayer,
  clubAId: string,
  clubBId: string,
  currentStreak: number,
  index: CommonPlayerIndex = DEFAULT_COMMON_PLAYER_INDEX,
): CommonGuessResult {
  const validPlayers = findCommonPlayers(clubAId, clubBId, index);
  const guessStopsA = getSeniorStopsForClub(guess, clubAId);
  const guessStopsB = getSeniorStopsForClub(guess, clubBId);
  const playedA = guessStopsA.length > 0;
  const playedB = guessStopsB.length > 0;
  const isCorrect = playedA && playedB && clubAId !== clubBId;
  const rarity = getRarityTier(validPlayers.length);

  if (isCorrect) {
    const nextStreak = currentStreak + 1;
    const streakBonus = Math.min(nextStreak - 1, MAX_STREAK_BONUS_STEPS) * STREAK_STEP_POINTS;
    const points = BASE_WIN_POINTS + rarity.bonus + streakBonus;
    return {
      isCorrect: true,
      guess,
      guessStopsA,
      guessStopsB,
      missReason: null,
      nextStreak,
      points,
      breakdown: {
        base: BASE_WIN_POINTS,
        rarityBonus: rarity.bonus,
        streakBonus,
        rarityLabel: rarity.label,
      },
      validPlayers,
      otherValidPlayers: validPlayers.filter((m) => m.player.id !== guess.id),
    };
  }

  const missReason: CommonMissReason = playedA
    ? "only_a"
    : playedB
      ? "only_b"
      : "neither";

  return {
    isCorrect: false,
    guess,
    guessStopsA,
    guessStopsB,
    missReason,
    nextStreak: 0,
    points: 0,
    breakdown: {
      base: 0,
      rarityBonus: 0,
      streakBonus: 0,
      rarityLabel: rarity.label,
    },
    validPlayers,
    otherValidPlayers: validPlayers,
  };
}

/**
 * Formats one or multiple career stop year spans cleanly (e.g. "2003–2009, 2021–2022").
 */
export function formatStopsYears(stops: readonly CareerStop[]): string {
  return stops.map((s) => (s.loan ? `${s.years} (Kiralık)` : s.years)).join(", ");
}
