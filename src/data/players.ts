import type { CountryCode, GeoRegion } from './clubs';

export type PlayerPosition = 'Kaleci' | 'Defans' | 'Orta Saha' | 'Forvet';

export interface Player {
  id: string;
  name: string;
  country: string;
  countryCode: CountryCode;
  region: GeoRegion;
  club: string;
  league: string;
  position: PlayerPosition;
  positionLine: 1 | 2 | 3 | 4;
  birthYear: number;
  heightCm: number;
  photoPath: string;
  aliases: string[];
}

export const PLAYERS: readonly Player[] = [
  {
    "id": "lionel-messi",
    "name": "Lionel Messi",
    "country": "Arjantin",
    "countryCode": "AR",
    "region": "south_america",
    "club": "Inter Miami",
    "league": "MLS",
    "position": "Forvet",
    "positionLine": 4,
    "birthYear": 1987,
    "heightCm": 170,
    "aliases": [
      "messi",
      "leo"
    ],
    "photoPath": "/players/lionel-messi.jpg"
  },
  {
    "id": "cristiano-ronaldo",
    "name": "Cristiano Ronaldo",
    "country": "Portekiz",
    "countryCode": "PT",
    "region": "iberia",
    "club": "Al-Nassr",
    "league": "Saudi Pro League",
    "position": "Forvet",
    "positionLine": 4,
    "birthYear": 1985,
    "heightCm": 187,
    "aliases": [
      "cr7",
      "ronaldo"
    ],
    "photoPath": "/players/cristiano-ronaldo.jpg"
  },
  {
    "id": "kylian-mbappe",
    "name": "Kylian Mbappé",
    "country": "Fransa",
    "countryCode": "FR",
    "region": "west_europe",
    "club": "Real Madrid",
    "league": "LaLiga",
    "position": "Forvet",
    "positionLine": 4,
    "birthYear": 1998,
    "heightCm": 178,
    "aliases": [
      "mbappe"
    ],
    "photoPath": "/players/kylian-mbappe.jpg"
  },
  {
    "id": "erling-haaland",
    "name": "Erling Haaland",
    "country": "Norveç",
    "countryCode": "NO",
    "region": "nordic",
    "club": "Manchester City",
    "league": "Premier League",
    "position": "Forvet",
    "positionLine": 4,
    "birthYear": 2000,
    "heightCm": 194,
    "aliases": [
      "haaland"
    ],
    "photoPath": "/players/erling-haaland.jpg"
  },
  {
    "id": "jude-bellingham",
    "name": "Jude Bellingham",
    "country": "İngiltere",
    "countryCode": "GB",
    "region": "british_isles",
    "club": "Real Madrid",
    "league": "LaLiga",
    "position": "Orta Saha",
    "positionLine": 3,
    "birthYear": 2003,
    "heightCm": 186,
    "aliases": [
      "bellingham"
    ],
    "photoPath": "/players/jude-bellingham.jpg"
  },
  {
    "id": "vinicius-junior",
    "name": "Vinícius Júnior",
    "country": "Brezilya",
    "countryCode": "BR",
    "region": "south_america",
    "club": "Real Madrid",
    "league": "LaLiga",
    "position": "Forvet",
    "positionLine": 4,
    "birthYear": 2000,
    "heightCm": 176,
    "aliases": [
      "vini",
      "vinicius"
    ],
    "photoPath": "/players/vinicius-junior.jpg"
  },
  {
    "id": "lamine-yamal",
    "name": "Lamine Yamal",
    "country": "İspanya",
    "countryCode": "ES",
    "region": "iberia",
    "club": "Barcelona",
    "league": "LaLiga",
    "position": "Forvet",
    "positionLine": 4,
    "birthYear": 2007,
    "heightCm": 180,
    "aliases": [
      "yamal"
    ],
    "photoPath": "/players/lamine-yamal.jpg"
  },
  {
    "id": "mohamed-salah",
    "name": "Mohamed Salah",
    "country": "Mısır",
    "countryCode": "EG",
    "region": "africa",
    "club": "Liverpool",
    "league": "Premier League",
    "position": "Forvet",
    "positionLine": 4,
    "birthYear": 1992,
    "heightCm": 175,
    "aliases": [
      "salah",
      "mo salah"
    ],
    "photoPath": "/players/mohamed-salah.jpg"
  },
  {
    "id": "kevin-de-bruyne",
    "name": "Kevin De Bruyne",
    "country": "Belçika",
    "countryCode": "BE",
    "region": "benelux",
    "club": "Napoli",
    "league": "Serie A",
    "position": "Orta Saha",
    "positionLine": 3,
    "birthYear": 1991,
    "heightCm": 181,
    "aliases": [
      "kdb",
      "de bruyne"
    ],
    "photoPath": "/players/kevin-de-bruyne.jpg"
  },
  {
    "id": "rodri",
    "name": "Rodri",
    "country": "İspanya",
    "countryCode": "ES",
    "region": "iberia",
    "club": "Manchester City",
    "league": "Premier League",
    "position": "Orta Saha",
    "positionLine": 3,
    "birthYear": 1996,
    "heightCm": 191,
    "aliases": [
      "rodrigo"
    ],
    "photoPath": "/players/rodri.jpg"
  },
  {
    "id": "harry-kane",
    "name": "Harry Kane",
    "country": "İngiltere",
    "countryCode": "GB",
    "region": "british_isles",
    "club": "Bayern Münih",
    "league": "Bundesliga",
    "position": "Forvet",
    "positionLine": 4,
    "birthYear": 1993,
    "heightCm": 188,
    "aliases": [
      "kane"
    ],
    "photoPath": "/players/harry-kane.jpg"
  },
  {
    "id": "robert-lewandowski",
    "name": "Robert Lewandowski",
    "country": "Polonya",
    "countryCode": "PL",
    "region": "central_europe",
    "club": "Barcelona",
    "league": "LaLiga",
    "position": "Forvet",
    "positionLine": 4,
    "birthYear": 1988,
    "heightCm": 185,
    "aliases": [
      "lewa",
      "lewandowski"
    ],
    "photoPath": "/players/robert-lewandowski.jpg"
  },
  {
    "id": "neymar",
    "name": "Neymar",
    "country": "Brezilya",
    "countryCode": "BR",
    "region": "south_america",
    "club": "Santos",
    "league": "Brasileirão",
    "position": "Forvet",
    "positionLine": 4,
    "birthYear": 1992,
    "heightCm": 175,
    "aliases": [
      "neymar jr"
    ],
    "photoPath": "/players/neymar.jpg"
  },
  {
    "id": "luka-modric",
    "name": "Luka Modrić",
    "country": "Hırvatistan",
    "countryCode": "HR",
    "region": "turkey_balkans",
    "club": "AC Milan",
    "league": "Serie A",
    "position": "Orta Saha",
    "positionLine": 3,
    "birthYear": 1985,
    "heightCm": 172,
    "aliases": [
      "modric"
    ],
    "photoPath": "/players/luka-modric.jpg"
  },
  {
    "id": "antoine-griezmann",
    "name": "Antoine Griezmann",
    "country": "Fransa",
    "countryCode": "FR",
    "region": "west_europe",
    "club": "Atlético Madrid",
    "league": "LaLiga",
    "position": "Forvet",
    "positionLine": 4,
    "birthYear": 1991,
    "heightCm": 176,
    "aliases": [
      "griezmann"
    ],
    "photoPath": "/players/antoine-griezmann.jpg"
  },
  {
    "id": "bukayo-saka",
    "name": "Bukayo Saka",
    "country": "İngiltere",
    "countryCode": "GB",
    "region": "british_isles",
    "club": "Arsenal",
    "league": "Premier League",
    "position": "Forvet",
    "positionLine": 4,
    "birthYear": 2001,
    "heightCm": 178,
    "aliases": [
      "saka"
    ],
    "photoPath": "/players/bukayo-saka.jpg"
  },
  {
    "id": "cole-palmer",
    "name": "Cole Palmer",
    "country": "İngiltere",
    "countryCode": "GB",
    "region": "british_isles",
    "club": "Chelsea",
    "league": "Premier League",
    "position": "Orta Saha",
    "positionLine": 3,
    "birthYear": 2002,
    "heightCm": 185,
    "aliases": [
      "palmer"
    ],
    "photoPath": "/players/cole-palmer.jpg"
  },
  {
    "id": "phil-foden",
    "name": "Phil Foden",
    "country": "İngiltere",
    "countryCode": "GB",
    "region": "british_isles",
    "club": "Manchester City",
    "league": "Premier League",
    "position": "Orta Saha",
    "positionLine": 3,
    "birthYear": 2000,
    "heightCm": 171,
    "aliases": [
      "foden"
    ],
    "photoPath": "/players/phil-foden.jpg"
  },
  {
    "id": "florian-wirtz",
    "name": "Florian Wirtz",
    "country": "Almanya",
    "countryCode": "DE",
    "region": "central_europe",
    "club": "Liverpool",
    "league": "Premier League",
    "position": "Orta Saha",
    "positionLine": 3,
    "birthYear": 2003,
    "heightCm": 177,
    "aliases": [
      "wirtz"
    ],
    "photoPath": "/players/florian-wirtz.jpg"
  },
  {
    "id": "jamal-musiala",
    "name": "Jamal Musiala",
    "country": "Almanya",
    "countryCode": "DE",
    "region": "central_europe",
    "club": "Bayern Münih",
    "league": "Bundesliga",
    "position": "Orta Saha",
    "positionLine": 3,
    "birthYear": 2003,
    "heightCm": 184,
    "aliases": [
      "musiala"
    ],
    "photoPath": "/players/jamal-musiala.jpg"
  },
  {
    "id": "pedri",
    "name": "Pedri",
    "country": "İspanya",
    "countryCode": "ES",
    "region": "iberia",
    "club": "Barcelona",
    "league": "LaLiga",
    "position": "Orta Saha",
    "positionLine": 3,
    "birthYear": 2002,
    "heightCm": 174,
    "aliases": [
      "pedri gonzalez"
    ],
    "photoPath": "/players/pedri.jpg"
  },
  {
    "id": "gavi",
    "name": "Gavi",
    "country": "İspanya",
    "countryCode": "ES",
    "region": "iberia",
    "club": "Barcelona",
    "league": "LaLiga",
    "position": "Orta Saha",
    "positionLine": 3,
    "birthYear": 2004,
    "heightCm": 173,
    "aliases": [
      "pablo gavi"
    ],
    "photoPath": "/players/gavi.jpg"
  },
  {
    "id": "federico-valverde",
    "name": "Federico Valverde",
    "country": "Uruguay",
    "countryCode": "UY",
    "region": "south_america",
    "club": "Real Madrid",
    "league": "LaLiga",
    "position": "Orta Saha",
    "positionLine": 3,
    "birthYear": 1998,
    "heightCm": 182,
    "aliases": [
      "valverde",
      "fede"
    ],
    "photoPath": "/players/federico-valverde.jpg"
  },
  {
    "id": "thibaut-courtois",
    "name": "Thibaut Courtois",
    "country": "Belçika",
    "countryCode": "BE",
    "region": "benelux",
    "club": "Real Madrid",
    "league": "LaLiga",
    "position": "Kaleci",
    "positionLine": 1,
    "birthYear": 1992,
    "heightCm": 200,
    "aliases": [
      "courtois"
    ],
    "photoPath": "/players/thibaut-courtois.jpg"
  },
  {
    "id": "alisson-becker",
    "name": "Alisson Becker",
    "country": "Brezilya",
    "countryCode": "BR",
    "region": "south_america",
    "club": "Liverpool",
    "league": "Premier League",
    "position": "Kaleci",
    "positionLine": 1,
    "birthYear": 1992,
    "heightCm": 193,
    "aliases": [
      "alisson"
    ],
    "photoPath": "/players/alisson-becker.jpg"
  },
  {
    "id": "virgil-van-dijk",
    "name": "Virgil van Dijk",
    "country": "Hollanda",
    "countryCode": "NL",
    "region": "benelux",
    "club": "Liverpool",
    "league": "Premier League",
    "position": "Defans",
    "positionLine": 2,
    "birthYear": 1991,
    "heightCm": 195,
    "aliases": [
      "van dijk",
      "vvd"
    ],
    "photoPath": "/players/virgil-van-dijk.jpg"
  },
  {
    "id": "william-saliba",
    "name": "William Saliba",
    "country": "Fransa",
    "countryCode": "FR",
    "region": "west_europe",
    "club": "Arsenal",
    "league": "Premier League",
    "position": "Defans",
    "positionLine": 2,
    "birthYear": 2001,
    "heightCm": 192,
    "aliases": [
      "saliba"
    ],
    "photoPath": "/players/william-saliba.jpg"
  },
  {
    "id": "achraf-hakimi",
    "name": "Achraf Hakimi",
    "country": "Fas",
    "countryCode": "MA",
    "region": "africa",
    "club": "Paris Saint-Germain",
    "league": "Ligue 1",
    "position": "Defans",
    "positionLine": 2,
    "birthYear": 1998,
    "heightCm": 181,
    "aliases": [
      "hakimi"
    ],
    "photoPath": "/players/achraf-hakimi.jpg"
  },
  {
    "id": "rafael-leao",
    "name": "Rafael Leão",
    "country": "Portekiz",
    "countryCode": "PT",
    "region": "iberia",
    "club": "AC Milan",
    "league": "Serie A",
    "position": "Forvet",
    "positionLine": 4,
    "birthYear": 1999,
    "heightCm": 188,
    "aliases": [
      "leao"
    ],
    "photoPath": "/players/rafael-leao.jpg"
  },
  {
    "id": "lautaro-martinez",
    "name": "Lautaro Martínez",
    "country": "Arjantin",
    "countryCode": "AR",
    "region": "south_america",
    "club": "Inter",
    "league": "Serie A",
    "position": "Forvet",
    "positionLine": 4,
    "birthYear": 1997,
    "heightCm": 174,
    "aliases": [
      "lautaro"
    ],
    "photoPath": "/players/lautaro-martinez.jpg"
  },
  {
    "id": "julian-alvarez",
    "name": "Julián Álvarez",
    "country": "Arjantin",
    "countryCode": "AR",
    "region": "south_america",
    "club": "Atlético Madrid",
    "league": "LaLiga",
    "position": "Forvet",
    "positionLine": 4,
    "birthYear": 2000,
    "heightCm": 170,
    "aliases": [
      "alvarez",
      "julian"
    ],
    "photoPath": "/players/julian-alvarez.jpg"
  },
  {
    "id": "ousmane-dembele",
    "name": "Ousmane Dembélé",
    "country": "Fransa",
    "countryCode": "FR",
    "region": "west_europe",
    "club": "Paris Saint-Germain",
    "league": "Ligue 1",
    "position": "Forvet",
    "positionLine": 4,
    "birthYear": 1997,
    "heightCm": 178,
    "aliases": [
      "dembele"
    ],
    "photoPath": "/players/ousmane-dembele.jpg"
  },
  {
    "id": "raphinha",
    "name": "Raphinha",
    "country": "Brezilya",
    "countryCode": "BR",
    "region": "south_america",
    "club": "Barcelona",
    "league": "LaLiga",
    "position": "Forvet",
    "positionLine": 4,
    "birthYear": 1996,
    "heightCm": 176,
    "aliases": [
      "raphinha"
    ],
    "photoPath": "/players/raphinha.jpg"
  },
  {
    "id": "dani-olmo",
    "name": "Dani Olmo",
    "country": "İspanya",
    "countryCode": "ES",
    "region": "iberia",
    "club": "Barcelona",
    "league": "LaLiga",
    "position": "Orta Saha",
    "positionLine": 3,
    "birthYear": 1998,
    "heightCm": 179,
    "aliases": [
      "olmo"
    ],
    "photoPath": "/players/dani-olmo.jpg"
  },
  {
    "id": "nico-williams",
    "name": "Nico Williams",
    "country": "İspanya",
    "countryCode": "ES",
    "region": "iberia",
    "club": "Athletic Bilbao",
    "league": "LaLiga",
    "position": "Forvet",
    "positionLine": 4,
    "birthYear": 2002,
    "heightCm": 181,
    "aliases": [
      "williams"
    ],
    "photoPath": "/players/nico-williams.jpg"
  },
  {
    "id": "kvaratskhelia",
    "name": "Khvicha Kvaratskhelia",
    "country": "Gürcistan",
    "countryCode": "GE",
    "region": "caucasus_turkey",
    "club": "Paris Saint-Germain",
    "league": "Ligue 1",
    "position": "Forvet",
    "positionLine": 4,
    "birthYear": 2001,
    "heightCm": 183,
    "aliases": [
      "kvara"
    ],
    "photoPath": "/players/kvaratskhelia.png"
  },
  {
    "id": "viktor-gyokeres",
    "name": "Viktor Gyökeres",
    "country": "İsveç",
    "countryCode": "SE",
    "region": "nordic",
    "club": "Arsenal",
    "league": "Premier League",
    "position": "Forvet",
    "positionLine": 4,
    "birthYear": 1998,
    "heightCm": 189,
    "aliases": [
      "gyokeres"
    ],
    "photoPath": "/players/viktor-gyokeres.jpg"
  },
  {
    "id": "joshua-kimmich",
    "name": "Joshua Kimmich",
    "country": "Almanya",
    "countryCode": "DE",
    "region": "central_europe",
    "club": "Bayern Münih",
    "league": "Bundesliga",
    "position": "Orta Saha",
    "positionLine": 3,
    "birthYear": 1995,
    "heightCm": 177,
    "aliases": [
      "kimmich"
    ],
    "photoPath": "/players/joshua-kimmich.jpg"
  },
  {
    "id": "manuel-neuer",
    "name": "Manuel Neuer",
    "country": "Almanya",
    "countryCode": "DE",
    "region": "central_europe",
    "club": "Bayern Münih",
    "league": "Bundesliga",
    "position": "Kaleci",
    "positionLine": 1,
    "birthYear": 1986,
    "heightCm": 193,
    "aliases": [
      "neuer"
    ],
    "photoPath": "/players/manuel-neuer.jpg"
  },
  {
    "id": "donnarumma",
    "name": "Gianluigi Donnarumma",
    "country": "İtalya",
    "countryCode": "IT",
    "region": "mediterranean",
    "club": "Manchester City",
    "league": "Premier League",
    "position": "Kaleci",
    "positionLine": 1,
    "birthYear": 1999,
    "heightCm": 196,
    "aliases": [
      "donnarumma"
    ],
    "photoPath": "/players/donnarumma.jpg"
  },
  {
    "id": "emiliano-martinez",
    "name": "Emiliano Martínez",
    "country": "Arjantin",
    "countryCode": "AR",
    "region": "south_america",
    "club": "Aston Villa",
    "league": "Premier League",
    "position": "Kaleci",
    "positionLine": 1,
    "birthYear": 1992,
    "heightCm": 195,
    "aliases": [
      "dibu",
      "martinez"
    ],
    "photoPath": "/players/emiliano-martinez.jpg"
  },
  {
    "id": "son-heung-min",
    "name": "Son Heung-min",
    "country": "Güney Kore",
    "countryCode": "KR",
    "region": "asia",
    "club": "LAFC",
    "league": "MLS",
    "position": "Forvet",
    "positionLine": 4,
    "birthYear": 1992,
    "heightCm": 183,
    "aliases": [
      "son",
      "sonny"
    ],
    "photoPath": "/players/son-heung-min.jpg"
  },
  {
    "id": "bruno-fernandes",
    "name": "Bruno Fernandes",
    "country": "Portekiz",
    "countryCode": "PT",
    "region": "iberia",
    "club": "Manchester United",
    "league": "Premier League",
    "position": "Orta Saha",
    "positionLine": 3,
    "birthYear": 1994,
    "heightCm": 179,
    "aliases": [
      "bruno"
    ],
    "photoPath": "/players/bruno-fernandes.jpg"
  },
  {
    "id": "martin-odegaard",
    "name": "Martin Ødegaard",
    "country": "Norveç",
    "countryCode": "NO",
    "region": "nordic",
    "club": "Arsenal",
    "league": "Premier League",
    "position": "Orta Saha",
    "positionLine": 3,
    "birthYear": 1998,
    "heightCm": 178,
    "aliases": [
      "odegaard"
    ],
    "photoPath": "/players/martin-odegaard.jpg"
  },
  {
    "id": "declan-rice",
    "name": "Declan Rice",
    "country": "İngiltere",
    "countryCode": "GB",
    "region": "british_isles",
    "club": "Arsenal",
    "league": "Premier League",
    "position": "Orta Saha",
    "positionLine": 3,
    "birthYear": 1999,
    "heightCm": 188,
    "aliases": [
      "rice"
    ],
    "photoPath": "/players/declan-rice.jpg"
  },
  {
    "id": "bernardo-silva",
    "name": "Bernardo Silva",
    "country": "Portekiz",
    "countryCode": "PT",
    "region": "iberia",
    "club": "Manchester City",
    "league": "Premier League",
    "position": "Orta Saha",
    "positionLine": 3,
    "birthYear": 1994,
    "heightCm": 173,
    "aliases": [
      "bernardo"
    ],
    "photoPath": "/players/bernardo-silva.jpg"
  },
  {
    "id": "alexander-isak",
    "name": "Alexander Isak",
    "country": "İsveç",
    "countryCode": "SE",
    "region": "nordic",
    "club": "Liverpool",
    "league": "Premier League",
    "position": "Forvet",
    "positionLine": 4,
    "birthYear": 1999,
    "heightCm": 192,
    "aliases": [
      "isak"
    ],
    "photoPath": "/players/alexander-isak.jpg"
  },
  {
    "id": "trent-alexander-arnold",
    "name": "Trent Alexander-Arnold",
    "country": "İngiltere",
    "countryCode": "GB",
    "region": "british_isles",
    "club": "Real Madrid",
    "league": "LaLiga",
    "position": "Defans",
    "positionLine": 2,
    "birthYear": 1998,
    "heightCm": 180,
    "aliases": [
      "trent",
      "taa"
    ],
    "photoPath": "/players/trent-alexander-arnold.jpg"
  },
  {
    "id": "arda-guler",
    "name": "Arda Güler",
    "country": "Türkiye",
    "countryCode": "TR",
    "region": "turkey_balkans",
    "club": "Real Madrid",
    "league": "LaLiga",
    "position": "Orta Saha",
    "positionLine": 3,
    "birthYear": 2005,
    "heightCm": 175,
    "aliases": [
      "arda"
    ],
    "photoPath": "/players/arda-guler.jpg"
  },
  {
    "id": "kenan-yildiz",
    "name": "Kenan Yıldız",
    "country": "Türkiye",
    "countryCode": "TR",
    "region": "turkey_balkans",
    "club": "Juventus",
    "league": "Serie A",
    "position": "Forvet",
    "positionLine": 4,
    "birthYear": 2005,
    "heightCm": 185,
    "aliases": [
      "kenan"
    ],
    "photoPath": "/players/kenan-yildiz.jpg"
  },
  {
    "id": "hakan-calhanoglu",
    "name": "Hakan Çalhanoğlu",
    "country": "Türkiye",
    "countryCode": "TR",
    "region": "turkey_balkans",
    "club": "Inter",
    "league": "Serie A",
    "position": "Orta Saha",
    "positionLine": 3,
    "birthYear": 1994,
    "heightCm": 178,
    "aliases": [
      "hakan",
      "calhanoglu"
    ],
    "photoPath": "/players/hakan-calhanoglu.jpg"
  },
  {
    "id": "ferdi-kadioglu",
    "name": "Ferdi Kadıoğlu",
    "country": "Türkiye",
    "countryCode": "TR",
    "region": "turkey_balkans",
    "club": "Brighton & Hove Albion",
    "league": "Premier League",
    "position": "Defans",
    "positionLine": 2,
    "birthYear": 1999,
    "heightCm": 174,
    "aliases": [
      "ferdi"
    ],
    "photoPath": "/players/ferdi-kadioglu.jpg"
  },
  {
    "id": "orkun-kokcu",
    "name": "Orkun Kökçü",
    "country": "Türkiye",
    "countryCode": "TR",
    "region": "turkey_balkans",
    "club": "Beşiktaş",
    "league": "Süper Lig",
    "position": "Orta Saha",
    "positionLine": 3,
    "birthYear": 2000,
    "heightCm": 175,
    "aliases": [
      "orkun",
      "kokcu"
    ],
    "photoPath": "/players/orkun-kokcu.jpg"
  },
  {
    "id": "kerem-akturkoglu",
    "name": "Kerem Aktürkoğlu",
    "country": "Türkiye",
    "countryCode": "TR",
    "region": "turkey_balkans",
    "club": "Fenerbahçe",
    "league": "Süper Lig",
    "position": "Forvet",
    "positionLine": 4,
    "birthYear": 1998,
    "heightCm": 173,
    "aliases": [
      "kerem"
    ],
    "photoPath": "/players/kerem-akturkoglu.jpg"
  },
  {
    "id": "baris-alper-yilmaz",
    "name": "Barış Alper Yılmaz",
    "country": "Türkiye",
    "countryCode": "TR",
    "region": "turkey_balkans",
    "club": "Galatasaray",
    "league": "Süper Lig",
    "position": "Forvet",
    "positionLine": 4,
    "birthYear": 2000,
    "heightCm": 186,
    "aliases": [
      "baris alper",
      "bay"
    ],
    "photoPath": "/players/baris-alper-yilmaz.jpg"
  },
  {
    "id": "merih-demiral",
    "name": "Merih Demiral",
    "country": "Türkiye",
    "countryCode": "TR",
    "region": "turkey_balkans",
    "club": "Al-Ahli",
    "league": "Saudi Pro League",
    "position": "Defans",
    "positionLine": 2,
    "birthYear": 1998,
    "heightCm": 190,
    "aliases": [
      "merih"
    ],
    "photoPath": "/players/merih-demiral.jpg"
  },
  {
    "id": "caglar-soyuncu",
    "name": "Çağlar Söyüncü",
    "country": "Türkiye",
    "countryCode": "TR",
    "region": "turkey_balkans",
    "club": "Fenerbahçe",
    "league": "Süper Lig",
    "position": "Defans",
    "positionLine": 2,
    "birthYear": 1996,
    "heightCm": 185,
    "aliases": [
      "caglar",
      "soyuncu"
    ],
    "photoPath": "/players/caglar-soyuncu.jpg"
  },
  {
    "id": "victor-osimhen",
    "name": "Victor Osimhen",
    "country": "Nijerya",
    "countryCode": "NG",
    "region": "africa",
    "club": "Galatasaray",
    "league": "Süper Lig",
    "position": "Forvet",
    "positionLine": 4,
    "birthYear": 1998,
    "heightCm": 185,
    "aliases": [
      "osimhen"
    ],
    "photoPath": "/players/victor-osimhen.jpg"
  },
  {
    "id": "mauro-icardi",
    "name": "Mauro Icardi",
    "country": "Arjantin",
    "countryCode": "AR",
    "region": "south_america",
    "club": "Galatasaray",
    "league": "Süper Lig",
    "position": "Forvet",
    "positionLine": 4,
    "birthYear": 1993,
    "heightCm": 181,
    "aliases": [
      "icardi"
    ],
    "photoPath": "/players/mauro-icardi.jpg"
  },
  {
    "id": "fernando-muslera",
    "name": "Fernando Muslera",
    "country": "Uruguay",
    "countryCode": "UY",
    "region": "south_america",
    "club": "Estudiantes de La Plata",
    "league": "Liga Profesional",
    "position": "Kaleci",
    "positionLine": 1,
    "birthYear": 1986,
    "heightCm": 190,
    "aliases": [
      "muslera"
    ],
    "photoPath": "/players/fernando-muslera.jpg"
  },
  {
    "id": "lucas-torreira",
    "name": "Lucas Torreira",
    "country": "Uruguay",
    "countryCode": "UY",
    "region": "south_america",
    "club": "Galatasaray",
    "league": "Süper Lig",
    "position": "Orta Saha",
    "positionLine": 3,
    "birthYear": 1996,
    "heightCm": 166,
    "aliases": [
      "torreira"
    ],
    "photoPath": "/players/lucas-torreira.jpg"
  },
  {
    "id": "edin-dzeko",
    "name": "Edin Džeko",
    "country": "Bosna Hersek",
    "countryCode": "BA",
    "region": "turkey_balkans",
    "club": "Fiorentina",
    "league": "Serie A",
    "position": "Forvet",
    "positionLine": 4,
    "birthYear": 1986,
    "heightCm": 193,
    "aliases": [
      "dzeko"
    ],
    "photoPath": "/players/edin-dzeko.jpg"
  },
  {
    "id": "dusan-tadic",
    "name": "Dušan Tadić",
    "country": "Sırbistan",
    "countryCode": "RS",
    "region": "turkey_balkans",
    "club": "Al-Wahda",
    "league": "Diğer",
    "position": "Orta Saha",
    "positionLine": 3,
    "birthYear": 1988,
    "heightCm": 181,
    "aliases": [
      "tadic"
    ],
    "photoPath": "/players/dusan-tadic.png"
  },
  {
    "id": "rafa-silva",
    "name": "Rafa Silva",
    "country": "Portekiz",
    "countryCode": "PT",
    "region": "iberia",
    "club": "Beşiktaş",
    "league": "Süper Lig",
    "position": "Orta Saha",
    "positionLine": 3,
    "birthYear": 1993,
    "heightCm": 172,
    "aliases": [
      "rafa"
    ],
    "photoPath": "/players/rafa-silva.jpg"
  }
] as const;
