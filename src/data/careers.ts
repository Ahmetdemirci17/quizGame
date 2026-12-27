import { PLAYERS } from "./players.ts";
import { EUROPE_ACTIVE_CAREER_PLAYERS } from "./careerRoster/europeActive.ts";
import { GLOBAL_BRIDGE_CAREER_PLAYERS } from "./careerRoster/globalBridges.ts";
import { LEGEND_CAREER_PLAYERS } from "./careerRoster/legends.ts";
import { SUPER_LIG_CAREER_PLAYERS } from "./careerRoster/superLig.ts";
import type { CareerPlayer, CareerStop } from "./careerRoster/types.ts";

export type { CareerPlayer, CareerStop };

const BASE_PORTRAIT_CAREER_PATHS: Readonly<Record<string, readonly CareerStop[]>> = {
  "lionel-messi": [
    { clubName: "Barcelona", clubId: "barcelona", years: "2004–2021" },
    { clubName: "Paris Saint-Germain", clubId: "psg", years: "2021–2023" },
    { clubName: "Inter Miami", clubId: "inter-miami", years: "2023–" },
  ],
  "cristiano-ronaldo": [
    { clubName: "Sporting CP", clubId: "sporting-cp", years: "2002–2003" },
    { clubName: "Manchester United", clubId: "manchester-united", years: "2003–2009" },
    { clubName: "Real Madrid", clubId: "real-madrid", years: "2009–2018" },
    { clubName: "Juventus", clubId: "juventus", years: "2018–2021" },
    { clubName: "Manchester United", clubId: "manchester-united", years: "2021–2022" },
    { clubName: "Al-Nassr", clubId: "al-nassr", years: "2023–" },
  ],
  "kylian-mbappe": [
    { clubName: "AS Monaco", clubId: "monaco", years: "2015–2017" },
    { clubName: "Paris Saint-Germain", clubId: "psg", years: "2017–2024" },
    { clubName: "Real Madrid", clubId: "real-madrid", years: "2024–" },
  ],
  "erling-haaland": [
    { clubName: "Bryne FK", years: "2016–2017", monogram: "BFK", tint: "#DC2626" },
    { clubName: "Molde FK", years: "2017–2019", monogram: "MFK", tint: "#2563EB" },
    { clubName: "RB Salzburg", years: "2019–2020", monogram: "RBS", tint: "#E11D48" },
    { clubName: "Borussia Dortmund", clubId: "borussia-dortmund", years: "2020–2022" },
    { clubName: "Manchester City", clubId: "manchester-city", years: "2022–" },
  ],
  "jude-bellingham": [
    { clubName: "Birmingham City", clubId: "birmingham-city", years: "2019–2020" },
    { clubName: "Borussia Dortmund", clubId: "borussia-dortmund", years: "2020–2023" },
    { clubName: "Real Madrid", clubId: "real-madrid", years: "2023–" },
  ],
  "mohamed-salah": [
    { clubName: "FC Basel", years: "2012–2014", monogram: "FCB", tint: "#B91C1C" },
    { clubName: "Chelsea", clubId: "chelsea", years: "2014–2016" },
    { clubName: "Fiorentina", clubId: "fiorentina", years: "2015", loan: true },
    { clubName: "AS Roma", clubId: "as-roma", years: "2015–2017" },
    { clubName: "Liverpool", clubId: "liverpool", years: "2017–" },
  ],
  "kevin-de-bruyne": [
    { clubName: "KRC Genk", clubId: "genk", years: "2008–2012" },
    { clubName: "Chelsea", clubId: "chelsea", years: "2012–2014" },
    { clubName: "Werder Bremen", clubId: "werder-bremen", years: "2012–2013", loan: true },
    { clubName: "VfL Wolfsburg", clubId: "wolfsburg", years: "2014–2015" },
    { clubName: "Manchester City", clubId: "manchester-city", years: "2015–2025" },
    { clubName: "Napoli", clubId: "napoli", years: "2025–" },
  ],
  "rodri": [
    { clubName: "Villarreal", clubId: "villarreal", years: "2015–2018" },
    { clubName: "Atlético Madrid", clubId: "atletico-madrid", years: "2018–2019" },
    { clubName: "Manchester City", clubId: "manchester-city", years: "2019–" },
  ],
  "harry-kane": [
    { clubName: "Millwall", clubId: "millwall", years: "2012", loan: true },
    { clubName: "Norwich City", clubId: "norwich-city", years: "2012–2013", loan: true },
    { clubName: "Leicester City", clubId: "leicester", years: "2013", loan: true },
    { clubName: "Tottenham Hotspur", clubId: "tottenham", years: "2013–2023" },
    { clubName: "Bayern Münih", clubId: "bayern-munich", years: "2023–" },
  ],
  "robert-lewandowski": [
    { clubName: "Lech Poznań", years: "2008–2010", monogram: "LP", tint: "#1D4ED8" },
    { clubName: "Borussia Dortmund", clubId: "borussia-dortmund", years: "2010–2014" },
    { clubName: "Bayern Münih", clubId: "bayern-munich", years: "2014–2022" },
    { clubName: "Barcelona", clubId: "barcelona", years: "2022–" },
  ],
  "neymar": [
    { clubName: "Santos", clubId: "santos-br", years: "2009–2013" },
    { clubName: "Barcelona", clubId: "barcelona", years: "2013–2017" },
    { clubName: "Paris Saint-Germain", clubId: "psg", years: "2017–2023" },
    { clubName: "Al-Hilal", clubId: "al-hilal", years: "2023–2025" },
    { clubName: "Santos", clubId: "santos-br", years: "2025–" },
  ],
  "luka-modric": [
    { clubName: "Dinamo Zagreb", clubId: "dinamo-zagreb", years: "2003–2008" },
    { clubName: "Tottenham Hotspur", clubId: "tottenham", years: "2008–2012" },
    { clubName: "Real Madrid", clubId: "real-madrid", years: "2012–2025" },
    { clubName: "AC Milan", clubId: "ac-milan", years: "2025–" },
  ],
  "antoine-griezmann": [
    { clubName: "Real Sociedad", clubId: "real-sociedad", years: "2009–2014" },
    { clubName: "Atlético Madrid", clubId: "atletico-madrid", years: "2014–2019" },
    { clubName: "Barcelona", clubId: "barcelona", years: "2019–2021" },
    { clubName: "Atlético Madrid", clubId: "atletico-madrid", years: "2021–" },
  ],
  "thibaut-courtois": [
    { clubName: "KRC Genk", clubId: "genk", years: "2009–2011" },
    { clubName: "Atlético Madrid", clubId: "atletico-madrid", years: "2011–2014", loan: true },
    { clubName: "Chelsea", clubId: "chelsea", years: "2014–2018" },
    { clubName: "Real Madrid", clubId: "real-madrid", years: "2018–" },
  ],
  "alisson-becker": [
    { clubName: "Internacional", years: "2013–2016", monogram: "SCI", tint: "#DC2626" },
    { clubName: "AS Roma", clubId: "as-roma", years: "2016–2018" },
    { clubName: "Liverpool", clubId: "liverpool", years: "2018–" },
  ],
  "virgil-van-dijk": [
    { clubName: "FC Groningen", clubId: "groningen", years: "2011–2013" },
    { clubName: "Celtic", clubId: "celtic", years: "2013–2015" },
    { clubName: "Southampton", clubId: "southampton", years: "2015–2018" },
    { clubName: "Liverpool", clubId: "liverpool", years: "2018–" },
  ],
  "william-saliba": [
    { clubName: "Saint-Étienne", years: "2018–2020", monogram: "ASSE", tint: "#15803D" },
    { clubName: "OGC Nice", clubId: "nice", years: "2021", loan: true },
    { clubName: "Olympique Marsilya", clubId: "marseille", years: "2021–2022", loan: true },
    { clubName: "Arsenal", clubId: "arsenal", years: "2022–" },
  ],
  "achraf-hakimi": [
    { clubName: "Real Madrid", clubId: "real-madrid", years: "2017–2018" },
    { clubName: "Borussia Dortmund", clubId: "borussia-dortmund", years: "2018–2020", loan: true },
    { clubName: "Inter", clubId: "inter", years: "2020–2021" },
    { clubName: "Paris Saint-Germain", clubId: "psg", years: "2021–" },
  ],
  "rafael-leao": [
    { clubName: "Sporting CP", clubId: "sporting-cp", years: "2018" },
    { clubName: "Lille", clubId: "lille", years: "2018–2019" },
    { clubName: "AC Milan", clubId: "ac-milan", years: "2019–" },
  ],
  "julian-alvarez": [
    { clubName: "River Plate", clubId: "river-plate", years: "2018–2022" },
    { clubName: "Manchester City", clubId: "manchester-city", years: "2022–2024" },
    { clubName: "Atlético Madrid", clubId: "atletico-madrid", years: "2024–" },
  ],
  "ousmane-dembele": [
    { clubName: "Stade Rennais", clubId: "rennes", years: "2015–2016" },
    { clubName: "Borussia Dortmund", clubId: "borussia-dortmund", years: "2016–2017" },
    { clubName: "Barcelona", clubId: "barcelona", years: "2017–2023" },
    { clubName: "Paris Saint-Germain", clubId: "psg", years: "2023–" },
  ],
  "raphinha": [
    { clubName: "Vitória Guimarães", clubId: "vitoria-guimaraes", years: "2016–2018" },
    { clubName: "Sporting CP", clubId: "sporting-cp", years: "2018–2019" },
    { clubName: "Stade Rennais", clubId: "rennes", years: "2019–2020" },
    { clubName: "Leeds United", clubId: "leeds", years: "2020–2022" },
    { clubName: "Barcelona", clubId: "barcelona", years: "2022–" },
  ],
  "dani-olmo": [
    { clubName: "Dinamo Zagreb", clubId: "dinamo-zagreb", years: "2015–2020" },
    { clubName: "RB Leipzig", clubId: "rb-leipzig", years: "2020–2024" },
    { clubName: "Barcelona", clubId: "barcelona", years: "2024–" },
  ],
  "kvaratskhelia": [
    { clubName: "Rubin Kazan", years: "2019–2022", monogram: "RK", tint: "#991B1B" },
    { clubName: "Dinamo Batumi", years: "2022", monogram: "DB", tint: "#1E40AF" },
    { clubName: "Napoli", clubId: "napoli", years: "2022–2025" },
    { clubName: "Paris Saint-Germain", clubId: "psg", years: "2025–" },
  ],
  "viktor-gyokeres": [
    { clubName: "Brighton & Hove Albion", clubId: "brighton", years: "2018–2021" },
    { clubName: "Swansea City", clubId: "swansea-city", years: "2020–2021", loan: true },
    { clubName: "Coventry City", clubId: "coventry", years: "2021–2023" },
    { clubName: "Sporting CP", clubId: "sporting-cp", years: "2023–2025" },
    { clubName: "Arsenal", clubId: "arsenal", years: "2025–" },
  ],
  "joshua-kimmich": [
    { clubName: "VfB Stuttgart (Altyapı)", clubId: "vfb-stuttgart", years: "2007–2013", youth: true },
    { clubName: "RB Leipzig", clubId: "rb-leipzig", years: "2013–2015" },
    { clubName: "Bayern Münih", clubId: "bayern-munich", years: "2015–" },
  ],
  "donnarumma": [
    { clubName: "AC Milan", clubId: "ac-milan", years: "2015–2021" },
    { clubName: "Paris Saint-Germain", clubId: "psg", years: "2021–2025" },
    { clubName: "Manchester City", clubId: "manchester-city", years: "2025–" },
  ],
  "emiliano-martinez": [
    { clubName: "Arsenal", clubId: "arsenal", years: "2012–2020" },
    { clubName: "Getafe", clubId: "getafe", years: "2017–2018", loan: true },
    { clubName: "Reading", years: "2019", loan: true, monogram: "RFC", tint: "#1D4ED8" },
    { clubName: "Aston Villa", clubId: "aston-villa", years: "2020–" },
  ],
  "son-heung-min": [
    { clubName: "Hamburger SV", clubId: "hamburger-sv", years: "2010–2013" },
    { clubName: "Bayer Leverkusen", clubId: "bayer-leverkusen", years: "2013–2015" },
    { clubName: "Tottenham Hotspur", clubId: "tottenham", years: "2015–2025" },
    { clubName: "LAFC", clubId: "lafc", years: "2025–" },
  ],
  "bruno-fernandes": [
    { clubName: "Udinese", clubId: "udinese", years: "2013–2016" },
    { clubName: "Sampdoria", years: "2016–2017", monogram: "UC", tint: "#1E40AF" },
    { clubName: "Sporting CP", clubId: "sporting-cp", years: "2017–2020" },
    { clubName: "Manchester United", clubId: "manchester-united", years: "2020–" },
  ],
  "martin-odegaard": [
    { clubName: "Strømsgodset", years: "2014", monogram: "SIF", tint: "#1E3A8A" },
    { clubName: "Real Madrid", clubId: "real-madrid", years: "2015–2021" },
    { clubName: "Real Sociedad", clubId: "real-sociedad", years: "2019–2020", loan: true },
    { clubName: "Arsenal", clubId: "arsenal", years: "2021–" },
  ],
  "bernardo-silva": [
    { clubName: "Benfica", clubId: "benfica", years: "2013–2014" },
    { clubName: "AS Monaco", clubId: "monaco", years: "2014–2017" },
    { clubName: "Manchester City", clubId: "manchester-city", years: "2017–" },
  ],
  "alexander-isak": [
    { clubName: "AIK", years: "2016", monogram: "AIK", tint: "#111827" },
    { clubName: "Borussia Dortmund", clubId: "borussia-dortmund", years: "2017–2019" },
    { clubName: "Willem II", clubId: "willem-ii", years: "2019", loan: true },
    { clubName: "Real Sociedad", clubId: "real-sociedad", years: "2019–2022" },
    { clubName: "Newcastle United", clubId: "newcastle", years: "2022–2025" },
    { clubName: "Liverpool", clubId: "liverpool", years: "2025–" },
  ],
  "arda-guler": [
    { clubName: "Gençlerbirliği (Altyapı)", clubId: "genclerbirligi", years: "2014–2019", youth: true },
    { clubName: "Fenerbahçe", clubId: "fenerbahce", years: "2021–2023" },
    { clubName: "Real Madrid", clubId: "real-madrid", years: "2023–" },
  ],
  "hakan-calhanoglu": [
    { clubName: "Karlsruher SC", years: "2011–2013", monogram: "KSC", tint: "#1D4ED8" },
    { clubName: "Hamburger SV", clubId: "hamburger-sv", years: "2013–2014" },
    { clubName: "Bayer Leverkusen", clubId: "bayer-leverkusen", years: "2014–2017" },
    { clubName: "AC Milan", clubId: "ac-milan", years: "2017–2021" },
    { clubName: "Inter", clubId: "inter", years: "2021–" },
  ],
  "ferdi-kadioglu": [
    { clubName: "NEC Nijmegen", clubId: "nec-nijmegen", years: "2016–2018" },
    { clubName: "Fenerbahçe", clubId: "fenerbahce", years: "2018–2024" },
    { clubName: "Brighton & Hove Albion", clubId: "brighton", years: "2024–" },
  ],
  "orkun-kokcu": [
    { clubName: "Feyenoord", clubId: "feyenoord", years: "2018–2023" },
    { clubName: "Benfica", clubId: "benfica", years: "2023–2025" },
    { clubName: "Beşiktaş", clubId: "besiktas", years: "2025–" },
  ],
  "kerem-akturkoglu": [
    { clubName: "24 Erzincanspor", years: "2019–2020", monogram: "24E", tint: "#B91C1C" },
    { clubName: "Galatasaray", clubId: "galatasaray", years: "2020–2024" },
    { clubName: "Benfica", clubId: "benfica", years: "2024–2025" },
    { clubName: "Fenerbahçe", clubId: "fenerbahce", years: "2025–" },
  ],
  "baris-alper-yilmaz": [
    { clubName: "Ankara Demirspor", years: "2017–2020", monogram: "AD", tint: "#1D4ED8" },
    { clubName: "Keçiörengücü", years: "2020–2021", monogram: "KG", tint: "#7C3AED" },
    { clubName: "Galatasaray", clubId: "galatasaray", years: "2021–" },
  ],
  "merih-demiral": [
    { clubName: "Alanyaspor", clubId: "alanyaspor", years: "2018–2019" },
    { clubName: "Sassuolo", clubId: "sassuolo", years: "2019" },
    { clubName: "Juventus", clubId: "juventus", years: "2019–2021" },
    { clubName: "Atalanta", clubId: "atalanta", years: "2021–2023" },
    { clubName: "Al-Ahli", clubId: "al-ahli-ksa", years: "2023–" },
  ],
  "caglar-soyuncu": [
    { clubName: "Altınordu", years: "2014–2016", monogram: "ALT", tint: "#DC2626" },
    { clubName: "SC Freiburg", clubId: "sc-freiburg", years: "2016–2018" },
    { clubName: "Leicester City", clubId: "leicester", years: "2018–2023" },
    { clubName: "Atlético Madrid", clubId: "atletico-madrid", years: "2023–2024" },
    { clubName: "Fenerbahçe", clubId: "fenerbahce", years: "2024–" },
  ],
  "victor-osimhen": [
    { clubName: "VfL Wolfsburg", clubId: "wolfsburg", years: "2017–2019" },
    { clubName: "Charleroi", clubId: "charleroi", years: "2018–2019", loan: true },
    { clubName: "Lille", clubId: "lille", years: "2019–2020" },
    { clubName: "Napoli", clubId: "napoli", years: "2020–2024" },
    { clubName: "Galatasaray", clubId: "galatasaray", years: "2024–" },
  ],
  "mauro-icardi": [
    { clubName: "Sampdoria", years: "2012–2013", monogram: "UC", tint: "#1E40AF" },
    { clubName: "Inter", clubId: "inter", years: "2013–2020" },
    { clubName: "Paris Saint-Germain", clubId: "psg", years: "2019–2022" },
    { clubName: "Galatasaray", clubId: "galatasaray", years: "2022–" },
  ],
  "fernando-muslera": [
    { clubName: "Wanderers", years: "2004–2007", monogram: "MW", tint: "#1F2937" },
    { clubName: "Lazio", clubId: "lazio", years: "2007–2011" },
    { clubName: "Galatasaray", clubId: "galatasaray", years: "2011–2025" },
    { clubName: "Estudiantes LP", years: "2025–", monogram: "ELP", tint: "#B91C1C" },
  ],
  "lucas-torreira": [
    { clubName: "Sampdoria", years: "2016–2018", monogram: "UC", tint: "#1E40AF" },
    { clubName: "Arsenal", clubId: "arsenal", years: "2018–2022" },
    { clubName: "Atlético Madrid", clubId: "atletico-madrid", years: "2020–2021", loan: true },
    { clubName: "Fiorentina", clubId: "fiorentina", years: "2021–2022", loan: true },
    { clubName: "Galatasaray", clubId: "galatasaray", years: "2022–" },
  ],
  "edin-dzeko": [
    { clubName: "VfL Wolfsburg", clubId: "wolfsburg", years: "2007–2011" },
    { clubName: "Manchester City", clubId: "manchester-city", years: "2011–2015" },
    { clubName: "AS Roma", clubId: "as-roma", years: "2015–2021" },
    { clubName: "Inter", clubId: "inter", years: "2021–2023" },
    { clubName: "Fenerbahçe", clubId: "fenerbahce", years: "2023–2025" },
    { clubName: "Fiorentina", clubId: "fiorentina", years: "2025–" },
  ],
  "dusan-tadic": [
    { clubName: "FC Groningen", clubId: "groningen", years: "2010–2012" },
    { clubName: "FC Twente", clubId: "twente", years: "2012–2014" },
    { clubName: "Southampton", clubId: "southampton", years: "2014–2018" },
    { clubName: "Ajax", clubId: "ajax", years: "2018–2023" },
    { clubName: "Fenerbahçe", clubId: "fenerbahce", years: "2023–2025" },
    { clubName: "Al-Wahda", years: "2025–", monogram: "ALW", tint: "#9F1239" },
  ],
  "rafa-silva": [
    { clubName: "Feirense", years: "2012–2013", monogram: "CDF", tint: "#1D4ED8" },
    { clubName: "SC Braga", clubId: "braga", years: "2013–2016" },
    { clubName: "Benfica", clubId: "benfica", years: "2016–2024" },
    { clubName: "Beşiktaş", clubId: "besiktas", years: "2024–" },
  ],
};

const BASE_PORTRAIT_CAREER_PLAYERS: readonly CareerPlayer[] = PLAYERS.filter((player) =>
  Boolean(BASE_PORTRAIT_CAREER_PATHS[player.id]?.length),
).map((player) => ({
  ...player,
  isRetired: false,
  stops: BASE_PORTRAIT_CAREER_PATHS[player.id],
}));

/**
 * Full curated pool of active stars and retired legends covering all Top 100 world clubs.
 */
export const CAREER_ROSTER: readonly CareerPlayer[] = [
  ...BASE_PORTRAIT_CAREER_PLAYERS,
  ...EUROPE_ACTIVE_CAREER_PLAYERS,
  ...LEGEND_CAREER_PLAYERS,
  ...SUPER_LIG_CAREER_PLAYERS,
  ...GLOBAL_BRIDGE_CAREER_PLAYERS,
];

/**
 * Lookup map of chronological career stops by footballer ID.
 */
export const CAREER_PATHS: Readonly<Record<string, readonly CareerStop[]>> = Object.fromEntries(
  CAREER_ROSTER.map((player) => [player.id, player.stops]),
);

