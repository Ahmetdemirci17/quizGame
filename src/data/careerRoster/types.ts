import { CLUBS, type CountryCode, type GeoRegion } from "../clubs.ts";
import { PLAYERS, type Player, type PlayerPosition } from "../players.ts";

export interface CareerStop {
  clubName: string;
  clubId?: string;
  years: string;
  loan?: boolean;
  youth?: boolean;
  monogram?: string;
  tint?: string;
}

export interface CareerPlayer extends Omit<Player, "photoPath"> {
  photoPath?: string;
  isRetired: boolean;
  stops: readonly CareerStop[];
}

export const COUNTRY_META: Readonly<Record<CountryCode, { name: string; region: GeoRegion }>> = {
  TR: { name: "Türkiye", region: "turkey_balkans" },
  GB: { name: "İngiltere", region: "british_isles" },
  SCO: { name: "İskoçya", region: "british_isles" },
  WLS: { name: "Galler", region: "british_isles" },
  IE: { name: "İrlanda", region: "british_isles" },
  NIR: { name: "Kuzey İrlanda", region: "british_isles" },
  ES: { name: "İspanya", region: "iberia" },
  PT: { name: "Portekiz", region: "iberia" },
  IT: { name: "İtalya", region: "mediterranean" },
  GR: { name: "Yunanistan", region: "mediterranean" },
  DE: { name: "Almanya", region: "central_europe" },
  AT: { name: "Avusturya", region: "central_europe" },
  CH: { name: "İsviçre", region: "central_europe" },
  PL: { name: "Polonya", region: "central_europe" },
  CZ: { name: "Çekya", region: "central_europe" },
  SK: { name: "Slovakya", region: "central_europe" },
  HU: { name: "Macaristan", region: "central_europe" },
  SI: { name: "Slovenya", region: "central_europe" },
  FR: { name: "Fransa", region: "west_europe" },
  NL: { name: "Hollanda", region: "benelux" },
  BE: { name: "Belçika", region: "benelux" },
  NO: { name: "Norveç", region: "nordic" },
  SE: { name: "İsveç", region: "nordic" },
  DK: { name: "Danimarka", region: "nordic" },
  FI: { name: "Finlandiya", region: "nordic" },
  IS: { name: "İzlanda", region: "nordic" },
  HR: { name: "Hırvatistan", region: "turkey_balkans" },
  RS: { name: "Sırbistan", region: "turkey_balkans" },
  BA: { name: "Bosna-Hersek", region: "turkey_balkans" },
  ME: { name: "Karadağ", region: "turkey_balkans" },
  MK: { name: "Kuzey Makedonya", region: "turkey_balkans" },
  AL: { name: "Arnavutluk", region: "turkey_balkans" },
  XK: { name: "Kosova", region: "turkey_balkans" },
  RO: { name: "Romanya", region: "turkey_balkans" },
  BG: { name: "Bulgaristan", region: "turkey_balkans" },
  UA: { name: "Ukrayna", region: "east_europe" },
  RU: { name: "Rusya", region: "east_europe" },
  AZ: { name: "Azerbaycan", region: "caucasus_turkey" },
  GE: { name: "Gürcistan", region: "caucasus_turkey" },
  AM: { name: "Ermenistan", region: "caucasus_turkey" },
  BR: { name: "Brezilya", region: "south_america" },
  AR: { name: "Arjantin", region: "south_america" },
  UY: { name: "Uruguay", region: "south_america" },
  CO: { name: "Kolombiya", region: "south_america" },
  CL: { name: "Şili", region: "south_america" },
  EC: { name: "Ekvador", region: "south_america" },
  PY: { name: "Paraguay", region: "south_america" },
  PE: { name: "Peru", region: "south_america" },
  VE: { name: "Venezuela", region: "south_america" },
  US: { name: "ABD", region: "north_america" },
  CA: { name: "Kanada", region: "north_america" },
  MX: { name: "Meksika", region: "north_america" },
  CR: { name: "Kosta Rika", region: "north_america" },
  JM: { name: "Jamaika", region: "north_america" },
  SA: { name: "Suudi Arabistan", region: "middle_east" },
  IR: { name: "İran", region: "middle_east" },
  EG: { name: "Mısır", region: "africa" },
  MA: { name: "Fas", region: "africa" },
  NG: { name: "Nijerya", region: "africa" },
  CI: { name: "Fildişi Sahili", region: "africa" },
  CM: { name: "Kamerun", region: "africa" },
  SN: { name: "Senegal", region: "africa" },
  GH: { name: "Gana", region: "africa" },
  DZ: { name: "Cezayir", region: "africa" },
  GA: { name: "Gabon", region: "africa" },
  GN: { name: "Gine", region: "africa" },
  ML: { name: "Mali", region: "africa" },
  TG: { name: "Togo", region: "africa" },
  CD: { name: "DR Kongo", region: "africa" },
  TN: { name: "Tunus", region: "africa" },
  LY: { name: "Libya", region: "africa" },
  LR: { name: "Liberya", region: "africa" },
  KR: { name: "Güney Kore", region: "asia" },
  JP: { name: "Japonya", region: "asia" },
  AU: { name: "Avustralya", region: "asia" },
  NZ: { name: "Yeni Zelanda", region: "asia" },
  UZ: { name: "Özbekistan", region: "asia" },
};

const CLUB_BY_ID = new Map(CLUBS.map((club) => [club.id, club]));
const PORTRAIT_BY_ID = new Map(PLAYERS.map((player) => [player.id, player.photoPath]));

const POSITION_LINE: Readonly<Record<PlayerPosition, 1 | 2 | 3 | 4>> = {
  Kaleci: 1,
  Defans: 2,
  "Orta Saha": 3,
  Forvet: 4,
};

/**
 * Helper for creating a career stop backed by an official club in `CLUBS`.
 */
export function c(
  clubId: string,
  years: string,
  loan = false,
  customName?: string,
): CareerStop {
  const club = CLUB_BY_ID.get(clubId);
  return {
    clubName: customName ?? club?.name ?? clubId,
    clubId,
    years,
    ...(loan ? { loan: true } : {}),
  };
}

/**
 * Helper for clubs outside the 254-club crest pool (displays monogram shield).
 */
export function ext(
  clubName: string,
  years: string,
  monogram: string,
  tint: string,
  loan = false,
): CareerStop {
  return {
    clubName,
    years,
    monogram,
    tint,
    ...(loan ? { loan: true } : {}),
  };
}

export interface CareerPlayerInput {
  id: string;
  name: string;
  cc: CountryCode;
  pos: PlayerPosition;
  born: number;
  cm: number;
  retired?: boolean;
  club?: string;
  league?: string;
  aliases?: string[];
  stops: readonly CareerStop[];
}

export function defineCareerPlayer(input: CareerPlayerInput): CareerPlayer {
  const meta = COUNTRY_META[input.cc];
  const isRetired = Boolean(input.retired);

  let club = input.club;
  let league = input.league;

  if (isRetired) {
    club = club ?? "Emekli";
    league = league ?? "Emekli";
  } else if (!club || !league) {
    const lastStop = input.stops[input.stops.length - 1];
    const resolvedClub = lastStop?.clubId ? CLUB_BY_ID.get(lastStop.clubId) : undefined;
    club = club ?? resolvedClub?.name ?? lastStop?.clubName ?? "Serbest";
    league = league ?? resolvedClub?.league ?? "Diğer Lig";
  }

  // Auto-add surname token as an alias when multi-word so quick surname searches always rank well
  const parts = input.name.trim().split(/\s+/);
  const autoAliases = new Set<string>(input.aliases ?? []);
  if (parts.length > 1) {
    const last = parts[parts.length - 1];
    if (last.length >= 3) autoAliases.add(last);
  }

  return {
    id: input.id,
    name: input.name,
    country: meta.name,
    countryCode: input.cc,
    region: meta.region,
    club,
    league,
    position: input.pos,
    positionLine: POSITION_LINE[input.pos],
    birthYear: input.born,
    heightCm: input.cm,
    photoPath: PORTRAIT_BY_ID.get(input.id),
    isRetired,
    aliases: Array.from(autoAliases),
    stops: input.stops,
  };
}
