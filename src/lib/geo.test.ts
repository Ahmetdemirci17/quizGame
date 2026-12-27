import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import { CLUBS } from "../data/clubs.ts";
import { CAREER_PATHS } from "../data/careers.ts";
import { PLAYERS } from "../data/players.ts";
import {
  CAREER_PLAYERS,
  getCareerClues,
  getMaskedPlayerInitials,
  resolveCareerClubLogo,
} from "./careerGame.ts";
import {
  bearingToCompass,
  evaluateGuess,
  formatCapacityCompact,
  getPotentialPoints,
  haversineKm,
  initialBearingDegrees,
  normalizeTurkish,
  searchClubs,
  synthesizeClueBounds,
} from "./geo.ts";
import {
  evaluatePlayerGuess,
  getPlayerAge,
  searchPlayers,
} from "./playerGame.ts";
import {
  advanceQuizRound,
  applyQuizGuess,
  applyQuizHint,
  applyQuizSkip,
  createQuizSession,
  getSessionMetrics,
} from "./quizSession.ts";

describe("Arma core quiz engine, geo telemetry & world datasets", () => {
  it("awards 500 -> 400 -> 300 -> 200 -> 100 -> 0 across 5 attempts", () => {
    assert.equal(getPotentialPoints(0), 500);
    assert.equal(getPotentialPoints(1), 400);
    assert.equal(getPotentialPoints(2), 300);
    assert.equal(getPotentialPoints(3), 200);
    assert.equal(getPotentialPoints(4), 100);
    assert.equal(getPotentialPoints(5), 0);
  });

  it("normalizes Turkish characters & aliases cleanly", () => {
    assert.equal(normalizeTurkish("Beşiktaş"), "besiktas");
    assert.equal(normalizeTurkish("İstanbul Başakşehir"), "istanbul basaksehir");
    assert.equal(normalizeTurkish("Qarabağ FK"), "qarabag fk");

    const bjkMatches = searchClubs(CLUBS, "bjk", new Set());
    assert.equal(bjkMatches[0]?.id, "besiktas");

    const qarabagMatches = searchClubs(CLUBS, "karabag", new Set());
    assert.equal(qarabagMatches[0]?.id, "qarabag");

    const bocaMatches = searchClubs(CLUBS, "boca", new Set());
    assert.equal(bocaMatches[0]?.id, "boca-juniors");

    // Name-only search: country and league names must NOT leak clubs
    assert.equal(searchClubs(CLUBS, "İspanya", new Set()).length, 0);
    assert.equal(searchClubs(CLUBS, "Premier League", new Set()).length, 0);
    assert.equal(searchClubs(CLUBS, "Süper Lig", new Set()).length, 0);
  });

  it("computes accurate Haversine distance and compass bearing", () => {
    const galatasaray = CLUBS.find((c) => c.id === "galatasaray")!;
    const realMadrid = CLUBS.find((c) => c.id === "real-madrid")!;

    const dist = haversineKm(
      realMadrid.lat,
      realMadrid.lng,
      galatasaray.lat,
      galatasaray.lng,
    );
    assert.ok(dist > 2600 && dist < 2850, `Expected ~2740km, got ${dist}`);

    const bearing = initialBearingDegrees(
      realMadrid.lat,
      realMadrid.lng,
      galatasaray.lat,
      galatasaray.lng,
    );
    assert.equal(bearingToCompass(bearing).code, "D");
  });

  it("evaluates club exact, close, and directional clues accurately", () => {
    const realMadrid = CLUBS.find((c) => c.id === "real-madrid")!;
    const barcelona = CLUBS.find((c) => c.id === "barcelona")!;
    const galatasaray = CLUBS.find((c) => c.id === "galatasaray")!;

    const ev = evaluateGuess(realMadrid, barcelona);
    assert.equal(ev.isCorrect, false);
    assert.equal(ev.countryStatus, "exact");
    assert.equal(ev.foundedDir, "lower");
    assert.equal(ev.foundedStatus, "close");
    assert.equal(ev.capacityDir, "higher");

    const exact = evaluateGuess(galatasaray, galatasaray);
    assert.equal(exact.isCorrect, true);
    assert.equal(exact.distanceKm, 0);

    const synthesis = synthesizeClueBounds([ev]);
    assert.equal(synthesis.lockedCountry?.code, "ES");
    assert.equal(synthesis.foundedMax, 1902);
  });

  it("evaluates footballer portrait clues & search cleanly", () => {
    assert.ok(PLAYERS.length >= 15, `Expected players loaded, got ${PLAYERS.length}`);
    const messi = PLAYERS.find((p) => p.id === "lionel-messi")!;
    const ronaldo = PLAYERS.find((p) => p.id === "cristiano-ronaldo")!;
    assert.ok(messi && ronaldo);

    const ev = evaluatePlayerGuess(messi, ronaldo);
    assert.equal(ev.isCorrect, false);
    assert.equal(ev.positionStatus, "exact"); // Both Forvet
    assert.equal(ev.age, getPlayerAge(messi.birthYear));
    assert.equal(ev.ageDir, "higher"); // Ronaldo older than Messi
    assert.equal(ev.heightDir, "higher"); // Ronaldo taller than Messi
    assert.equal(ev.leagueStatus, "miss");
    assert.equal(ev.clubStatus, "miss");

    // Same league, different club -> leagueStatus exact, clubStatus miss
    const arda = PLAYERS.find((p) => p.id === "arda-guler")!;
    const yamal = PLAYERS.find((p) => p.id === "lamine-yamal")!;
    const sameLeagueEv = evaluatePlayerGuess(arda, yamal);
    assert.equal(sameLeagueEv.leagueStatus, "exact");
    assert.equal(sameLeagueEv.clubStatus, "miss");

    const cr7 = searchPlayers(PLAYERS, "cr7", new Set());
    assert.equal(cr7[0]?.id, "cristiano-ronaldo");

    // Name-only search: country, team, and league names must NOT leak players
    assert.equal(searchPlayers(PLAYERS, "Türkiye", new Set()).length, 0);
    assert.equal(searchPlayers(PLAYERS, "Real Madrid", new Set()).length, 0);
    assert.equal(searchPlayers(PLAYERS, "Galatasaray", new Set()).length, 0);
    assert.equal(searchPlayers(PLAYERS, "Premier League", new Set()).length, 0);
  });

  it("formats compact capacities cleanly", () => {
    assert.equal(formatCapacityCompact(83186), "83.2k");
    assert.equal(formatCapacityCompact(35000), "35k");
  });

  it("verifies all 254 world clubs have valid metadata, league limits, and verified local PNG logos", () => {
    assert.equal(CLUBS.length, 254, `Expected 254 clubs, got ${CLUBS.length}`);
    assert.equal(CLUBS.filter((c) => c.leagueKey === "premier_league").length, 20);
    assert.equal(CLUBS.filter((c) => c.leagueKey === "championship").length, 25);
    assert.equal(CLUBS.filter((c) => c.countryCode === "GR").length, 3);
    assert.equal(CLUBS.filter((c) => c.leagueKey === "brazil").length, 5);
    assert.equal(CLUBS.filter((c) => c.leagueKey === "argentina").length, 5);
    assert.equal(CLUBS.filter((c) => c.countryCode === "MX").length, 5);
    assert.equal(CLUBS.filter((c) => c.leagueKey === "mls").length, 5);

    const ids = new Set<string>();
    const publicDir = path.resolve(process.cwd(), "public");
    let zoomVariantCount = 0;

    for (const club of CLUBS) {
      assert.ok(!ids.has(club.id), `Duplicate club id: ${club.id}`);
      ids.add(club.id);
      assert.ok(club.founded >= 1860 && club.founded <= 2025, `Invalid founded year for ${club.id}`);
      assert.ok(club.capacity >= 1000 && club.capacity <= 120000, `Invalid capacity for ${club.id}`);
      assert.ok(club.lat >= -45 && club.lat <= 65, `Invalid lat for ${club.id}`);
      assert.ok(club.lng >= -130 && club.lng <= 65, `Invalid lng for ${club.id}`);

      const logoFile = path.join(publicDir, club.logoPath.replace(/^\//, ""));
      assert.ok(fs.existsSync(logoFile), `Missing logo file: ${logoFile}`);
      const buf = fs.readFileSync(logoFile);
      assert.ok(buf.length > 2000, `Logo file too small: ${logoFile}`);
      assert.equal(buf.subarray(0, 4).toString("hex"), "89504e47", `Invalid PNG header: ${logoFile}`);

      if (club.zoomLogoPath) {
        zoomVariantCount++;
        const zoomFile = path.join(publicDir, club.zoomLogoPath.replace(/^\//, ""));
        assert.ok(fs.existsSync(zoomFile), `Missing Zoom-Out logo file: ${zoomFile}`);
        const zbuf = fs.readFileSync(zoomFile);
        assert.ok(zbuf.length > 2000, `Zoom-Out logo too small: ${zoomFile}`);
        assert.equal(zbuf.subarray(0, 4).toString("hex"), "89504e47", `Invalid PNG header: ${zoomFile}`);
      }
    }

    assert.equal(zoomVariantCount, 211, `Expected 211 verified Zoom-Out logos, got ${zoomVariantCount}`);
  });

  it("verifies CareerChain Top 100 dataset integrity, clubId links, filters, and progressive clues", () => {
    assert.ok(CAREER_PLAYERS.length >= 350, `Expected >= 350 career players, got ${CAREER_PLAYERS.length}`);
    const careerPlayerIds = new Set(CAREER_PLAYERS.map((p) => p.id));
    const clubIds = new Set(CLUBS.map((c) => c.id));
    assert.equal(careerPlayerIds.size, CAREER_PLAYERS.length, "Duplicate career player IDs detected");

    const activeCount = CAREER_PLAYERS.filter((p) => !p.isRetired).length;
    const retiredCount = CAREER_PLAYERS.filter((p) => p.isRetired).length;
    assert.ok(activeCount >= 150, `Expected >= 150 active career players, got ${activeCount}`);
    assert.ok(retiredCount >= 120, `Expected >= 120 retired legends, got ${retiredCount}`);

    for (const [pid, stops] of Object.entries(CAREER_PATHS)) {
      assert.ok(careerPlayerIds.has(pid), `Career path ${pid} missing from CAREER_PLAYERS`);
      assert.ok(stops.length >= 2, `Expected >= 2 stops for ${pid}, got ${stops.length}`);
      for (const stop of stops) {
        assert.ok(stop.clubName.trim().length > 0, `Empty clubName in ${pid}`);
        assert.ok(stop.years.trim().length > 0, `Empty years in ${pid}`);
        if (stop.clubId) {
          assert.ok(clubIds.has(stop.clubId), `Invalid clubId '${stop.clubId}' in ${pid}`);
          assert.ok(resolveCareerClubLogo(stop.clubId), `Could not resolve logo for ${stop.clubId}`);
        }
      }
    }

    const arda = CAREER_PLAYERS.find((p) => p.id === "arda-guler")!;
    assert.equal(getMaskedPlayerInitials("Hakan Çalhanoğlu"), "H•••• Ç•••••••••");

    const lvl1 = getCareerClues(arda, 1, false);
    assert.equal(lvl1.position, null);
    assert.equal(lvl1.country, null);
    assert.equal(lvl1.age, null);
    assert.equal(lvl1.initials, null);

    const lvl3 = getCareerClues(arda, 3, false);
    assert.equal(lvl3.position, "Orta Saha");
    assert.equal(lvl3.country?.code, "TR");
    assert.equal(lvl3.age, null);

    const revealed = getCareerClues(arda, 1, true);
    assert.equal(revealed.initials, "A••• G••••");
  });

  it("enforces QuizSession scoring, hint bounds, duplicate rejection, and click-to-continue invariants", () => {
    const deck = CAREER_PLAYERS.slice(0, 12);
    let session = createQuizSession<typeof deck[number], ReturnType<typeof evaluatePlayerGuess>>(
      deck,
      "classic",
    );
    const buildHistory = (
      t: typeof deck[number],
      idx: number,
      outcome: "won" | "lost" | "skipped",
      used: number,
      pts: number,
    ) => ({
      roundIndex: idx,
      itemId: t.id,
      title: t.name,
      subtitle: t.club,
      imagePath: t.photoPath,
      isPortrait: true,
      countryCode: t.countryCode,
      outcome,
      attemptsUsed: used,
      points: pts,
    });

    // Click-to-continue invariant: advancing while playing must be a no-op
    assert.equal(advanceQuizRound(session).finishedClassic, false);
    assert.equal(advanceQuizRound(session).state.roundIndex, 0);

    // Hint consumes 1 attempt and drops potential score 500 -> 400
    const hintRes = applyQuizHint(session);
    assert.equal(hintRes.applied, true);
    session = hintRes.state;
    assert.equal(getSessionMetrics(session).potentialPoints, 400);

    // Wrong guess consumes 1 more attempt (score now 300), duplicate is rejected
    const wrong = deck[1];
    const g1 = applyQuizGuess(
      session,
      wrong,
      (p) => p.id,
      (ev) => ev.guess.id,
      evaluatePlayerGuess,
      (ev) => ev.isCorrect,
      buildHistory,
    );
    assert.equal(g1.accepted, true);
    assert.equal(g1.outcome, "playing");
    session = g1.state;

    const dup = applyQuizGuess(
      session,
      wrong,
      (p) => p.id,
      (ev) => ev.guess.id,
      evaluatePlayerGuess,
      (ev) => ev.isCorrect,
      buildHistory,
    );
    assert.equal(dup.accepted, false);

    // Solving on 3rd total attempt (1 hint + 1 wrong guess + correct) awards 300 points
    const win = applyQuizGuess(
      session,
      deck[0],
      (p) => p.id,
      (ev) => ev.guess.id,
      evaluatePlayerGuess,
      (ev) => ev.isCorrect,
      buildHistory,
    );
    assert.equal(win.accepted, true);
    assert.equal(win.outcome, "won");
    assert.equal(win.earned, 300);
    session = win.state;
    assert.equal(session.streak, 1);

    // Advance cleanly to round 2 and test skip resetting streak
    const adv = advanceQuizRound(session);
    assert.equal(adv.finishedClassic, false);
    session = adv.state;
    assert.equal(session.roundIndex, 1);
    const skipped = applyQuizSkip(session, buildHistory);
    assert.equal(skipped.applied, true);
    assert.equal(skipped.state.streak, 0);
    assert.equal(skipped.state.history.at(-1)?.outcome, "skipped");
  });

  it("verifies all footballer portraits exist locally with valid image headers", () => {
    assert.ok(PLAYERS.length >= 15, `Expected players, got ${PLAYERS.length}`);
    const publicDir = path.resolve(process.cwd(), "public");
    for (const pl of PLAYERS) {
      const file = path.join(publicDir, pl.photoPath.replace(/^\//, ""));
      assert.ok(fs.existsSync(file), `Missing portrait: ${file}`);
      const buf = fs.readFileSync(file);
      assert.ok(buf.length > 2500, `Portrait too small: ${file}`);
      const isJpg = buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
      const isPng = buf.subarray(0, 4).toString("hex") === "89504e47";
      const isWebp = buf.subarray(0, 4).toString("ascii") === "RIFF";
      assert.ok(isJpg || isPng || isWebp, `Invalid image format for ${pl.id}`);
    }
  });
});
