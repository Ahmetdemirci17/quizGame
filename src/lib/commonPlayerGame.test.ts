import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { CLUBS } from "../data/clubs.ts";
import { TOP_100_CLUB_IDS } from "../data/topClubs.ts";
import { CAREER_PLAYERS, filterCareerPlayers } from "./careerGame.ts";
import {
  DEFAULT_COMMON_PLAYER_INDEX,
  evaluateCommonPlayerGuess,
  findCommonPlayers,
  formatStopsYears,
  getRarityTier,
  makePairKey,
  pickBotClub,
  PLAYABLE_COMMON_CLUBS,
} from "./commonPlayerGame.ts";

describe("Top 100 career coverage & Ortak Oyuncu hardcore bot engine", () => {
  it("verifies TOP_100_CLUB_IDS has exactly 100 unique clubs present in CLUBS with deep player coverage", () => {
    const clubIds = new Set(CLUBS.map((c) => c.id));
    assert.equal(TOP_100_CLUB_IDS.length, 100);
    assert.equal(new Set(TOP_100_CLUB_IDS).size, 100);

    for (const clubId of TOP_100_CLUB_IDS) {
      assert.ok(clubIds.has(clubId), `Top 100 club missing from CLUBS: ${clubId}`);
      const players = DEFAULT_COMMON_PLAYER_INDEX.playersByClubId.get(clubId) ?? [];
      const partners = DEFAULT_COMMON_PLAYER_INDEX.partnerIdsByClubId.get(clubId) ?? [];
      assert.ok(
        players.length >= 4,
        `Expected >= 4 career players for Top 100 club '${clubId}', got ${players.length}`,
      );
      assert.ok(
        partners.length >= 3,
        `Expected >= 3 valid partner clubs for Top 100 club '${clubId}', got ${partners.length}`,
      );
    }

    const playableSet = new Set(PLAYABLE_COMMON_CLUBS.map((c) => c.id));
    for (const clubId of TOP_100_CLUB_IDS) {
      assert.ok(playableSet.has(clubId), `Top 100 club '${clubId}' must be playable in Ortak Oyuncu`);
    }
  });

  it("filters Kariyer Zinciri cleanly across Tümü, Aktif, Efsaneler, and Süper Lig pools", () => {
    const all = filterCareerPlayers("all");
    const active = filterCareerPlayers("active");
    const legends = filterCareerPlayers("legends");
    const superLig = filterCareerPlayers("super_lig");

    assert.equal(active.length + legends.length, all.length);
    assert.ok(active.every((p) => !p.isRetired));
    assert.ok(legends.every((p) => p.isRetired));
    assert.ok(superLig.length >= 70, `Expected >= 70 Süper Lig connected careers, got ${superLig.length}`);
  });

  it("finds symmetric senior-only common players and excludes academy-only (youth) stops", () => {
    // Same club -> empty
    assert.deepEqual(findCommonPlayers("real-madrid", "real-madrid"), []);

    // Symmetry check
    const ab = findCommonPlayers("real-madrid", "juventus").map((m) => m.player.id);
    const ba = findCommonPlayers("juventus", "real-madrid").map((m) => m.player.id);
    assert.deepEqual(ab, ba);
    assert.ok(ab.includes("cristiano-ronaldo"));
    assert.ok(ab.includes("zinedine-zidane"));
    assert.ok(ab.includes("gonzalo-higuain"));

    // Galatasaray x Inter iconic overlap
    const gsInter = findCommonPlayers("galatasaray", "inter").map((m) => m.player.id);
    assert.ok(gsInter.includes("wesley-sneijder"));
    assert.ok(gsInter.includes("mauro-icardi"));
    assert.ok(gsInter.includes("felipe-melo"));
    assert.ok(gsInter.includes("emre-belozoglu"));

    // Chelsea x Arsenal iconic overlap
    const cheArs = findCommonPlayers("chelsea", "arsenal").map((m) => m.player.id);
    assert.ok(cheArs.includes("kai-havertz"));
    assert.ok(cheArs.includes("petr-cech"));
    assert.ok(cheArs.includes("cesc-fabregas"));
    assert.ok(cheArs.includes("ashley-cole"));

    // Youth exclusion invariant: Arda Güler (Gençlerbirliği youth) must NOT count as senior Gençlerbirliği x Fenerbahçe
    const gbFb = findCommonPlayers("genclerbirligi", "fenerbahce").map((m) => m.player.id);
    assert.ok(!gbFb.includes("arda-guler"), "Youth stop should not count in senior Ortak Oyuncu matching");

    // Youth exclusion invariant: Joshua Kimmich (VfB Stuttgart youth) must NOT count as senior Stuttgart x Bayern
    const stgBay = findCommonPlayers("vfb-stuttgart", "bayern-munich").map((m) => m.player.id);
    assert.ok(!stgBay.includes("joshua-kimmich"), "Youth stop should not count in senior Ortak Oyuncu matching");
  });

  it("picks guaranteed-valid Bot partner clubs for every Top 100 club and avoids repeating recent pairs", () => {
    for (const clubId of TOP_100_CLUB_IDS) {
      const bot = pickBotClub(clubId, new Set(), () => 0.37);
      assert.ok(bot, `Bot failed to pick a partner club for ${clubId}`);
      assert.notEqual(bot.id, clubId);
      const common = findCommonPlayers(clubId, bot.id);
      assert.ok(common.length >= 1, `Bot picked ${bot.id} for ${clubId} with 0 common players`);
    }

    // Anti-repeat check
    const first = pickBotClub("galatasaray", new Set(), () => 0);
    assert.ok(first);
    const seen = new Set<string>([makePairKey("galatasaray", first.id)]);
    const second = pickBotClub("galatasaray", seen, () => 0);
    assert.ok(second);
    assert.notEqual(second.id, first.id, "Bot should avoid repeating an already played pair when alternatives exist");
  });

  it("enforces Hardcore single-guess scoring, rarity tiers, streak reset, and diagnostic miss reasons", () => {
    assert.equal(getRarityTier(1).bonus, 150);
    assert.equal(getRarityTier(4).bonus, 100);
    assert.equal(getRarityTier(8).bonus, 50);
    assert.equal(getRarityTier(15).bonus, 0);

    const sneijder = CAREER_PLAYERS.find((p) => p.id === "wesley-sneijder")!;
    const osimhen = CAREER_PLAYERS.find((p) => p.id === "victor-osimhen")!;
    const hakan = CAREER_PLAYERS.find((p) => p.id === "hakan-calhanoglu")!;
    const haaland = CAREER_PLAYERS.find((p) => p.id === "erling-haaland")!;

    // Correct guess on Galatasaray x Inter with existing streak of 2 -> nextStreak 3, streak bonus +50
    const win = evaluateCommonPlayerGuess(sneijder, "galatasaray", "inter", 2);
    assert.equal(win.isCorrect, true);
    assert.equal(win.nextStreak, 3);
    assert.equal(win.missReason, null);
    assert.equal(win.breakdown.base, 100);
    assert.equal(win.breakdown.streakBonus, 50);
    assert.equal(win.points, 100 + win.breakdown.rarityBonus + 50);
    assert.ok(win.guessStopsA.length > 0 && win.guessStopsB.length > 0);
    assert.ok(!win.otherValidPlayers.some((m) => m.player.id === "wesley-sneijder"));
    assert.equal(win.otherValidPlayers.length, win.validPlayers.length - 1);

    // Wrong guess: played ONLY for club A (Osimhen played Galatasaray, not Inter)
    const missA = evaluateCommonPlayerGuess(osimhen, "galatasaray", "inter", 4);
    assert.equal(missA.isCorrect, false);
    assert.equal(missA.nextStreak, 0);
    assert.equal(missA.points, 0);
    assert.equal(missA.missReason, "only_a");
    assert.ok(missA.validPlayers.length >= 5);

    // Wrong guess: played ONLY for club B (Hakan played Inter, not Galatasaray)
    const missB = evaluateCommonPlayerGuess(hakan, "galatasaray", "inter", 4);
    assert.equal(missB.isCorrect, false);
    assert.equal(missB.nextStreak, 0);
    assert.equal(missB.missReason, "only_b");

    // Wrong guess: played for NEITHER (Haaland)
    const missNeither = evaluateCommonPlayerGuess(haaland, "galatasaray", "inter", 4);
    assert.equal(missNeither.isCorrect, false);
    assert.equal(missNeither.missReason, "neither");

    // Multi-spell year formatting (Cristiano Ronaldo at Man Utd twice)
    const ronaldo = CAREER_PLAYERS.find((p) => p.id === "cristiano-ronaldo")!;
    const cr7Win = evaluateCommonPlayerGuess(ronaldo, "manchester-united", "real-madrid", 0);
    assert.equal(cr7Win.isCorrect, true);
    assert.equal(formatStopsYears(cr7Win.guessStopsA), "2003–2009, 2021–2022");
  });
});
