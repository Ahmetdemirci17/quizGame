/**
 * Canonical list of the 100 biggest world football clubs present in `CLUBS`
 * (every club has a verified local 500×500 PNG crest in `public/logos/`).
 *
 * Distribution (100 total):
 * - England (18), Spain (12), Italy (12), Germany (12), France (8)
 * - Türkiye (5), Portugal (4), Netherlands (5), Belgium (4)
 * - Scotland / Greece / Eastern Europe (7)
 * - South America — Brazil & Argentina (7)
 * - North America MLS & Saudi Pro League (6)
 */
export const TOP_100_CLUB_IDS = [
  // England (18)
  "manchester-united",
  "liverpool",
  "arsenal",
  "chelsea",
  "manchester-city",
  "tottenham",
  "aston-villa",
  "newcastle",
  "everton",
  "west-ham",
  "leicester",
  "nottingham-forest",
  "leeds",
  "brighton",
  "crystal-palace",
  "fulham",
  "wolves",
  "southampton",
  // Spain (12)
  "real-madrid",
  "barcelona",
  "atletico-madrid",
  "sevilla",
  "valencia",
  "villarreal",
  "athletic-bilbao",
  "real-sociedad",
  "real-betis",
  "celta-vigo",
  "espanyol",
  "deportivo",
  // Italy (12)
  "juventus",
  "ac-milan",
  "inter",
  "napoli",
  "as-roma",
  "lazio",
  "fiorentina",
  "atalanta",
  "torino",
  "bologna",
  "parma",
  "udinese",
  // Germany (12)
  "bayern-munich",
  "borussia-dortmund",
  "bayer-leverkusen",
  "rb-leipzig",
  "eintracht-frankfurt",
  "schalke-04",
  "vfb-stuttgart",
  "werder-bremen",
  "wolfsburg",
  "monchengladbach",
  "hamburger-sv",
  "hoffenheim",
  // France (8)
  "psg",
  "marseille",
  "lyon",
  "monaco",
  "lille",
  "nice",
  "rennes",
  "lens",
  // Türkiye (5)
  "galatasaray",
  "fenerbahce",
  "besiktas",
  "trabzonspor",
  "basaksehir",
  // Portugal (4)
  "benfica",
  "porto",
  "sporting-cp",
  "braga",
  // Netherlands (5)
  "ajax",
  "psv",
  "feyenoord",
  "az-alkmaar",
  "twente",
  // Belgium (4)
  "club-brugge",
  "anderlecht",
  "genk",
  "standard-liege",
  // Scotland, Greece & Eastern Europe (7)
  "celtic",
  "rangers",
  "olympiacos",
  "panathinaikos",
  "aek-athens",
  "shakhtar-donetsk",
  "dinamo-zagreb",
  // South America (7)
  "flamengo",
  "palmeiras",
  "santos-br",
  "sao-paulo",
  "corinthians",
  "boca-juniors",
  "river-plate",
  // North America & Saudi Pro League (6)
  "inter-miami",
  "la-galaxy",
  "al-hilal",
  "al-nassr",
  "al-ittihad",
  "al-ahli-ksa",
] as const;

export const TOP_100_CLUB_ID_SET: ReadonlySet<string> = new Set<string>(TOP_100_CLUB_IDS);

export function isTop100Club(clubId: string): boolean {
  return TOP_100_CLUB_ID_SET.has(clubId);
}
