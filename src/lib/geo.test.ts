import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import { CLUBS } from "../data/clubs.ts";
import { PLAYERS } from "../data/players.ts";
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

  it("verifies all 245 world clubs have valid metadata, Americas top-5 limits, and verified local PNG logos", () => {
    assert.equal(CLUBS.length, 245, `Expected 245 clubs, got ${CLUBS.length}`);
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

    assert.equal(zoomVariantCount, 9, `Expected 9 verified text-free Zoom-Out logos, got ${zoomVariantCount}`);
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
