export type CountryCode =
  | 'TR'
  | 'GB'
  | 'ES'
  | 'IT'
  | 'DE'
  | 'FR'
  | 'NL'
  | 'PT'
  | 'SCO'
  | 'BE'
  | 'GR'
  | 'UA'
  | 'HR'
  | 'BR'
  | 'AR'
  | 'US'
  | 'CA'
  | 'AZ'
  | 'MX'
  | 'SA'
  | 'NO'
  | 'PL'
  | 'UY'
  | 'NG'
  | 'EG'
  | 'MA'
  | 'KR'
  | 'RS'
  | 'BA'
  | 'GE'
  | 'SE';

export type GeoRegion =
  | 'turkey_balkans'
  | 'caucasus_turkey'
  | 'british_isles'
  | 'iberia'
  | 'mediterranean'
  | 'central_europe'
  | 'west_europe'
  | 'benelux'
  | 'east_europe'
  | 'nordic'
  | 'south_america'
  | 'north_america'
  | 'middle_east'
  | 'africa'
  | 'asia';

export type LeagueKey =
  | 'super_lig'
  | 'premier_league'
  | 'laliga'
  | 'serie_a'
  | 'bundesliga'
  | 'ligue_1'
  | 'brazil'
  | 'argentina'
  | 'mls'
  | 'azerbaijan'
  | 'world'
  | 'other';

export interface Club {
  id: string;
  name: string;
  country: string;
  countryCode: CountryCode;
  region: GeoRegion;
  league: string;
  leagueKey: LeagueKey;
  founded: number;
  stadium: string;
  capacity: number;
  city: string;
  lat: number;
  lng: number;
  logoPath: string;
  aliases: string[];
}

export const CLUBS: readonly Club[] = [
  {
    "id": "galatasaray",
    "name": "Galatasaray",
    "country": "Türkiye",
    "countryCode": "TR",
    "region": "turkey_balkans",
    "league": "Süper Lig",
    "leagueKey": "super_lig",
    "founded": 1905,
    "stadium": "RAMS Park",
    "capacity": 52600,
    "city": "İstanbul",
    "lat": 41.1034,
    "lng": 28.9911,
    "aliases": [
      "gs",
      "cimbom"
    ],
    "logoPath": "/logos/galatasaray.png"
  },
  {
    "id": "fenerbahce",
    "name": "Fenerbahçe",
    "country": "Türkiye",
    "countryCode": "TR",
    "region": "turkey_balkans",
    "league": "Süper Lig",
    "leagueKey": "super_lig",
    "founded": 1907,
    "stadium": "Ülker Stadyumu",
    "capacity": 47430,
    "city": "İstanbul",
    "lat": 40.9876,
    "lng": 29.0369,
    "aliases": [
      "fb",
      "fener"
    ],
    "logoPath": "/logos/fenerbahce.png"
  },
  {
    "id": "besiktas",
    "name": "Beşiktaş",
    "country": "Türkiye",
    "countryCode": "TR",
    "region": "turkey_balkans",
    "league": "Süper Lig",
    "leagueKey": "super_lig",
    "founded": 1903,
    "stadium": "Tüpraş Stadyumu",
    "capacity": 42590,
    "city": "İstanbul",
    "lat": 41.0394,
    "lng": 28.9945,
    "aliases": [
      "bjk",
      "kartal"
    ],
    "logoPath": "/logos/besiktas.png"
  },
  {
    "id": "trabzonspor",
    "name": "Trabzonspor",
    "country": "Türkiye",
    "countryCode": "TR",
    "region": "turkey_balkans",
    "league": "Süper Lig",
    "leagueKey": "super_lig",
    "founded": 1967,
    "stadium": "Papara Park",
    "capacity": 40782,
    "city": "Trabzon",
    "lat": 41.0156,
    "lng": 39.6661,
    "aliases": [
      "ts",
      "trabzon"
    ],
    "logoPath": "/logos/trabzonspor.png"
  },
  {
    "id": "basaksehir",
    "name": "İstanbul Başakşehir",
    "country": "Türkiye",
    "countryCode": "TR",
    "region": "turkey_balkans",
    "league": "Süper Lig",
    "leagueKey": "super_lig",
    "founded": 1990,
    "stadium": "Fatih Terim Stadyumu",
    "capacity": 17156,
    "city": "İstanbul",
    "lat": 41.123,
    "lng": 28.8087,
    "aliases": [
      "basaksehir",
      "ibfk"
    ],
    "logoPath": "/logos/basaksehir.png"
  },
  {
    "id": "goztepe",
    "name": "Göztepe",
    "country": "Türkiye",
    "countryCode": "TR",
    "region": "turkey_balkans",
    "league": "Süper Lig",
    "leagueKey": "super_lig",
    "founded": 1925,
    "stadium": "Gürsel Aksel Stadyumu",
    "capacity": 20756,
    "city": "İzmir",
    "lat": 38.4001,
    "lng": 27.0819,
    "aliases": [
      "gozgoz"
    ],
    "logoPath": "/logos/goztepe.png"
  },
  {
    "id": "samsunspor",
    "name": "Samsunspor",
    "country": "Türkiye",
    "countryCode": "TR",
    "region": "turkey_balkans",
    "league": "Süper Lig",
    "leagueKey": "super_lig",
    "founded": 1965,
    "stadium": "Samsun 19 Mayıs Stadyumu",
    "capacity": 33919,
    "city": "Samsun",
    "lat": 41.2292,
    "lng": 36.4567,
    "aliases": [
      "samsun"
    ],
    "logoPath": "/logos/samsunspor.png"
  },
  {
    "id": "konyaspor",
    "name": "Konyaspor",
    "country": "Türkiye",
    "countryCode": "TR",
    "region": "turkey_balkans",
    "league": "Süper Lig",
    "leagueKey": "super_lig",
    "founded": 1922,
    "stadium": "Konya Büyükşehir Stadyumu",
    "capacity": 42000,
    "city": "Konya",
    "lat": 37.9462,
    "lng": 32.4879,
    "aliases": [
      "konya"
    ],
    "logoPath": "/logos/konyaspor.png"
  },
  {
    "id": "antalyaspor",
    "name": "Antalyaspor",
    "country": "Türkiye",
    "countryCode": "TR",
    "region": "turkey_balkans",
    "league": "Süper Lig",
    "leagueKey": "super_lig",
    "founded": 1966,
    "stadium": "Corendon Airlines Park",
    "capacity": 32537,
    "city": "Antalya",
    "lat": 36.8837,
    "lng": 30.6776,
    "aliases": [
      "antalya"
    ],
    "logoPath": "/logos/antalyaspor.png"
  },
  {
    "id": "kayserispor",
    "name": "Kayserispor",
    "country": "Türkiye",
    "countryCode": "TR",
    "region": "turkey_balkans",
    "league": "Süper Lig",
    "leagueKey": "super_lig",
    "founded": 1966,
    "stadium": "RHG Enertürk Enerji Stadyumu",
    "capacity": 32864,
    "city": "Kayseri",
    "lat": 38.7364,
    "lng": 35.4216,
    "aliases": [
      "kayseri"
    ],
    "logoPath": "/logos/kayserispor.png"
  },
  {
    "id": "sivasspor",
    "name": "Sivasspor",
    "country": "Türkiye",
    "countryCode": "TR",
    "region": "turkey_balkans",
    "league": "Süper Lig",
    "leagueKey": "super_lig",
    "founded": 1967,
    "stadium": "BG Grup 4 Eylül Stadyumu",
    "capacity": 27532,
    "city": "Sivas",
    "lat": 39.7294,
    "lng": 36.9841,
    "aliases": [
      "sivas"
    ],
    "logoPath": "/logos/sivasspor.png"
  },
  {
    "id": "kasimpasa",
    "name": "Kasımpaşa",
    "country": "Türkiye",
    "countryCode": "TR",
    "region": "turkey_balkans",
    "league": "Süper Lig",
    "leagueKey": "super_lig",
    "founded": 1921,
    "stadium": "Recep Tayyip Erdoğan Stadyumu",
    "capacity": 13797,
    "city": "İstanbul",
    "lat": 41.0326,
    "lng": 28.9722,
    "aliases": [
      "kasimpasa"
    ],
    "logoPath": "/logos/kasimpasa.png"
  },
  {
    "id": "alanyaspor",
    "name": "Alanyaspor",
    "country": "Türkiye",
    "countryCode": "TR",
    "region": "turkey_balkans",
    "league": "Süper Lig",
    "leagueKey": "super_lig",
    "founded": 1948,
    "stadium": "GAIN Park Stadyumu",
    "capacity": 10128,
    "city": "Antalya",
    "lat": 36.5398,
    "lng": 32.0913,
    "aliases": [
      "alanya"
    ],
    "logoPath": "/logos/alanyaspor.png"
  },
  {
    "id": "rizespor",
    "name": "Çaykur Rizespor",
    "country": "Türkiye",
    "countryCode": "TR",
    "region": "turkey_balkans",
    "league": "Süper Lig",
    "leagueKey": "super_lig",
    "founded": 1953,
    "stadium": "Çaykur Didi Stadyumu",
    "capacity": 15332,
    "city": "Rize",
    "lat": 41.0332,
    "lng": 40.5629,
    "aliases": [
      "rize",
      "rizespor"
    ],
    "logoPath": "/logos/rizespor.png"
  },
  {
    "id": "gaziantep-fk",
    "name": "Gaziantep FK",
    "country": "Türkiye",
    "countryCode": "TR",
    "region": "turkey_balkans",
    "league": "Süper Lig",
    "leagueKey": "super_lig",
    "founded": 1988,
    "stadium": "Gaziantep Stadyumu",
    "capacity": 33502,
    "city": "Gaziantep",
    "lat": 37.1257,
    "lng": 37.3827,
    "aliases": [
      "gaziantep",
      "antep"
    ],
    "logoPath": "/logos/gaziantep-fk.png"
  },
  {
    "id": "eyupspor",
    "name": "Eyüpspor",
    "country": "Türkiye",
    "countryCode": "TR",
    "region": "turkey_balkans",
    "league": "Süper Lig",
    "leagueKey": "super_lig",
    "founded": 1919,
    "stadium": "Eyüp Stadyumu",
    "capacity": 13797,
    "city": "İstanbul",
    "lat": 41.0472,
    "lng": 28.9324,
    "aliases": [
      "eyup"
    ],
    "logoPath": "/logos/eyupspor.png"
  },
  {
    "id": "genclerbirligi",
    "name": "Gençlerbirliği",
    "country": "Türkiye",
    "countryCode": "TR",
    "region": "turkey_balkans",
    "league": "Süper Lig",
    "leagueKey": "super_lig",
    "founded": 1923,
    "stadium": "Eryaman Stadyumu",
    "capacity": 20560,
    "city": "Ankara",
    "lat": 39.9562,
    "lng": 32.6331,
    "aliases": [
      "gencler"
    ],
    "logoPath": "/logos/genclerbirligi.png"
  },
  {
    "id": "kocaelispor",
    "name": "Kocaelispor",
    "country": "Türkiye",
    "countryCode": "TR",
    "region": "turkey_balkans",
    "league": "Süper Lig",
    "leagueKey": "super_lig",
    "founded": 1966,
    "stadium": "Kocaeli Stadyumu",
    "capacity": 34829,
    "city": "Kocaeli",
    "lat": 40.7611,
    "lng": 29.9986,
    "aliases": [
      "kocaeli"
    ],
    "logoPath": "/logos/kocaelispor.png"
  },
  {
    "id": "adana-demirspor",
    "name": "Adana Demirspor",
    "country": "Türkiye",
    "countryCode": "TR",
    "region": "turkey_balkans",
    "league": "Süper Lig",
    "leagueKey": "super_lig",
    "founded": 1940,
    "stadium": "Yeni Adana Stadyumu",
    "capacity": 33543,
    "city": "Adana",
    "lat": 37.0548,
    "lng": 35.3712,
    "aliases": [
      "ads",
      "adana"
    ],
    "logoPath": "/logos/adana-demirspor.png"
  },
  {
    "id": "ankaragucu",
    "name": "MKE Ankaragücü",
    "country": "Türkiye",
    "countryCode": "TR",
    "region": "turkey_balkans",
    "league": "Süper Lig",
    "leagueKey": "super_lig",
    "founded": 1910,
    "stadium": "Eryaman Stadyumu",
    "capacity": 20560,
    "city": "Ankara",
    "lat": 39.9562,
    "lng": 32.6331,
    "aliases": [
      "ankaragucu"
    ],
    "logoPath": "/logos/ankaragucu.png"
  },
  {
    "id": "amed-sfk",
    "name": "Amed SFK",
    "country": "Türkiye",
    "countryCode": "TR",
    "region": "turkey_balkans",
    "league": "Süper Lig",
    "leagueKey": "super_lig",
    "founded": 1990,
    "stadium": "Diyarbakır Stadyumu",
    "capacity": 33000,
    "city": "Diyarbakır",
    "lat": 37.9814,
    "lng": 40.1558,
    "aliases": [
      "amedspor",
      "amed"
    ],
    "logoPath": "/logos/amed-sfk.png"
  },
  {
    "id": "erzurumspor",
    "name": "Erzurumspor FK",
    "country": "Türkiye",
    "countryCode": "TR",
    "region": "turkey_balkans",
    "league": "Süper Lig",
    "leagueKey": "super_lig",
    "founded": 2005,
    "stadium": "Kazım Karabekir Stadyumu",
    "capacity": 21374,
    "city": "Erzurum",
    "lat": 39.9033,
    "lng": 41.2422,
    "aliases": [
      "erzurum"
    ],
    "logoPath": "/logos/erzurumspor.png"
  },
  {
    "id": "corum-fk",
    "name": "Çorum FK",
    "country": "Türkiye",
    "countryCode": "TR",
    "region": "turkey_balkans",
    "league": "Süper Lig",
    "leagueKey": "super_lig",
    "founded": 1997,
    "stadium": "Çorum Şehir Stadyumu",
    "capacity": 15000,
    "city": "Çorum",
    "lat": 40.5416,
    "lng": 34.9383,
    "aliases": [
      "corum"
    ],
    "logoPath": "/logos/corum-fk.png"
  },
  {
    "id": "arsenal",
    "name": "Arsenal",
    "country": "İngiltere",
    "countryCode": "GB",
    "region": "british_isles",
    "league": "Premier League",
    "leagueKey": "premier_league",
    "founded": 1886,
    "stadium": "Emirates Stadium",
    "capacity": 60704,
    "city": "Londra",
    "lat": 51.5549,
    "lng": -0.1084,
    "aliases": [
      "gunners"
    ],
    "logoPath": "/logos/arsenal.png"
  },
  {
    "id": "aston-villa",
    "name": "Aston Villa",
    "country": "İngiltere",
    "countryCode": "GB",
    "region": "british_isles",
    "league": "Premier League",
    "leagueKey": "premier_league",
    "founded": 1874,
    "stadium": "Villa Park",
    "capacity": 42657,
    "city": "Birmingham",
    "lat": 52.5091,
    "lng": -1.8848,
    "aliases": [
      "villa",
      "avfc"
    ],
    "logoPath": "/logos/aston-villa.png"
  },
  {
    "id": "bournemouth",
    "name": "AFC Bournemouth",
    "country": "İngiltere",
    "countryCode": "GB",
    "region": "british_isles",
    "league": "Premier League",
    "leagueKey": "premier_league",
    "founded": 1899,
    "stadium": "Vitality Stadium",
    "capacity": 11307,
    "city": "Bournemouth",
    "lat": 50.7352,
    "lng": -1.8383,
    "aliases": [
      "bournemouth"
    ],
    "logoPath": "/logos/bournemouth.png"
  },
  {
    "id": "brentford",
    "name": "Brentford",
    "country": "İngiltere",
    "countryCode": "GB",
    "region": "british_isles",
    "league": "Premier League",
    "leagueKey": "premier_league",
    "founded": 1889,
    "stadium": "Gtech Community Stadium",
    "capacity": 17250,
    "city": "Londra",
    "lat": 51.4907,
    "lng": -0.2886,
    "aliases": [
      "bees"
    ],
    "logoPath": "/logos/brentford.png"
  },
  {
    "id": "brighton",
    "name": "Brighton & Hove Albion",
    "country": "İngiltere",
    "countryCode": "GB",
    "region": "british_isles",
    "league": "Premier League",
    "leagueKey": "premier_league",
    "founded": 1901,
    "stadium": "Amex Stadium",
    "capacity": 31876,
    "city": "Brighton",
    "lat": 50.8616,
    "lng": -0.0837,
    "aliases": [
      "brighton"
    ],
    "logoPath": "/logos/brighton.png"
  },
  {
    "id": "burnley",
    "name": "Burnley",
    "country": "İngiltere",
    "countryCode": "GB",
    "region": "british_isles",
    "league": "Premier League",
    "leagueKey": "premier_league",
    "founded": 1882,
    "stadium": "Turf Moor",
    "capacity": 21944,
    "city": "Burnley",
    "lat": 53.789,
    "lng": -2.2302,
    "aliases": [
      "clarets"
    ],
    "logoPath": "/logos/burnley.png"
  },
  {
    "id": "chelsea",
    "name": "Chelsea",
    "country": "İngiltere",
    "countryCode": "GB",
    "region": "british_isles",
    "league": "Premier League",
    "leagueKey": "premier_league",
    "founded": 1905,
    "stadium": "Stamford Bridge",
    "capacity": 40341,
    "city": "Londra",
    "lat": 51.4817,
    "lng": -0.191,
    "aliases": [
      "blues"
    ],
    "logoPath": "/logos/chelsea.png"
  },
  {
    "id": "coventry",
    "name": "Coventry City",
    "country": "İngiltere",
    "countryCode": "GB",
    "region": "british_isles",
    "league": "Premier League",
    "leagueKey": "premier_league",
    "founded": 1883,
    "stadium": "Coventry Building Society Arena",
    "capacity": 32609,
    "city": "Coventry",
    "lat": 52.4481,
    "lng": -1.4956,
    "aliases": [
      "coventry"
    ],
    "logoPath": "/logos/coventry.png"
  },
  {
    "id": "crystal-palace",
    "name": "Crystal Palace",
    "country": "İngiltere",
    "countryCode": "GB",
    "region": "british_isles",
    "league": "Premier League",
    "leagueKey": "premier_league",
    "founded": 1905,
    "stadium": "Selhurst Park",
    "capacity": 25486,
    "city": "Londra",
    "lat": 51.3983,
    "lng": -0.0855,
    "aliases": [
      "palace"
    ],
    "logoPath": "/logos/crystal-palace.png"
  },
  {
    "id": "everton",
    "name": "Everton",
    "country": "İngiltere",
    "countryCode": "GB",
    "region": "british_isles",
    "league": "Premier League",
    "leagueKey": "premier_league",
    "founded": 1878,
    "stadium": "Hill Dickinson Stadium",
    "capacity": 52888,
    "city": "Liverpool",
    "lat": 53.4269,
    "lng": -3.0005,
    "aliases": [
      "toffees"
    ],
    "logoPath": "/logos/everton.png"
  },
  {
    "id": "fulham",
    "name": "Fulham",
    "country": "İngiltere",
    "countryCode": "GB",
    "region": "british_isles",
    "league": "Premier League",
    "leagueKey": "premier_league",
    "founded": 1879,
    "stadium": "Craven Cottage",
    "capacity": 25700,
    "city": "Londra",
    "lat": 51.4749,
    "lng": -0.2217,
    "aliases": [
      "cottagers"
    ],
    "logoPath": "/logos/fulham.png"
  },
  {
    "id": "hull-city",
    "name": "Hull City",
    "country": "İngiltere",
    "countryCode": "GB",
    "region": "british_isles",
    "league": "Premier League",
    "leagueKey": "premier_league",
    "founded": 1904,
    "stadium": "MKM Stadium",
    "capacity": 25586,
    "city": "Hull",
    "lat": 53.7462,
    "lng": -0.3678,
    "aliases": [
      "hull"
    ],
    "logoPath": "/logos/hull-city.png"
  },
  {
    "id": "ipswich-town",
    "name": "Ipswich Town",
    "country": "İngiltere",
    "countryCode": "GB",
    "region": "british_isles",
    "league": "Premier League",
    "leagueKey": "premier_league",
    "founded": 1878,
    "stadium": "Portman Road",
    "capacity": 29673,
    "city": "Ipswich",
    "lat": 52.0551,
    "lng": 1.1448,
    "aliases": [
      "ipswich"
    ],
    "logoPath": "/logos/ipswich-town.png"
  },
  {
    "id": "leeds",
    "name": "Leeds United",
    "country": "İngiltere",
    "countryCode": "GB",
    "region": "british_isles",
    "league": "Premier League",
    "leagueKey": "premier_league",
    "founded": 1919,
    "stadium": "Elland Road",
    "capacity": 37608,
    "city": "Leeds",
    "lat": 53.7778,
    "lng": -1.5721,
    "aliases": [
      "leeds"
    ],
    "logoPath": "/logos/leeds.png"
  },
  {
    "id": "leicester",
    "name": "Leicester City",
    "country": "İngiltere",
    "countryCode": "GB",
    "region": "british_isles",
    "league": "Premier League",
    "leagueKey": "premier_league",
    "founded": 1884,
    "stadium": "King Power Stadium",
    "capacity": 32262,
    "city": "Leicester",
    "lat": 52.6204,
    "lng": -1.1422,
    "aliases": [
      "leicester"
    ],
    "logoPath": "/logos/leicester.png"
  },
  {
    "id": "liverpool",
    "name": "Liverpool",
    "country": "İngiltere",
    "countryCode": "GB",
    "region": "british_isles",
    "league": "Premier League",
    "leagueKey": "premier_league",
    "founded": 1892,
    "stadium": "Anfield",
    "capacity": 61276,
    "city": "Liverpool",
    "lat": 53.4308,
    "lng": -2.9608,
    "aliases": [
      "lfc",
      "reds"
    ],
    "logoPath": "/logos/liverpool.png"
  },
  {
    "id": "manchester-city",
    "name": "Manchester City",
    "country": "İngiltere",
    "countryCode": "GB",
    "region": "british_isles",
    "league": "Premier League",
    "leagueKey": "premier_league",
    "founded": 1880,
    "stadium": "Etihad Stadium",
    "capacity": 53400,
    "city": "Manchester",
    "lat": 53.4831,
    "lng": -2.2004,
    "aliases": [
      "man city",
      "mcfc",
      "city"
    ],
    "logoPath": "/logos/manchester-city.png"
  },
  {
    "id": "manchester-united",
    "name": "Manchester United",
    "country": "İngiltere",
    "countryCode": "GB",
    "region": "british_isles",
    "league": "Premier League",
    "leagueKey": "premier_league",
    "founded": 1878,
    "stadium": "Old Trafford",
    "capacity": 74310,
    "city": "Manchester",
    "lat": 53.4631,
    "lng": -2.2913,
    "aliases": [
      "man united",
      "man utd",
      "mufc"
    ],
    "logoPath": "/logos/manchester-united.png"
  },
  {
    "id": "newcastle",
    "name": "Newcastle United",
    "country": "İngiltere",
    "countryCode": "GB",
    "region": "british_isles",
    "league": "Premier League",
    "leagueKey": "premier_league",
    "founded": 1892,
    "stadium": "St James' Park",
    "capacity": 52305,
    "city": "Newcastle",
    "lat": 54.9756,
    "lng": -1.6217,
    "aliases": [
      "newcastle",
      "nufc"
    ],
    "logoPath": "/logos/newcastle.png"
  },
  {
    "id": "nottingham-forest",
    "name": "Nottingham Forest",
    "country": "İngiltere",
    "countryCode": "GB",
    "region": "british_isles",
    "league": "Premier League",
    "leagueKey": "premier_league",
    "founded": 1865,
    "stadium": "City Ground",
    "capacity": 30404,
    "city": "Nottingham",
    "lat": 52.94,
    "lng": -1.1328,
    "aliases": [
      "forest"
    ],
    "logoPath": "/logos/nottingham-forest.png"
  },
  {
    "id": "southampton",
    "name": "Southampton",
    "country": "İngiltere",
    "countryCode": "GB",
    "region": "british_isles",
    "league": "Premier League",
    "leagueKey": "premier_league",
    "founded": 1885,
    "stadium": "St Mary's Stadium",
    "capacity": 32384,
    "city": "Southampton",
    "lat": 50.9058,
    "lng": -1.391,
    "aliases": [
      "saints"
    ],
    "logoPath": "/logos/southampton.png"
  },
  {
    "id": "sunderland",
    "name": "Sunderland",
    "country": "İngiltere",
    "countryCode": "GB",
    "region": "british_isles",
    "league": "Premier League",
    "leagueKey": "premier_league",
    "founded": 1879,
    "stadium": "Stadium of Light",
    "capacity": 48707,
    "city": "Sunderland",
    "lat": 54.9144,
    "lng": -1.3882,
    "aliases": [
      "black cats"
    ],
    "logoPath": "/logos/sunderland.png"
  },
  {
    "id": "tottenham",
    "name": "Tottenham Hotspur",
    "country": "İngiltere",
    "countryCode": "GB",
    "region": "british_isles",
    "league": "Premier League",
    "leagueKey": "premier_league",
    "founded": 1882,
    "stadium": "Tottenham Hotspur Stadium",
    "capacity": 62850,
    "city": "Londra",
    "lat": 51.6042,
    "lng": -0.0662,
    "aliases": [
      "spurs",
      "tottenham"
    ],
    "logoPath": "/logos/tottenham.png"
  },
  {
    "id": "west-ham",
    "name": "West Ham United",
    "country": "İngiltere",
    "countryCode": "GB",
    "region": "british_isles",
    "league": "Premier League",
    "leagueKey": "premier_league",
    "founded": 1895,
    "stadium": "London Stadium",
    "capacity": 62500,
    "city": "Londra",
    "lat": 51.5387,
    "lng": -0.0166,
    "aliases": [
      "west ham"
    ],
    "logoPath": "/logos/west-ham.png"
  },
  {
    "id": "wolves",
    "name": "Wolverhampton Wanderers",
    "country": "İngiltere",
    "countryCode": "GB",
    "region": "british_isles",
    "league": "Premier League",
    "leagueKey": "premier_league",
    "founded": 1877,
    "stadium": "Molineux Stadium",
    "capacity": 31750,
    "city": "Wolverhampton",
    "lat": 52.5902,
    "lng": -2.1304,
    "aliases": [
      "wolves",
      "wolverhampton"
    ],
    "logoPath": "/logos/wolves.png"
  },
  {
    "id": "alaves",
    "name": "Deportivo Alavés",
    "country": "İspanya",
    "countryCode": "ES",
    "region": "iberia",
    "league": "LaLiga",
    "leagueKey": "laliga",
    "founded": 1921,
    "stadium": "Mendizorrotza",
    "capacity": 19840,
    "city": "Vitoria-Gasteiz",
    "lat": 42.8371,
    "lng": -2.6881,
    "aliases": [
      "alaves"
    ],
    "logoPath": "/logos/alaves.png"
  },
  {
    "id": "athletic-bilbao",
    "name": "Athletic Bilbao",
    "country": "İspanya",
    "countryCode": "ES",
    "region": "iberia",
    "league": "LaLiga",
    "leagueKey": "laliga",
    "founded": 1898,
    "stadium": "San Mamés",
    "capacity": 53289,
    "city": "Bilbao",
    "lat": 43.2641,
    "lng": -2.9494,
    "aliases": [
      "athletic club",
      "bilbao"
    ],
    "logoPath": "/logos/athletic-bilbao.png"
  },
  {
    "id": "atletico-madrid",
    "name": "Atlético Madrid",
    "country": "İspanya",
    "countryCode": "ES",
    "region": "iberia",
    "league": "LaLiga",
    "leagueKey": "laliga",
    "founded": 1903,
    "stadium": "Riyadh Air Metropolitano",
    "capacity": 70460,
    "city": "Madrid",
    "lat": 40.4362,
    "lng": -3.5995,
    "aliases": [
      "atletico",
      "atm"
    ],
    "logoPath": "/logos/atletico-madrid.png"
  },
  {
    "id": "barcelona",
    "name": "Barcelona",
    "country": "İspanya",
    "countryCode": "ES",
    "region": "iberia",
    "league": "LaLiga",
    "leagueKey": "laliga",
    "founded": 1899,
    "stadium": "Spotify Camp Nou",
    "capacity": 99354,
    "city": "Barselona",
    "lat": 41.3809,
    "lng": 2.1228,
    "aliases": [
      "barca",
      "fcb"
    ],
    "logoPath": "/logos/barcelona.png"
  },
  {
    "id": "celta-vigo",
    "name": "Celta Vigo",
    "country": "İspanya",
    "countryCode": "ES",
    "region": "iberia",
    "league": "LaLiga",
    "leagueKey": "laliga",
    "founded": 1923,
    "stadium": "Balaídos",
    "capacity": 24870,
    "city": "Vigo",
    "lat": 42.2118,
    "lng": -8.7397,
    "aliases": [
      "celta"
    ],
    "logoPath": "/logos/celta-vigo.png"
  },
  {
    "id": "deportivo",
    "name": "Deportivo La Coruña",
    "country": "İspanya",
    "countryCode": "ES",
    "region": "iberia",
    "league": "LaLiga",
    "leagueKey": "laliga",
    "founded": 1906,
    "stadium": "Abanca-Riazor",
    "capacity": 32490,
    "city": "A Coruña",
    "lat": 43.3687,
    "lng": -8.4175,
    "aliases": [
      "deportivo"
    ],
    "logoPath": "/logos/deportivo.png"
  },
  {
    "id": "elche",
    "name": "Elche",
    "country": "İspanya",
    "countryCode": "ES",
    "region": "iberia",
    "league": "LaLiga",
    "leagueKey": "laliga",
    "founded": 1923,
    "stadium": "Martínez Valero",
    "capacity": 31388,
    "city": "Elche",
    "lat": 38.2669,
    "lng": -0.6633,
    "aliases": [
      "elche cf"
    ],
    "logoPath": "/logos/elche.png"
  },
  {
    "id": "espanyol",
    "name": "Espanyol",
    "country": "İspanya",
    "countryCode": "ES",
    "region": "iberia",
    "league": "LaLiga",
    "leagueKey": "laliga",
    "founded": 1900,
    "stadium": "RCDE Stadium",
    "capacity": 40000,
    "city": "Barselona",
    "lat": 41.3479,
    "lng": 2.0757,
    "aliases": [
      "rcd espanyol"
    ],
    "logoPath": "/logos/espanyol.png"
  },
  {
    "id": "getafe",
    "name": "Getafe",
    "country": "İspanya",
    "countryCode": "ES",
    "region": "iberia",
    "league": "LaLiga",
    "leagueKey": "laliga",
    "founded": 1983,
    "stadium": "Coliseum",
    "capacity": 16500,
    "city": "Getafe",
    "lat": 40.3256,
    "lng": -3.7149,
    "aliases": [
      "getafe cf"
    ],
    "logoPath": "/logos/getafe.png"
  },
  {
    "id": "girona",
    "name": "Girona",
    "country": "İspanya",
    "countryCode": "ES",
    "region": "iberia",
    "league": "LaLiga",
    "leagueKey": "laliga",
    "founded": 1930,
    "stadium": "Estadi Montilivi",
    "capacity": 14624,
    "city": "Girona",
    "lat": 41.9614,
    "lng": 2.8286,
    "aliases": [
      "girona fc"
    ],
    "logoPath": "/logos/girona.png"
  },
  {
    "id": "las-palmas",
    "name": "Las Palmas",
    "country": "İspanya",
    "countryCode": "ES",
    "region": "iberia",
    "league": "LaLiga",
    "leagueKey": "laliga",
    "founded": 1949,
    "stadium": "Estadio Gran Canaria",
    "capacity": 32392,
    "city": "Las Palmas",
    "lat": 28.1004,
    "lng": -15.4567,
    "aliases": [
      "ud las palmas"
    ],
    "logoPath": "/logos/las-palmas.png"
  },
  {
    "id": "levante",
    "name": "Levante",
    "country": "İspanya",
    "countryCode": "ES",
    "region": "iberia",
    "league": "LaLiga",
    "leagueKey": "laliga",
    "founded": 1909,
    "stadium": "Ciutat de València",
    "capacity": 26354,
    "city": "Valensiya",
    "lat": 39.4947,
    "lng": -0.3642,
    "aliases": [
      "levante ud"
    ],
    "logoPath": "/logos/levante.png"
  },
  {
    "id": "malaga",
    "name": "Málaga",
    "country": "İspanya",
    "countryCode": "ES",
    "region": "iberia",
    "league": "LaLiga",
    "leagueKey": "laliga",
    "founded": 1904,
    "stadium": "La Rosaleda",
    "capacity": 30044,
    "city": "Málaga",
    "lat": 36.7336,
    "lng": -4.4264,
    "aliases": [
      "malaga cf"
    ],
    "logoPath": "/logos/malaga.png"
  },
  {
    "id": "mallorca",
    "name": "Mallorca",
    "country": "İspanya",
    "countryCode": "ES",
    "region": "iberia",
    "league": "LaLiga",
    "leagueKey": "laliga",
    "founded": 1916,
    "stadium": "Estadi Mallorca Son Moix",
    "capacity": 23142,
    "city": "Palma",
    "lat": 39.59,
    "lng": 2.63,
    "aliases": [
      "rcd mallorca"
    ],
    "logoPath": "/logos/mallorca.png"
  },
  {
    "id": "osasuna",
    "name": "Osasuna",
    "country": "İspanya",
    "countryCode": "ES",
    "region": "iberia",
    "league": "LaLiga",
    "leagueKey": "laliga",
    "founded": 1920,
    "stadium": "El Sadar",
    "capacity": 23576,
    "city": "Pamplona",
    "lat": 42.7967,
    "lng": -1.637,
    "aliases": [
      "ca osasuna"
    ],
    "logoPath": "/logos/osasuna.png"
  },
  {
    "id": "racing-santander",
    "name": "Racing Santander",
    "country": "İspanya",
    "countryCode": "ES",
    "region": "iberia",
    "league": "LaLiga",
    "leagueKey": "laliga",
    "founded": 1913,
    "stadium": "El Sardinero",
    "capacity": 22222,
    "city": "Santander",
    "lat": 43.4764,
    "lng": -3.7933,
    "aliases": [
      "racing"
    ],
    "logoPath": "/logos/racing-santander.png"
  },
  {
    "id": "rayo-vallecano",
    "name": "Rayo Vallecano",
    "country": "İspanya",
    "countryCode": "ES",
    "region": "iberia",
    "league": "LaLiga",
    "leagueKey": "laliga",
    "founded": 1924,
    "stadium": "Estadio de Vallecas",
    "capacity": 14708,
    "city": "Madrid",
    "lat": 40.3919,
    "lng": -3.6589,
    "aliases": [
      "rayo"
    ],
    "logoPath": "/logos/rayo-vallecano.png"
  },
  {
    "id": "real-betis",
    "name": "Real Betis",
    "country": "İspanya",
    "countryCode": "ES",
    "region": "iberia",
    "league": "LaLiga",
    "leagueKey": "laliga",
    "founded": 1907,
    "stadium": "Benito Villamarín",
    "capacity": 60721,
    "city": "Sevilla",
    "lat": 37.3565,
    "lng": -5.9818,
    "aliases": [
      "betis"
    ],
    "logoPath": "/logos/real-betis.png"
  },
  {
    "id": "real-madrid",
    "name": "Real Madrid",
    "country": "İspanya",
    "countryCode": "ES",
    "region": "iberia",
    "league": "LaLiga",
    "leagueKey": "laliga",
    "founded": 1902,
    "stadium": "Santiago Bernabéu",
    "capacity": 83186,
    "city": "Madrid",
    "lat": 40.4531,
    "lng": -3.6883,
    "aliases": [
      "real",
      "madrid",
      "rma"
    ],
    "logoPath": "/logos/real-madrid.png"
  },
  {
    "id": "real-sociedad",
    "name": "Real Sociedad",
    "country": "İspanya",
    "countryCode": "ES",
    "region": "iberia",
    "league": "LaLiga",
    "leagueKey": "laliga",
    "founded": 1909,
    "stadium": "Reale Arena",
    "capacity": 39313,
    "city": "San Sebastián",
    "lat": 43.3014,
    "lng": -1.9736,
    "aliases": [
      "sociedad"
    ],
    "logoPath": "/logos/real-sociedad.png"
  },
  {
    "id": "sevilla",
    "name": "Sevilla",
    "country": "İspanya",
    "countryCode": "ES",
    "region": "iberia",
    "league": "LaLiga",
    "leagueKey": "laliga",
    "founded": 1890,
    "stadium": "Ramón Sánchez-Pizjuán",
    "capacity": 43883,
    "city": "Sevilla",
    "lat": 37.384,
    "lng": -5.9706,
    "aliases": [
      "sevilla fc"
    ],
    "logoPath": "/logos/sevilla.png"
  },
  {
    "id": "valencia",
    "name": "Valencia",
    "country": "İspanya",
    "countryCode": "ES",
    "region": "iberia",
    "league": "LaLiga",
    "leagueKey": "laliga",
    "founded": 1919,
    "stadium": "Mestalla",
    "capacity": 49430,
    "city": "Valensiya",
    "lat": 39.4747,
    "lng": -0.3583,
    "aliases": [
      "valencia cf"
    ],
    "logoPath": "/logos/valencia.png"
  },
  {
    "id": "villarreal",
    "name": "Villarreal",
    "country": "İspanya",
    "countryCode": "ES",
    "region": "iberia",
    "league": "LaLiga",
    "leagueKey": "laliga",
    "founded": 1923,
    "stadium": "Estadio de la Cerámica",
    "capacity": 23008,
    "city": "Villarreal",
    "lat": 39.9442,
    "lng": -0.1035,
    "aliases": [
      "villarreal cf"
    ],
    "logoPath": "/logos/villarreal.png"
  },
  {
    "id": "ac-milan",
    "name": "AC Milan",
    "country": "İtalya",
    "countryCode": "IT",
    "region": "mediterranean",
    "league": "Serie A",
    "leagueKey": "serie_a",
    "founded": 1899,
    "stadium": "San Siro",
    "capacity": 75817,
    "city": "Milano",
    "lat": 45.4781,
    "lng": 9.124,
    "aliases": [
      "milan"
    ],
    "logoPath": "/logos/ac-milan.png"
  },
  {
    "id": "as-roma",
    "name": "AS Roma",
    "country": "İtalya",
    "countryCode": "IT",
    "region": "mediterranean",
    "league": "Serie A",
    "leagueKey": "serie_a",
    "founded": 1927,
    "stadium": "Stadio Olimpico",
    "capacity": 70634,
    "city": "Roma",
    "lat": 41.9341,
    "lng": 12.4547,
    "aliases": [
      "roma"
    ],
    "logoPath": "/logos/as-roma.png"
  },
  {
    "id": "atalanta",
    "name": "Atalanta",
    "country": "İtalya",
    "countryCode": "IT",
    "region": "mediterranean",
    "league": "Serie A",
    "leagueKey": "serie_a",
    "founded": 1907,
    "stadium": "Gewiss Stadium",
    "capacity": 24950,
    "city": "Bergamo",
    "lat": 45.7092,
    "lng": 9.6808,
    "aliases": [
      "bergamo"
    ],
    "logoPath": "/logos/atalanta.png"
  },
  {
    "id": "bologna",
    "name": "Bologna",
    "country": "İtalya",
    "countryCode": "IT",
    "region": "mediterranean",
    "league": "Serie A",
    "leagueKey": "serie_a",
    "founded": 1909,
    "stadium": "Renato Dall'Ara",
    "capacity": 38279,
    "city": "Bologna",
    "lat": 44.4923,
    "lng": 11.3098,
    "aliases": [
      "bologna fc"
    ],
    "logoPath": "/logos/bologna.png"
  },
  {
    "id": "cagliari",
    "name": "Cagliari",
    "country": "İtalya",
    "countryCode": "IT",
    "region": "mediterranean",
    "league": "Serie A",
    "leagueKey": "serie_a",
    "founded": 1920,
    "stadium": "Unipol Domus",
    "capacity": 16416,
    "city": "Cagliari",
    "lat": 39.1994,
    "lng": 9.1372,
    "aliases": [
      "cagliari calcio"
    ],
    "logoPath": "/logos/cagliari.png"
  },
  {
    "id": "como",
    "name": "Como",
    "country": "İtalya",
    "countryCode": "IT",
    "region": "mediterranean",
    "league": "Serie A",
    "leagueKey": "serie_a",
    "founded": 1907,
    "stadium": "Giuseppe Sinigaglia",
    "capacity": 13602,
    "city": "Como",
    "lat": 45.8142,
    "lng": 9.0725,
    "aliases": [
      "como 1907"
    ],
    "logoPath": "/logos/como.png"
  },
  {
    "id": "fiorentina",
    "name": "Fiorentina",
    "country": "İtalya",
    "countryCode": "IT",
    "region": "mediterranean",
    "league": "Serie A",
    "leagueKey": "serie_a",
    "founded": 1926,
    "stadium": "Artemio Franchi",
    "capacity": 43147,
    "city": "Floransa",
    "lat": 43.7808,
    "lng": 11.2823,
    "aliases": [
      "viola"
    ],
    "logoPath": "/logos/fiorentina.png"
  },
  {
    "id": "frosinone",
    "name": "Frosinone",
    "country": "İtalya",
    "countryCode": "IT",
    "region": "mediterranean",
    "league": "Serie A",
    "leagueKey": "serie_a",
    "founded": 1906,
    "stadium": "Benito Stirpe",
    "capacity": 16227,
    "city": "Frosinone",
    "lat": 41.6353,
    "lng": 13.3217,
    "aliases": [
      "frosinone calcio"
    ],
    "logoPath": "/logos/frosinone.png"
  },
  {
    "id": "genoa",
    "name": "Genoa",
    "country": "İtalya",
    "countryCode": "IT",
    "region": "mediterranean",
    "league": "Serie A",
    "leagueKey": "serie_a",
    "founded": 1893,
    "stadium": "Luigi Ferraris",
    "capacity": 33205,
    "city": "Cenova",
    "lat": 44.4165,
    "lng": 8.9525,
    "aliases": [
      "genoa cfc"
    ],
    "logoPath": "/logos/genoa.png"
  },
  {
    "id": "inter",
    "name": "Inter",
    "country": "İtalya",
    "countryCode": "IT",
    "region": "mediterranean",
    "league": "Serie A",
    "leagueKey": "serie_a",
    "founded": 1908,
    "stadium": "San Siro",
    "capacity": 75817,
    "city": "Milano",
    "lat": 45.4781,
    "lng": 9.124,
    "aliases": [
      "internazionale",
      "inter milan"
    ],
    "logoPath": "/logos/inter.png"
  },
  {
    "id": "juventus",
    "name": "Juventus",
    "country": "İtalya",
    "countryCode": "IT",
    "region": "mediterranean",
    "league": "Serie A",
    "leagueKey": "serie_a",
    "founded": 1897,
    "stadium": "Allianz Stadium",
    "capacity": 41507,
    "city": "Torino",
    "lat": 45.1096,
    "lng": 7.6413,
    "aliases": [
      "juve"
    ],
    "logoPath": "/logos/juventus.png"
  },
  {
    "id": "lazio",
    "name": "Lazio",
    "country": "İtalya",
    "countryCode": "IT",
    "region": "mediterranean",
    "league": "Serie A",
    "leagueKey": "serie_a",
    "founded": 1900,
    "stadium": "Stadio Olimpico",
    "capacity": 70634,
    "city": "Roma",
    "lat": 41.9341,
    "lng": 12.4547,
    "aliases": [
      "ss lazio"
    ],
    "logoPath": "/logos/lazio.png"
  },
  {
    "id": "lecce",
    "name": "Lecce",
    "country": "İtalya",
    "countryCode": "IT",
    "region": "mediterranean",
    "league": "Serie A",
    "leagueKey": "serie_a",
    "founded": 1908,
    "stadium": "Via del Mare",
    "capacity": 31533,
    "city": "Lecce",
    "lat": 40.3653,
    "lng": 18.2089,
    "aliases": [
      "us lecce"
    ],
    "logoPath": "/logos/lecce.png"
  },
  {
    "id": "monza",
    "name": "Monza",
    "country": "İtalya",
    "countryCode": "IT",
    "region": "mediterranean",
    "league": "Serie A",
    "leagueKey": "serie_a",
    "founded": 1912,
    "stadium": "U-Power Stadium",
    "capacity": 17102,
    "city": "Monza",
    "lat": 45.5828,
    "lng": 9.3081,
    "aliases": [
      "ac monza"
    ],
    "logoPath": "/logos/monza.png"
  },
  {
    "id": "napoli",
    "name": "Napoli",
    "country": "İtalya",
    "countryCode": "IT",
    "region": "mediterranean",
    "league": "Serie A",
    "leagueKey": "serie_a",
    "founded": 1926,
    "stadium": "Diego Armando Maradona",
    "capacity": 54726,
    "city": "Napoli",
    "lat": 40.8279,
    "lng": 14.1931,
    "aliases": [
      "ssc napoli"
    ],
    "logoPath": "/logos/napoli.png"
  },
  {
    "id": "parma",
    "name": "Parma",
    "country": "İtalya",
    "countryCode": "IT",
    "region": "mediterranean",
    "league": "Serie A",
    "leagueKey": "serie_a",
    "founded": 1913,
    "stadium": "Ennio Tardini",
    "capacity": 22352,
    "city": "Parma",
    "lat": 44.795,
    "lng": 10.3383,
    "aliases": [
      "parma calcio"
    ],
    "logoPath": "/logos/parma.png"
  },
  {
    "id": "sassuolo",
    "name": "Sassuolo",
    "country": "İtalya",
    "countryCode": "IT",
    "region": "mediterranean",
    "league": "Serie A",
    "leagueKey": "serie_a",
    "founded": 1920,
    "stadium": "Mapei Stadium",
    "capacity": 21525,
    "city": "Sassuolo",
    "lat": 44.7147,
    "lng": 10.6497,
    "aliases": [
      "us sassuolo"
    ],
    "logoPath": "/logos/sassuolo.png"
  },
  {
    "id": "torino",
    "name": "Torino",
    "country": "İtalya",
    "countryCode": "IT",
    "region": "mediterranean",
    "league": "Serie A",
    "leagueKey": "serie_a",
    "founded": 1906,
    "stadium": "Olimpico Grande Torino",
    "capacity": 28177,
    "city": "Torino",
    "lat": 45.0418,
    "lng": 7.65,
    "aliases": [
      "torino fc"
    ],
    "logoPath": "/logos/torino.png"
  },
  {
    "id": "udinese",
    "name": "Udinese",
    "country": "İtalya",
    "countryCode": "IT",
    "region": "mediterranean",
    "league": "Serie A",
    "leagueKey": "serie_a",
    "founded": 1896,
    "stadium": "Bluenergy Stadium",
    "capacity": 25132,
    "city": "Udine",
    "lat": 46.0815,
    "lng": 13.2001,
    "aliases": [
      "udinese calcio"
    ],
    "logoPath": "/logos/udinese.png"
  },
  {
    "id": "venezia",
    "name": "Venezia",
    "country": "İtalya",
    "countryCode": "IT",
    "region": "mediterranean",
    "league": "Serie A",
    "leagueKey": "serie_a",
    "founded": 1907,
    "stadium": "Pier Luigi Penzo",
    "capacity": 11150,
    "city": "Venedik",
    "lat": 45.4278,
    "lng": 12.3636,
    "aliases": [
      "venezia fc"
    ],
    "logoPath": "/logos/venezia.png"
  },
  {
    "id": "union-berlin",
    "name": "Union Berlin",
    "country": "Almanya",
    "countryCode": "DE",
    "region": "central_europe",
    "league": "Bundesliga",
    "leagueKey": "bundesliga",
    "founded": 1966,
    "stadium": "An der Alten Försterei",
    "capacity": 22012,
    "city": "Berlin",
    "lat": 52.4572,
    "lng": 13.5681,
    "aliases": [
      "1 fc union berlin"
    ],
    "logoPath": "/logos/union-berlin.png"
  },
  {
    "id": "augsburg",
    "name": "FC Augsburg",
    "country": "Almanya",
    "countryCode": "DE",
    "region": "central_europe",
    "league": "Bundesliga",
    "leagueKey": "bundesliga",
    "founded": 1907,
    "stadium": "WWK Arena",
    "capacity": 30660,
    "city": "Augsburg",
    "lat": 48.3231,
    "lng": 10.8858,
    "aliases": [
      "augsburg"
    ],
    "logoPath": "/logos/augsburg.png"
  },
  {
    "id": "bayer-leverkusen",
    "name": "Bayer Leverkusen",
    "country": "Almanya",
    "countryCode": "DE",
    "region": "central_europe",
    "league": "Bundesliga",
    "leagueKey": "bundesliga",
    "founded": 1904,
    "stadium": "BayArena",
    "capacity": 30210,
    "city": "Leverkusen",
    "lat": 51.0383,
    "lng": 7.0022,
    "aliases": [
      "leverkusen"
    ],
    "logoPath": "/logos/bayer-leverkusen.png"
  },
  {
    "id": "bayern-munich",
    "name": "Bayern Münih",
    "country": "Almanya",
    "countryCode": "DE",
    "region": "central_europe",
    "league": "Bundesliga",
    "leagueKey": "bundesliga",
    "founded": 1900,
    "stadium": "Allianz Arena",
    "capacity": 75024,
    "city": "Münih",
    "lat": 48.2188,
    "lng": 11.6247,
    "aliases": [
      "bayern",
      "bayern munich"
    ],
    "logoPath": "/logos/bayern-munich.png"
  },
  {
    "id": "borussia-dortmund",
    "name": "Borussia Dortmund",
    "country": "Almanya",
    "countryCode": "DE",
    "region": "central_europe",
    "league": "Bundesliga",
    "leagueKey": "bundesliga",
    "founded": 1909,
    "stadium": "Signal Iduna Park",
    "capacity": 81365,
    "city": "Dortmund",
    "lat": 51.4926,
    "lng": 7.4519,
    "aliases": [
      "bvb",
      "dortmund"
    ],
    "logoPath": "/logos/borussia-dortmund.png"
  },
  {
    "id": "monchengladbach",
    "name": "Borussia Mönchengladbach",
    "country": "Almanya",
    "countryCode": "DE",
    "region": "central_europe",
    "league": "Bundesliga",
    "leagueKey": "bundesliga",
    "founded": 1900,
    "stadium": "Borussia-Park",
    "capacity": 54042,
    "city": "Mönchengladbach",
    "lat": 51.1746,
    "lng": 6.3855,
    "aliases": [
      "gladbach",
      "bmg"
    ],
    "logoPath": "/logos/monchengladbach.png"
  },
  {
    "id": "eintracht-frankfurt",
    "name": "Eintracht Frankfurt",
    "country": "Almanya",
    "countryCode": "DE",
    "region": "central_europe",
    "league": "Bundesliga",
    "leagueKey": "bundesliga",
    "founded": 1899,
    "stadium": "Deutsche Bank Park",
    "capacity": 58000,
    "city": "Frankfurt",
    "lat": 50.0686,
    "lng": 8.6455,
    "aliases": [
      "frankfurt",
      "sge"
    ],
    "logoPath": "/logos/eintracht-frankfurt.png"
  },
  {
    "id": "fc-koln",
    "name": "1. FC Köln",
    "country": "Almanya",
    "countryCode": "DE",
    "region": "central_europe",
    "league": "Bundesliga",
    "leagueKey": "bundesliga",
    "founded": 1948,
    "stadium": "RheinEnergieStadion",
    "capacity": 50000,
    "city": "Köln",
    "lat": 50.9335,
    "lng": 6.875,
    "aliases": [
      "cologne",
      "koln"
    ],
    "logoPath": "/logos/fc-koln.png"
  },
  {
    "id": "hamburger-sv",
    "name": "Hamburger SV",
    "country": "Almanya",
    "countryCode": "DE",
    "region": "central_europe",
    "league": "Bundesliga",
    "leagueKey": "bundesliga",
    "founded": 1887,
    "stadium": "Volksparkstadion",
    "capacity": 57000,
    "city": "Hamburg",
    "lat": 53.5871,
    "lng": 9.8986,
    "aliases": [
      "hsv",
      "hamburg"
    ],
    "logoPath": "/logos/hamburger-sv.png"
  },
  {
    "id": "mainz-05",
    "name": "Mainz 05",
    "country": "Almanya",
    "countryCode": "DE",
    "region": "central_europe",
    "league": "Bundesliga",
    "leagueKey": "bundesliga",
    "founded": 1905,
    "stadium": "MEWA Arena",
    "capacity": 33305,
    "city": "Mainz",
    "lat": 49.984,
    "lng": 8.2244,
    "aliases": [
      "mainz"
    ],
    "logoPath": "/logos/mainz-05.png"
  },
  {
    "id": "rb-leipzig",
    "name": "RB Leipzig",
    "country": "Almanya",
    "countryCode": "DE",
    "region": "central_europe",
    "league": "Bundesliga",
    "leagueKey": "bundesliga",
    "founded": 2009,
    "stadium": "Red Bull Arena",
    "capacity": 47069,
    "city": "Leipzig",
    "lat": 51.3458,
    "lng": 12.3483,
    "aliases": [
      "leipzig",
      "rbl"
    ],
    "logoPath": "/logos/rb-leipzig.png"
  },
  {
    "id": "sc-freiburg",
    "name": "SC Freiburg",
    "country": "Almanya",
    "countryCode": "DE",
    "region": "central_europe",
    "league": "Bundesliga",
    "leagueKey": "bundesliga",
    "founded": 1904,
    "stadium": "Europa-Park Stadion",
    "capacity": 34700,
    "city": "Freiburg",
    "lat": 48.0211,
    "lng": 7.8297,
    "aliases": [
      "freiburg"
    ],
    "logoPath": "/logos/sc-freiburg.png"
  },
  {
    "id": "paderborn",
    "name": "SC Paderborn 07",
    "country": "Almanya",
    "countryCode": "DE",
    "region": "central_europe",
    "league": "Bundesliga",
    "leagueKey": "bundesliga",
    "founded": 1907,
    "stadium": "Home Deluxe Arena",
    "capacity": 15000,
    "city": "Paderborn",
    "lat": 51.7308,
    "lng": 8.7111,
    "aliases": [
      "paderborn"
    ],
    "logoPath": "/logos/paderborn.png"
  },
  {
    "id": "elversberg",
    "name": "SV Elversberg",
    "country": "Almanya",
    "countryCode": "DE",
    "region": "central_europe",
    "league": "Bundesliga",
    "leagueKey": "bundesliga",
    "founded": 1907,
    "stadium": "Waldstadion Kaiserlinde",
    "capacity": 10000,
    "city": "Spiesen-Elversberg",
    "lat": 49.3186,
    "lng": 7.1225,
    "aliases": [
      "elversberg"
    ],
    "logoPath": "/logos/elversberg.png"
  },
  {
    "id": "schalke-04",
    "name": "Schalke 04",
    "country": "Almanya",
    "countryCode": "DE",
    "region": "central_europe",
    "league": "Bundesliga",
    "leagueKey": "bundesliga",
    "founded": 1904,
    "stadium": "Veltins-Arena",
    "capacity": 62271,
    "city": "Gelsenkirchen",
    "lat": 51.5546,
    "lng": 7.0676,
    "aliases": [
      "schalke",
      "s04"
    ],
    "logoPath": "/logos/schalke-04.png"
  },
  {
    "id": "hoffenheim",
    "name": "TSG Hoffenheim",
    "country": "Almanya",
    "countryCode": "DE",
    "region": "central_europe",
    "league": "Bundesliga",
    "leagueKey": "bundesliga",
    "founded": 1899,
    "stadium": "PreZero Arena",
    "capacity": 30150,
    "city": "Sinsheim",
    "lat": 49.2381,
    "lng": 8.8875,
    "aliases": [
      "hoffenheim"
    ],
    "logoPath": "/logos/hoffenheim.png"
  },
  {
    "id": "vfb-stuttgart",
    "name": "VfB Stuttgart",
    "country": "Almanya",
    "countryCode": "DE",
    "region": "central_europe",
    "league": "Bundesliga",
    "leagueKey": "bundesliga",
    "founded": 1893,
    "stadium": "MHPArena",
    "capacity": 60058,
    "city": "Stuttgart",
    "lat": 48.7923,
    "lng": 9.2321,
    "aliases": [
      "stuttgart"
    ],
    "logoPath": "/logos/vfb-stuttgart.png"
  },
  {
    "id": "wolfsburg",
    "name": "VfL Wolfsburg",
    "country": "Almanya",
    "countryCode": "DE",
    "region": "central_europe",
    "league": "Bundesliga",
    "leagueKey": "bundesliga",
    "founded": 1945,
    "stadium": "Volkswagen Arena",
    "capacity": 28917,
    "city": "Wolfsburg",
    "lat": 52.4326,
    "lng": 10.8039,
    "aliases": [
      "wolfsburg"
    ],
    "logoPath": "/logos/wolfsburg.png"
  },
  {
    "id": "werder-bremen",
    "name": "Werder Bremen",
    "country": "Almanya",
    "countryCode": "DE",
    "region": "central_europe",
    "league": "Bundesliga",
    "leagueKey": "bundesliga",
    "founded": 1899,
    "stadium": "Weserstadion",
    "capacity": 42100,
    "city": "Bremen",
    "lat": 53.0664,
    "lng": 8.8376,
    "aliases": [
      "bremen",
      "werder"
    ],
    "logoPath": "/logos/werder-bremen.png"
  },
  {
    "id": "auxerre",
    "name": "AJ Auxerre",
    "country": "Fransa",
    "countryCode": "FR",
    "region": "west_europe",
    "league": "Ligue 1",
    "leagueKey": "ligue_1",
    "founded": 1905,
    "stadium": "Stade de l'Abbé-Deschamps",
    "capacity": 18541,
    "city": "Auxerre",
    "lat": 47.7867,
    "lng": 3.5886,
    "aliases": [
      "auxerre"
    ],
    "logoPath": "/logos/auxerre.png"
  },
  {
    "id": "monaco",
    "name": "AS Monaco",
    "country": "Fransa",
    "countryCode": "FR",
    "region": "west_europe",
    "league": "Ligue 1",
    "leagueKey": "ligue_1",
    "founded": 1924,
    "stadium": "Stade Louis II",
    "capacity": 18523,
    "city": "Monako",
    "lat": 43.7276,
    "lng": 7.4156,
    "aliases": [
      "monaco"
    ],
    "logoPath": "/logos/monaco.png"
  },
  {
    "id": "angers",
    "name": "Angers SCO",
    "country": "Fransa",
    "countryCode": "FR",
    "region": "west_europe",
    "league": "Ligue 1",
    "leagueKey": "ligue_1",
    "founded": 1919,
    "stadium": "Stade Raymond Kopa",
    "capacity": 19350,
    "city": "Angers",
    "lat": 47.4604,
    "lng": -0.5308,
    "aliases": [
      "angers"
    ],
    "logoPath": "/logos/angers.png"
  },
  {
    "id": "brest",
    "name": "Stade Brestois",
    "country": "Fransa",
    "countryCode": "FR",
    "region": "west_europe",
    "league": "Ligue 1",
    "leagueKey": "ligue_1",
    "founded": 1950,
    "stadium": "Stade Francis-Le Blé",
    "capacity": 15220,
    "city": "Brest",
    "lat": 48.4029,
    "lng": -4.4617,
    "aliases": [
      "brest"
    ],
    "logoPath": "/logos/brest.png"
  },
  {
    "id": "le-havre",
    "name": "Le Havre AC",
    "country": "Fransa",
    "countryCode": "FR",
    "region": "west_europe",
    "league": "Ligue 1",
    "leagueKey": "ligue_1",
    "founded": 1872,
    "stadium": "Stade Océane",
    "capacity": 25178,
    "city": "Le Havre",
    "lat": 49.4989,
    "lng": 0.1696,
    "aliases": [
      "le havre"
    ],
    "logoPath": "/logos/le-havre.png"
  },
  {
    "id": "le-mans",
    "name": "Le Mans FC",
    "country": "Fransa",
    "countryCode": "FR",
    "region": "west_europe",
    "league": "Ligue 1",
    "leagueKey": "ligue_1",
    "founded": 1985,
    "stadium": "Stade Marie-Marvingt",
    "capacity": 25064,
    "city": "Le Mans",
    "lat": 47.9553,
    "lng": 0.2225,
    "aliases": [
      "le mans"
    ],
    "logoPath": "/logos/le-mans.png"
  },
  {
    "id": "lens",
    "name": "RC Lens",
    "country": "Fransa",
    "countryCode": "FR",
    "region": "west_europe",
    "league": "Ligue 1",
    "leagueKey": "ligue_1",
    "founded": 1906,
    "stadium": "Stade Bollaert-Delelis",
    "capacity": 38223,
    "city": "Lens",
    "lat": 50.4329,
    "lng": 2.815,
    "aliases": [
      "lens"
    ],
    "logoPath": "/logos/lens.png"
  },
  {
    "id": "lille",
    "name": "Lille",
    "country": "Fransa",
    "countryCode": "FR",
    "region": "west_europe",
    "league": "Ligue 1",
    "leagueKey": "ligue_1",
    "founded": 1944,
    "stadium": "Stade Pierre-Mauroy",
    "capacity": 50186,
    "city": "Lille",
    "lat": 50.612,
    "lng": 3.1305,
    "aliases": [
      "losc"
    ],
    "logoPath": "/logos/lille.png"
  },
  {
    "id": "lorient",
    "name": "FC Lorient",
    "country": "Fransa",
    "countryCode": "FR",
    "region": "west_europe",
    "league": "Ligue 1",
    "leagueKey": "ligue_1",
    "founded": 1926,
    "stadium": "Stade du Moustoir",
    "capacity": 18890,
    "city": "Lorient",
    "lat": 47.7486,
    "lng": -3.3694,
    "aliases": [
      "lorient"
    ],
    "logoPath": "/logos/lorient.png"
  },
  {
    "id": "lyon",
    "name": "Olympique Lyon",
    "country": "Fransa",
    "countryCode": "FR",
    "region": "west_europe",
    "league": "Ligue 1",
    "leagueKey": "ligue_1",
    "founded": 1950,
    "stadium": "Groupama Stadium",
    "capacity": 59186,
    "city": "Lyon",
    "lat": 45.7653,
    "lng": 4.982,
    "aliases": [
      "ol",
      "lyon"
    ],
    "logoPath": "/logos/lyon.png"
  },
  {
    "id": "marseille",
    "name": "Olympique Marsilya",
    "country": "Fransa",
    "countryCode": "FR",
    "region": "west_europe",
    "league": "Ligue 1",
    "leagueKey": "ligue_1",
    "founded": 1899,
    "stadium": "Stade Vélodrome",
    "capacity": 67394,
    "city": "Marsilya",
    "lat": 43.2698,
    "lng": 5.3959,
    "aliases": [
      "om",
      "marseille",
      "marsilya"
    ],
    "logoPath": "/logos/marseille.png"
  },
  {
    "id": "nice",
    "name": "OGC Nice",
    "country": "Fransa",
    "countryCode": "FR",
    "region": "west_europe",
    "league": "Ligue 1",
    "leagueKey": "ligue_1",
    "founded": 1904,
    "stadium": "Allianz Riviera",
    "capacity": 36178,
    "city": "Nice",
    "lat": 43.7051,
    "lng": 7.1926,
    "aliases": [
      "nice"
    ],
    "logoPath": "/logos/nice.png"
  },
  {
    "id": "paris-fc",
    "name": "Paris FC",
    "country": "Fransa",
    "countryCode": "FR",
    "region": "west_europe",
    "league": "Ligue 1",
    "leagueKey": "ligue_1",
    "founded": 1969,
    "stadium": "Stade Jean-Bouin",
    "capacity": 20000,
    "city": "Paris",
    "lat": 48.8431,
    "lng": 2.2531,
    "aliases": [
      "pfc"
    ],
    "logoPath": "/logos/paris-fc.png"
  },
  {
    "id": "psg",
    "name": "Paris Saint-Germain",
    "country": "Fransa",
    "countryCode": "FR",
    "region": "west_europe",
    "league": "Ligue 1",
    "leagueKey": "ligue_1",
    "founded": 1970,
    "stadium": "Parc des Princes",
    "capacity": 47929,
    "city": "Paris",
    "lat": 48.8414,
    "lng": 2.253,
    "aliases": [
      "psg",
      "paris"
    ],
    "logoPath": "/logos/psg.png"
  },
  {
    "id": "rennes",
    "name": "Stade Rennais",
    "country": "Fransa",
    "countryCode": "FR",
    "region": "west_europe",
    "league": "Ligue 1",
    "leagueKey": "ligue_1",
    "founded": 1901,
    "stadium": "Roazhon Park",
    "capacity": 29778,
    "city": "Rennes",
    "lat": 48.1075,
    "lng": -1.7128,
    "aliases": [
      "rennes"
    ],
    "logoPath": "/logos/rennes.png"
  },
  {
    "id": "strasbourg",
    "name": "RC Strasbourg",
    "country": "Fransa",
    "countryCode": "FR",
    "region": "west_europe",
    "league": "Ligue 1",
    "leagueKey": "ligue_1",
    "founded": 1906,
    "stadium": "Stade de la Meinau",
    "capacity": 26109,
    "city": "Strazburg",
    "lat": 48.56,
    "lng": 7.755,
    "aliases": [
      "strasbourg"
    ],
    "logoPath": "/logos/strasbourg.png"
  },
  {
    "id": "toulouse",
    "name": "Toulouse FC",
    "country": "Fransa",
    "countryCode": "FR",
    "region": "west_europe",
    "league": "Ligue 1",
    "leagueKey": "ligue_1",
    "founded": 1970,
    "stadium": "Stadium de Toulouse",
    "capacity": 33150,
    "city": "Toulouse",
    "lat": 43.5831,
    "lng": 1.4342,
    "aliases": [
      "toulouse"
    ],
    "logoPath": "/logos/toulouse.png"
  },
  {
    "id": "troyes",
    "name": "ESTAC Troyes",
    "country": "Fransa",
    "countryCode": "FR",
    "region": "west_europe",
    "league": "Ligue 1",
    "leagueKey": "ligue_1",
    "founded": 1986,
    "stadium": "Stade de l'Aube",
    "capacity": 20400,
    "city": "Troyes",
    "lat": 48.3075,
    "lng": 4.0984,
    "aliases": [
      "troyes"
    ],
    "logoPath": "/logos/troyes.png"
  },
  {
    "id": "ado-den-haag",
    "name": "ADO Den Haag",
    "country": "Hollanda",
    "countryCode": "NL",
    "region": "benelux",
    "league": "Eredivisie",
    "leagueKey": "other",
    "founded": 1905,
    "stadium": "Bingoal Stadion",
    "capacity": 15000,
    "city": "Lahey",
    "lat": 52.0622,
    "lng": 4.3831,
    "aliases": [
      "ado"
    ],
    "logoPath": "/logos/ado-den-haag.png"
  },
  {
    "id": "az-alkmaar",
    "name": "AZ Alkmaar",
    "country": "Hollanda",
    "countryCode": "NL",
    "region": "benelux",
    "league": "Eredivisie",
    "leagueKey": "other",
    "founded": 1967,
    "stadium": "AFAS Stadion",
    "capacity": 19478,
    "city": "Alkmaar",
    "lat": 52.6125,
    "lng": 4.7422,
    "aliases": [
      "az"
    ],
    "logoPath": "/logos/az-alkmaar.png"
  },
  {
    "id": "ajax",
    "name": "Ajax",
    "country": "Hollanda",
    "countryCode": "NL",
    "region": "benelux",
    "league": "Eredivisie",
    "leagueKey": "other",
    "founded": 1900,
    "stadium": "Johan Cruyff Arena",
    "capacity": 55865,
    "city": "Amsterdam",
    "lat": 52.3144,
    "lng": 4.9419,
    "aliases": [
      "afc ajax",
      "amsterdam"
    ],
    "logoPath": "/logos/ajax.png"
  },
  {
    "id": "excelsior",
    "name": "Excelsior Rotterdam",
    "country": "Hollanda",
    "countryCode": "NL",
    "region": "benelux",
    "league": "Eredivisie",
    "leagueKey": "other",
    "founded": 1902,
    "stadium": "Van Donge & De Roo Stadion",
    "capacity": 4400,
    "city": "Rotterdam",
    "lat": 51.9171,
    "lng": 4.5206,
    "aliases": [
      "excelsior"
    ],
    "logoPath": "/logos/excelsior.png"
  },
  {
    "id": "groningen",
    "name": "FC Groningen",
    "country": "Hollanda",
    "countryCode": "NL",
    "region": "benelux",
    "league": "Eredivisie",
    "leagueKey": "other",
    "founded": 1971,
    "stadium": "Euroborg",
    "capacity": 22550,
    "city": "Groningen",
    "lat": 53.2058,
    "lng": 6.5917,
    "aliases": [
      "groningen"
    ],
    "logoPath": "/logos/groningen.png"
  },
  {
    "id": "twente",
    "name": "FC Twente",
    "country": "Hollanda",
    "countryCode": "NL",
    "region": "benelux",
    "league": "Eredivisie",
    "leagueKey": "other",
    "founded": 1965,
    "stadium": "De Grolsch Veste",
    "capacity": 30205,
    "city": "Enschede",
    "lat": 52.2367,
    "lng": 6.8375,
    "aliases": [
      "twente"
    ],
    "logoPath": "/logos/twente.png"
  },
  {
    "id": "utrecht",
    "name": "FC Utrecht",
    "country": "Hollanda",
    "countryCode": "NL",
    "region": "benelux",
    "league": "Eredivisie",
    "leagueKey": "other",
    "founded": 1970,
    "stadium": "Stadion Galgenwaard",
    "capacity": 23750,
    "city": "Utrecht",
    "lat": 52.0783,
    "lng": 5.1458,
    "aliases": [
      "utrecht"
    ],
    "logoPath": "/logos/utrecht.png"
  },
  {
    "id": "feyenoord",
    "name": "Feyenoord",
    "country": "Hollanda",
    "countryCode": "NL",
    "region": "benelux",
    "league": "Eredivisie",
    "leagueKey": "other",
    "founded": 1908,
    "stadium": "De Kuip",
    "capacity": 47500,
    "city": "Rotterdam",
    "lat": 51.8939,
    "lng": 4.5231,
    "aliases": [
      "rotterdam"
    ],
    "logoPath": "/logos/feyenoord.png"
  },
  {
    "id": "fortuna-sittard",
    "name": "Fortuna Sittard",
    "country": "Hollanda",
    "countryCode": "NL",
    "region": "benelux",
    "league": "Eredivisie",
    "leagueKey": "other",
    "founded": 1968,
    "stadium": "Fortuna Sittard Stadion",
    "capacity": 12500,
    "city": "Sittard",
    "lat": 50.9922,
    "lng": 5.8444,
    "aliases": [
      "fortuna"
    ],
    "logoPath": "/logos/fortuna-sittard.png"
  },
  {
    "id": "go-ahead-eagles",
    "name": "Go Ahead Eagles",
    "country": "Hollanda",
    "countryCode": "NL",
    "region": "benelux",
    "league": "Eredivisie",
    "leagueKey": "other",
    "founded": 1902,
    "stadium": "De Adelaarshorst",
    "capacity": 10400,
    "city": "Deventer",
    "lat": 52.2603,
    "lng": 6.1728,
    "aliases": [
      "eagles"
    ],
    "logoPath": "/logos/go-ahead-eagles.png"
  },
  {
    "id": "heerenveen",
    "name": "SC Heerenveen",
    "country": "Hollanda",
    "countryCode": "NL",
    "region": "benelux",
    "league": "Eredivisie",
    "leagueKey": "other",
    "founded": 1920,
    "stadium": "Abe Lenstra Stadion",
    "capacity": 27224,
    "city": "Heerenveen",
    "lat": 52.9586,
    "lng": 5.9361,
    "aliases": [
      "heerenveen"
    ],
    "logoPath": "/logos/heerenveen.png"
  },
  {
    "id": "nec-nijmegen",
    "name": "NEC Nijmegen",
    "country": "Hollanda",
    "countryCode": "NL",
    "region": "benelux",
    "league": "Eredivisie",
    "leagueKey": "other",
    "founded": 1900,
    "stadium": "Goffertstadion",
    "capacity": 12500,
    "city": "Nijmegen",
    "lat": 51.8225,
    "lng": 5.8364,
    "aliases": [
      "nec"
    ],
    "logoPath": "/logos/nec-nijmegen.png"
  },
  {
    "id": "pec-zwolle",
    "name": "PEC Zwolle",
    "country": "Hollanda",
    "countryCode": "NL",
    "region": "benelux",
    "league": "Eredivisie",
    "leagueKey": "other",
    "founded": 1910,
    "stadium": "MAC³PARK Stadion",
    "capacity": 14000,
    "city": "Zwolle",
    "lat": 52.5181,
    "lng": 6.1219,
    "aliases": [
      "zwolle"
    ],
    "logoPath": "/logos/pec-zwolle.png"
  },
  {
    "id": "psv",
    "name": "PSV Eindhoven",
    "country": "Hollanda",
    "countryCode": "NL",
    "region": "benelux",
    "league": "Eredivisie",
    "leagueKey": "other",
    "founded": 1913,
    "stadium": "Philips Stadion",
    "capacity": 35000,
    "city": "Eindhoven",
    "lat": 51.4417,
    "lng": 5.4675,
    "aliases": [
      "psv",
      "eindhoven"
    ],
    "logoPath": "/logos/psv.png"
  },
  {
    "id": "cambuur",
    "name": "SC Cambuur",
    "country": "Hollanda",
    "countryCode": "NL",
    "region": "benelux",
    "league": "Eredivisie",
    "leagueKey": "other",
    "founded": 1964,
    "stadium": "Kooi Stadion",
    "capacity": 15000,
    "city": "Leeuwarden",
    "lat": 53.1994,
    "lng": 5.7647,
    "aliases": [
      "cambuur"
    ],
    "logoPath": "/logos/cambuur.png"
  },
  {
    "id": "sparta-rotterdam",
    "name": "Sparta Rotterdam",
    "country": "Hollanda",
    "countryCode": "NL",
    "region": "benelux",
    "league": "Eredivisie",
    "leagueKey": "other",
    "founded": 1888,
    "stadium": "Het Kasteel",
    "capacity": 11000,
    "city": "Rotterdam",
    "lat": 51.9194,
    "lng": 4.4336,
    "aliases": [
      "sparta"
    ],
    "logoPath": "/logos/sparta-rotterdam.png"
  },
  {
    "id": "telstar",
    "name": "SC Telstar",
    "country": "Hollanda",
    "countryCode": "NL",
    "region": "benelux",
    "league": "Eredivisie",
    "leagueKey": "other",
    "founded": 1963,
    "stadium": "711 Stadion",
    "capacity": 5200,
    "city": "Velsen-Zuid",
    "lat": 52.455,
    "lng": 4.6344,
    "aliases": [
      "telstar"
    ],
    "logoPath": "/logos/telstar.png"
  },
  {
    "id": "willem-ii",
    "name": "Willem II",
    "country": "Hollanda",
    "countryCode": "NL",
    "region": "benelux",
    "league": "Eredivisie",
    "leagueKey": "other",
    "founded": 1896,
    "stadium": "Koning Willem II Stadion",
    "capacity": 14700,
    "city": "Tilburg",
    "lat": 51.5428,
    "lng": 5.0669,
    "aliases": [
      "willem"
    ],
    "logoPath": "/logos/willem-ii.png"
  },
  {
    "id": "academico-viseu",
    "name": "Académico de Viseu",
    "country": "Portekiz",
    "countryCode": "PT",
    "region": "iberia",
    "league": "Primeira Liga",
    "leagueKey": "other",
    "founded": 1914,
    "stadium": "Estádio do Fontelo",
    "capacity": 6912,
    "city": "Viseu",
    "lat": 40.6594,
    "lng": -7.9011,
    "aliases": [
      "viseu"
    ],
    "logoPath": "/logos/academico-viseu.png"
  },
  {
    "id": "alverca",
    "name": "FC Alverca",
    "country": "Portekiz",
    "countryCode": "PT",
    "region": "iberia",
    "league": "Primeira Liga",
    "leagueKey": "other",
    "founded": 1939,
    "stadium": "Complexo Desportivo de Alverca",
    "capacity": 7705,
    "city": "Alverca",
    "lat": 38.8936,
    "lng": -9.0389,
    "aliases": [
      "alverca"
    ],
    "logoPath": "/logos/alverca.png"
  },
  {
    "id": "arouca",
    "name": "FC Arouca",
    "country": "Portekiz",
    "countryCode": "PT",
    "region": "iberia",
    "league": "Primeira Liga",
    "leagueKey": "other",
    "founded": 1951,
    "stadium": "Estádio Municipal de Arouca",
    "capacity": 5600,
    "city": "Arouca",
    "lat": 40.9286,
    "lng": -8.2481,
    "aliases": [
      "arouca"
    ],
    "logoPath": "/logos/arouca.png"
  },
  {
    "id": "benfica",
    "name": "Benfica",
    "country": "Portekiz",
    "countryCode": "PT",
    "region": "iberia",
    "league": "Primeira Liga",
    "leagueKey": "other",
    "founded": 1904,
    "stadium": "Estádio da Luz",
    "capacity": 64642,
    "city": "Lizbon",
    "lat": 38.7527,
    "lng": -9.1847,
    "aliases": [
      "sl benfica"
    ],
    "logoPath": "/logos/benfica.png"
  },
  {
    "id": "braga",
    "name": "SC Braga",
    "country": "Portekiz",
    "countryCode": "PT",
    "region": "iberia",
    "league": "Primeira Liga",
    "leagueKey": "other",
    "founded": 1921,
    "stadium": "Estádio Municipal de Braga",
    "capacity": 30286,
    "city": "Braga",
    "lat": 41.5622,
    "lng": -8.431,
    "aliases": [
      "braga"
    ],
    "logoPath": "/logos/braga.png"
  },
  {
    "id": "nacional",
    "name": "CD Nacional",
    "country": "Portekiz",
    "countryCode": "PT",
    "region": "iberia",
    "league": "Primeira Liga",
    "leagueKey": "other",
    "founded": 1910,
    "stadium": "Estádio da Madeira",
    "capacity": 5200,
    "city": "Funchal",
    "lat": 32.6708,
    "lng": -16.8836,
    "aliases": [
      "nacional"
    ],
    "logoPath": "/logos/nacional.png"
  },
  {
    "id": "casa-pia",
    "name": "Casa Pia",
    "country": "Portekiz",
    "countryCode": "PT",
    "region": "iberia",
    "league": "Primeira Liga",
    "leagueKey": "other",
    "founded": 1920,
    "stadium": "Estádio Pina Manique",
    "capacity": 5000,
    "city": "Lizbon",
    "lat": 38.7325,
    "lng": -9.1997,
    "aliases": [
      "casa pia ac"
    ],
    "logoPath": "/logos/casa-pia.png"
  },
  {
    "id": "estoril",
    "name": "Estoril Praia",
    "country": "Portekiz",
    "countryCode": "PT",
    "region": "iberia",
    "league": "Primeira Liga",
    "leagueKey": "other",
    "founded": 1939,
    "stadium": "Estádio António Coimbra da Mota",
    "capacity": 8015,
    "city": "Estoril",
    "lat": 38.7161,
    "lng": -9.4061,
    "aliases": [
      "estoril"
    ],
    "logoPath": "/logos/estoril.png"
  },
  {
    "id": "estrela",
    "name": "Estrela da Amadora",
    "country": "Portekiz",
    "countryCode": "PT",
    "region": "iberia",
    "league": "Primeira Liga",
    "leagueKey": "other",
    "founded": 1932,
    "stadium": "Estádio José Gomes",
    "capacity": 9288,
    "city": "Amadora",
    "lat": 38.7522,
    "lng": -9.2286,
    "aliases": [
      "estrela"
    ],
    "logoPath": "/logos/estrela.png"
  },
  {
    "id": "famalicao",
    "name": "FC Famalicão",
    "country": "Portekiz",
    "countryCode": "PT",
    "region": "iberia",
    "league": "Primeira Liga",
    "leagueKey": "other",
    "founded": 1931,
    "stadium": "Estádio Municipal de Famalicão",
    "capacity": 5186,
    "city": "Famalicão",
    "lat": 41.4144,
    "lng": -8.5219,
    "aliases": [
      "famalicao"
    ],
    "logoPath": "/logos/famalicao.png"
  },
  {
    "id": "porto",
    "name": "FC Porto",
    "country": "Portekiz",
    "countryCode": "PT",
    "region": "iberia",
    "league": "Primeira Liga",
    "leagueKey": "other",
    "founded": 1893,
    "stadium": "Estádio do Dragão",
    "capacity": 50033,
    "city": "Porto",
    "lat": 41.1618,
    "lng": -8.5836,
    "aliases": [
      "porto"
    ],
    "logoPath": "/logos/porto.png"
  },
  {
    "id": "gil-vicente",
    "name": "Gil Vicente",
    "country": "Portekiz",
    "countryCode": "PT",
    "region": "iberia",
    "league": "Primeira Liga",
    "leagueKey": "other",
    "founded": 1924,
    "stadium": "Estádio Cidade de Barcelos",
    "capacity": 12046,
    "city": "Barcelos",
    "lat": 41.5514,
    "lng": -8.6228,
    "aliases": [
      "gil vicente fc"
    ],
    "logoPath": "/logos/gil-vicente.png"
  },
  {
    "id": "maritimo",
    "name": "CS Marítimo",
    "country": "Portekiz",
    "countryCode": "PT",
    "region": "iberia",
    "league": "Primeira Liga",
    "leagueKey": "other",
    "founded": 1910,
    "stadium": "Estádio do Marítimo",
    "capacity": 10600,
    "city": "Funchal",
    "lat": 32.6458,
    "lng": -16.9289,
    "aliases": [
      "maritimo"
    ],
    "logoPath": "/logos/maritimo.png"
  },
  {
    "id": "moreirense",
    "name": "Moreirense",
    "country": "Portekiz",
    "countryCode": "PT",
    "region": "iberia",
    "league": "Primeira Liga",
    "leagueKey": "other",
    "founded": 1938,
    "stadium": "Parque Joaquim de Almeida Freitas",
    "capacity": 6153,
    "city": "Moreira de Cónegos",
    "lat": 41.3792,
    "lng": -8.3547,
    "aliases": [
      "moreirense fc"
    ],
    "logoPath": "/logos/moreirense.png"
  },
  {
    "id": "rio-ave",
    "name": "Rio Ave",
    "country": "Portekiz",
    "countryCode": "PT",
    "region": "iberia",
    "league": "Primeira Liga",
    "leagueKey": "other",
    "founded": 1939,
    "stadium": "Estádio dos Arcos",
    "capacity": 5300,
    "city": "Vila do Conde",
    "lat": 41.3628,
    "lng": -8.74,
    "aliases": [
      "rio ave fc"
    ],
    "logoPath": "/logos/rio-ave.png"
  },
  {
    "id": "santa-clara",
    "name": "Santa Clara",
    "country": "Portekiz",
    "countryCode": "PT",
    "region": "iberia",
    "league": "Primeira Liga",
    "leagueKey": "other",
    "founded": 1921,
    "stadium": "Estádio de São Miguel",
    "capacity": 12500,
    "city": "Ponta Delgada",
    "lat": 37.7469,
    "lng": -25.6611,
    "aliases": [
      "cd santa clara"
    ],
    "logoPath": "/logos/santa-clara.png"
  },
  {
    "id": "sporting-cp",
    "name": "Sporting CP",
    "country": "Portekiz",
    "countryCode": "PT",
    "region": "iberia",
    "league": "Primeira Liga",
    "leagueKey": "other",
    "founded": 1906,
    "stadium": "Estádio José Alvalade",
    "capacity": 50095,
    "city": "Lizbon",
    "lat": 38.7612,
    "lng": -9.1608,
    "aliases": [
      "sporting",
      "sporting lizbon"
    ],
    "logoPath": "/logos/sporting-cp.png"
  },
  {
    "id": "vitoria-guimaraes",
    "name": "Vitória de Guimarães",
    "country": "Portekiz",
    "countryCode": "PT",
    "region": "iberia",
    "league": "Primeira Liga",
    "leagueKey": "other",
    "founded": 1922,
    "stadium": "Estádio D. Afonso Henriques",
    "capacity": 30000,
    "city": "Guimarães",
    "lat": 41.4458,
    "lng": -8.3011,
    "aliases": [
      "guimaraes",
      "vitoria sc"
    ],
    "logoPath": "/logos/vitoria-guimaraes.png"
  },
  {
    "id": "anderlecht",
    "name": "Anderlecht",
    "country": "Belçika",
    "countryCode": "BE",
    "region": "benelux",
    "league": "Pro League",
    "leagueKey": "other",
    "founded": 1908,
    "stadium": "Lotto Park",
    "capacity": 21500,
    "city": "Brüksel",
    "lat": 50.8342,
    "lng": 4.2983,
    "aliases": [
      "rsc anderlecht"
    ],
    "logoPath": "/logos/anderlecht.png"
  },
  {
    "id": "antwerp",
    "name": "Royal Antwerp",
    "country": "Belçika",
    "countryCode": "BE",
    "region": "benelux",
    "league": "Pro League",
    "leagueKey": "other",
    "founded": 1880,
    "stadium": "Bosuilstadion",
    "capacity": 16144,
    "city": "Anvers",
    "lat": 51.2322,
    "lng": 4.4722,
    "aliases": [
      "antwerp"
    ],
    "logoPath": "/logos/antwerp.png"
  },
  {
    "id": "cercle-brugge",
    "name": "Cercle Brugge",
    "country": "Belçika",
    "countryCode": "BE",
    "region": "benelux",
    "league": "Pro League",
    "leagueKey": "other",
    "founded": 1899,
    "stadium": "Jan Breydel Stadium",
    "capacity": 29062,
    "city": "Brugge",
    "lat": 51.1933,
    "lng": 3.1806,
    "aliases": [
      "cercle"
    ],
    "logoPath": "/logos/cercle-brugge.png"
  },
  {
    "id": "club-brugge",
    "name": "Club Brugge",
    "country": "Belçika",
    "countryCode": "BE",
    "region": "benelux",
    "league": "Pro League",
    "leagueKey": "other",
    "founded": 1891,
    "stadium": "Jan Breydel Stadium",
    "capacity": 29062,
    "city": "Brugge",
    "lat": 51.1933,
    "lng": 3.1806,
    "aliases": [
      "brugge"
    ],
    "logoPath": "/logos/club-brugge.png"
  },
  {
    "id": "kaa-gent",
    "name": "KAA Gent",
    "country": "Belçika",
    "countryCode": "BE",
    "region": "benelux",
    "league": "Pro League",
    "leagueKey": "other",
    "founded": 1900,
    "stadium": "Planet Group Arena",
    "capacity": 20000,
    "city": "Gent",
    "lat": 51.0161,
    "lng": 3.7339,
    "aliases": [
      "gent"
    ],
    "logoPath": "/logos/kaa-gent.png"
  },
  {
    "id": "kortrijk",
    "name": "KV Kortrijk",
    "country": "Belçika",
    "countryCode": "BE",
    "region": "benelux",
    "league": "Pro League",
    "leagueKey": "other",
    "founded": 1901,
    "stadium": "Guldensporenstadion",
    "capacity": 9399,
    "city": "Kortrijk",
    "lat": 50.835,
    "lng": 3.2494,
    "aliases": [
      "kortrijk"
    ],
    "logoPath": "/logos/kortrijk.png"
  },
  {
    "id": "mechelen",
    "name": "KV Mechelen",
    "country": "Belçika",
    "countryCode": "BE",
    "region": "benelux",
    "league": "Pro League",
    "leagueKey": "other",
    "founded": 1904,
    "stadium": "AFAS Stadion",
    "capacity": 16672,
    "city": "Mechelen",
    "lat": 51.0372,
    "lng": 4.4864,
    "aliases": [
      "mechelen"
    ],
    "logoPath": "/logos/mechelen.png"
  },
  {
    "id": "westerlo",
    "name": "KVC Westerlo",
    "country": "Belçika",
    "countryCode": "BE",
    "region": "benelux",
    "league": "Pro League",
    "leagueKey": "other",
    "founded": 1933,
    "stadium": "Het Kuipje",
    "capacity": 8035,
    "city": "Westerlo",
    "lat": 51.0947,
    "lng": 4.9297,
    "aliases": [
      "westerlo"
    ],
    "logoPath": "/logos/westerlo.png"
  },
  {
    "id": "lommel",
    "name": "Lommel SK",
    "country": "Belçika",
    "countryCode": "BE",
    "region": "benelux",
    "league": "Pro League",
    "leagueKey": "other",
    "founded": 2003,
    "stadium": "Soevereinstadion",
    "capacity": 8000,
    "city": "Lommel",
    "lat": 51.2253,
    "lng": 5.3186,
    "aliases": [
      "lommel"
    ],
    "logoPath": "/logos/lommel.png"
  },
  {
    "id": "oh-leuven",
    "name": "OH Leuven",
    "country": "Belçika",
    "countryCode": "BE",
    "region": "benelux",
    "league": "Pro League",
    "leagueKey": "other",
    "founded": 2002,
    "stadium": "King Power at Den Dreef",
    "capacity": 10020,
    "city": "Leuven",
    "lat": 50.8672,
    "lng": 4.695,
    "aliases": [
      "leuven",
      "ohl"
    ],
    "logoPath": "/logos/oh-leuven.png"
  },
  {
    "id": "la-louviere",
    "name": "RAAL La Louvière",
    "country": "Belçika",
    "countryCode": "BE",
    "region": "benelux",
    "league": "Pro League",
    "leagueKey": "other",
    "founded": 2017,
    "stadium": "Easi Arena",
    "capacity": 8050,
    "city": "La Louvière",
    "lat": 50.4783,
    "lng": 4.1981,
    "aliases": [
      "la louviere"
    ],
    "logoPath": "/logos/la-louviere.png"
  },
  {
    "id": "genk",
    "name": "KRC Genk",
    "country": "Belçika",
    "countryCode": "BE",
    "region": "benelux",
    "league": "Pro League",
    "leagueKey": "other",
    "founded": 1988,
    "stadium": "Cegeka Arena",
    "capacity": 23718,
    "city": "Genk",
    "lat": 51.005,
    "lng": 5.5333,
    "aliases": [
      "genk"
    ],
    "logoPath": "/logos/genk.png"
  },
  {
    "id": "charleroi",
    "name": "Sporting Charleroi",
    "country": "Belçika",
    "countryCode": "BE",
    "region": "benelux",
    "league": "Pro League",
    "leagueKey": "other",
    "founded": 1904,
    "stadium": "Stade du Pays de Charleroi",
    "capacity": 15000,
    "city": "Charleroi",
    "lat": 50.4144,
    "lng": 4.4536,
    "aliases": [
      "charleroi"
    ],
    "logoPath": "/logos/charleroi.png"
  },
  {
    "id": "sint-truiden",
    "name": "Sint-Truiden",
    "country": "Belçika",
    "countryCode": "BE",
    "region": "benelux",
    "league": "Pro League",
    "leagueKey": "other",
    "founded": 1924,
    "stadium": "Stayen",
    "capacity": 14600,
    "city": "Sint-Truiden",
    "lat": 50.8131,
    "lng": 5.1958,
    "aliases": [
      "stvv"
    ],
    "logoPath": "/logos/sint-truiden.png"
  },
  {
    "id": "standard-liege",
    "name": "Standard Liège",
    "country": "Belçika",
    "countryCode": "BE",
    "region": "benelux",
    "league": "Pro League",
    "leagueKey": "other",
    "founded": 1898,
    "stadium": "Stade Maurice Dufrasne",
    "capacity": 27670,
    "city": "Liège",
    "lat": 50.6097,
    "lng": 5.5433,
    "aliases": [
      "standard"
    ],
    "logoPath": "/logos/standard-liege.png"
  },
  {
    "id": "union-sg",
    "name": "Union Saint-Gilloise",
    "country": "Belçika",
    "countryCode": "BE",
    "region": "benelux",
    "league": "Pro League",
    "leagueKey": "other",
    "founded": 1897,
    "stadium": "Stade Joseph Marien",
    "capacity": 9400,
    "city": "Brüksel",
    "lat": 50.8178,
    "lng": 4.3292,
    "aliases": [
      "usg",
      "union"
    ],
    "logoPath": "/logos/union-sg.png"
  },
  {
    "id": "beveren",
    "name": "SK Beveren",
    "country": "Belçika",
    "countryCode": "BE",
    "region": "benelux",
    "league": "Pro League",
    "leagueKey": "other",
    "founded": 1936,
    "stadium": "Freethiel Stadion",
    "capacity": 8190,
    "city": "Beveren",
    "lat": 51.2139,
    "lng": 4.2439,
    "aliases": [
      "beveren"
    ],
    "logoPath": "/logos/beveren.png"
  },
  {
    "id": "zulte-waregem",
    "name": "Zulte Waregem",
    "country": "Belçika",
    "countryCode": "BE",
    "region": "benelux",
    "league": "Pro League",
    "leagueKey": "other",
    "founded": 2001,
    "stadium": "Elindus Arena",
    "capacity": 12414,
    "city": "Waregem",
    "lat": 50.8825,
    "lng": 3.4294,
    "aliases": [
      "waregem"
    ],
    "logoPath": "/logos/zulte-waregem.png"
  },
  {
    "id": "aberdeen",
    "name": "Aberdeen",
    "country": "İskoçya",
    "countryCode": "SCO",
    "region": "british_isles",
    "league": "Premiership",
    "leagueKey": "other",
    "founded": 1903,
    "stadium": "Pittodrie Stadium",
    "capacity": 20866,
    "city": "Aberdeen",
    "lat": 57.1592,
    "lng": -2.0889,
    "aliases": [
      "dons"
    ],
    "logoPath": "/logos/aberdeen.png"
  },
  {
    "id": "celtic",
    "name": "Celtic",
    "country": "İskoçya",
    "countryCode": "SCO",
    "region": "british_isles",
    "league": "Premiership",
    "leagueKey": "other",
    "founded": 1887,
    "stadium": "Celtic Park",
    "capacity": 60411,
    "city": "Glasgow",
    "lat": 55.8497,
    "lng": -4.2055,
    "aliases": [
      "celtic fc"
    ],
    "logoPath": "/logos/celtic.png"
  },
  {
    "id": "dundee",
    "name": "Dundee",
    "country": "İskoçya",
    "countryCode": "SCO",
    "region": "british_isles",
    "league": "Premiership",
    "leagueKey": "other",
    "founded": 1893,
    "stadium": "Dens Park",
    "capacity": 11775,
    "city": "Dundee",
    "lat": 56.4747,
    "lng": -2.9736,
    "aliases": [
      "dundee fc"
    ],
    "logoPath": "/logos/dundee.png"
  },
  {
    "id": "dundee-united",
    "name": "Dundee United",
    "country": "İskoçya",
    "countryCode": "SCO",
    "region": "british_isles",
    "league": "Premiership",
    "leagueKey": "other",
    "founded": 1909,
    "stadium": "Tannadice Park",
    "capacity": 14223,
    "city": "Dundee",
    "lat": 56.4747,
    "lng": -2.9689,
    "aliases": [
      "dundee utd"
    ],
    "logoPath": "/logos/dundee-united.png"
  },
  {
    "id": "falkirk",
    "name": "Falkirk",
    "country": "İskoçya",
    "countryCode": "SCO",
    "region": "british_isles",
    "league": "Premiership",
    "leagueKey": "other",
    "founded": 1876,
    "stadium": "Falkirk Stadium",
    "capacity": 7937,
    "city": "Falkirk",
    "lat": 56.0053,
    "lng": -3.7525,
    "aliases": [
      "falkirk fc"
    ],
    "logoPath": "/logos/falkirk.png"
  },
  {
    "id": "hearts",
    "name": "Heart of Midlothian",
    "country": "İskoçya",
    "countryCode": "SCO",
    "region": "british_isles",
    "league": "Premiership",
    "leagueKey": "other",
    "founded": 1874,
    "stadium": "Tynecastle Park",
    "capacity": 19852,
    "city": "Edinburgh",
    "lat": 55.9392,
    "lng": -3.2322,
    "aliases": [
      "hearts"
    ],
    "logoPath": "/logos/hearts.png"
  },
  {
    "id": "hibernian",
    "name": "Hibernian",
    "country": "İskoçya",
    "countryCode": "SCO",
    "region": "british_isles",
    "league": "Premiership",
    "leagueKey": "other",
    "founded": 1875,
    "stadium": "Easter Road",
    "capacity": 20421,
    "city": "Edinburgh",
    "lat": 55.9617,
    "lng": -3.1656,
    "aliases": [
      "hibs"
    ],
    "logoPath": "/logos/hibernian.png"
  },
  {
    "id": "kilmarnock",
    "name": "Kilmarnock",
    "country": "İskoçya",
    "countryCode": "SCO",
    "region": "british_isles",
    "league": "Premiership",
    "leagueKey": "other",
    "founded": 1869,
    "stadium": "Rugby Park",
    "capacity": 15003,
    "city": "Kilmarnock",
    "lat": 55.6042,
    "lng": -4.5081,
    "aliases": [
      "killie"
    ],
    "logoPath": "/logos/kilmarnock.png"
  },
  {
    "id": "motherwell",
    "name": "Motherwell",
    "country": "İskoçya",
    "countryCode": "SCO",
    "region": "british_isles",
    "league": "Premiership",
    "leagueKey": "other",
    "founded": 1886,
    "stadium": "Fir Park",
    "capacity": 13677,
    "city": "Motherwell",
    "lat": 55.78,
    "lng": -3.98,
    "aliases": [
      "motherwell fc"
    ],
    "logoPath": "/logos/motherwell.png"
  },
  {
    "id": "rangers",
    "name": "Rangers",
    "country": "İskoçya",
    "countryCode": "SCO",
    "region": "british_isles",
    "league": "Premiership",
    "leagueKey": "other",
    "founded": 1872,
    "stadium": "Ibrox Stadium",
    "capacity": 50817,
    "city": "Glasgow",
    "lat": 55.8532,
    "lng": -4.3093,
    "aliases": [
      "glasgow rangers"
    ],
    "logoPath": "/logos/rangers.png"
  },
  {
    "id": "st-johnstone",
    "name": "St Johnstone",
    "country": "İskoçya",
    "countryCode": "SCO",
    "region": "british_isles",
    "league": "Premiership",
    "leagueKey": "other",
    "founded": 1884,
    "stadium": "McDiarmid Park",
    "capacity": 10696,
    "city": "Perth",
    "lat": 56.4097,
    "lng": -3.4769,
    "aliases": [
      "saints"
    ],
    "logoPath": "/logos/st-johnstone.png"
  },
  {
    "id": "st-mirren",
    "name": "St Mirren",
    "country": "İskoçya",
    "countryCode": "SCO",
    "region": "british_isles",
    "league": "Premiership",
    "leagueKey": "other",
    "founded": 1877,
    "stadium": "SMiSA Stadium",
    "capacity": 7937,
    "city": "Paisley",
    "lat": 55.8506,
    "lng": -4.4439,
    "aliases": [
      "st mirren fc"
    ],
    "logoPath": "/logos/st-mirren.png"
  },
  {
    "id": "aek-athens",
    "name": "AEK Atina",
    "country": "Yunanistan",
    "countryCode": "GR",
    "region": "turkey_balkans",
    "league": "Super League",
    "leagueKey": "other",
    "founded": 1924,
    "stadium": "OPAP Arena",
    "capacity": 32500,
    "city": "Atina",
    "lat": 38.0372,
    "lng": 23.7411,
    "aliases": [
      "aek",
      "aek athens"
    ],
    "logoPath": "/logos/aek-athens.png"
  },
  {
    "id": "aris",
    "name": "Aris Selanik",
    "country": "Yunanistan",
    "countryCode": "GR",
    "region": "turkey_balkans",
    "league": "Super League",
    "leagueKey": "other",
    "founded": 1914,
    "stadium": "Kleanthis Vikelidis",
    "capacity": 22800,
    "city": "Selanik",
    "lat": 40.6003,
    "lng": 22.9694,
    "aliases": [
      "aris"
    ],
    "logoPath": "/logos/aris.png"
  },
  {
    "id": "asteras-tripoli",
    "name": "Asteras Tripolis",
    "country": "Yunanistan",
    "countryCode": "GR",
    "region": "turkey_balkans",
    "league": "Super League",
    "leagueKey": "other",
    "founded": 1931,
    "stadium": "Theodoros Kolokotronis",
    "capacity": 7442,
    "city": "Tripoli",
    "lat": 37.5081,
    "lng": 22.3878,
    "aliases": [
      "asteras"
    ],
    "logoPath": "/logos/asteras-tripoli.png"
  },
  {
    "id": "atromitos",
    "name": "Atromitos",
    "country": "Yunanistan",
    "countryCode": "GR",
    "region": "turkey_balkans",
    "league": "Super League",
    "leagueKey": "other",
    "founded": 1923,
    "stadium": "Peristeri Stadyumu",
    "capacity": 9050,
    "city": "Atina",
    "lat": 38.0056,
    "lng": 23.6947,
    "aliases": [
      "atromitos fc"
    ],
    "logoPath": "/logos/atromitos.png"
  },
  {
    "id": "iraklis",
    "name": "Iraklis",
    "country": "Yunanistan",
    "countryCode": "GR",
    "region": "turkey_balkans",
    "league": "Super League",
    "leagueKey": "other",
    "founded": 1908,
    "stadium": "Kaftanzoglio Stadyumu",
    "capacity": 27770,
    "city": "Selanik",
    "lat": 40.6253,
    "lng": 22.9669,
    "aliases": [
      "iraklis fc"
    ],
    "logoPath": "/logos/iraklis.png"
  },
  {
    "id": "kalamata",
    "name": "Kalamata",
    "country": "Yunanistan",
    "countryCode": "GR",
    "region": "turkey_balkans",
    "league": "Super League",
    "leagueKey": "other",
    "founded": 1967,
    "stadium": "Kalamata Belediye Stadyumu",
    "capacity": 4496,
    "city": "Kalamata",
    "lat": 37.0297,
    "lng": 22.1264,
    "aliases": [
      "kalamata fc"
    ],
    "logoPath": "/logos/kalamata.png"
  },
  {
    "id": "kifisia",
    "name": "Kifisia",
    "country": "Yunanistan",
    "countryCode": "GR",
    "region": "turkey_balkans",
    "league": "Super League",
    "leagueKey": "other",
    "founded": 2012,
    "stadium": "Zirineio Stadyumu",
    "capacity": 4851,
    "city": "Atina",
    "lat": 38.075,
    "lng": 23.8167,
    "aliases": [
      "kifisia fc"
    ],
    "logoPath": "/logos/kifisia.png"
  },
  {
    "id": "levadiakos",
    "name": "Levadiakos",
    "country": "Yunanistan",
    "countryCode": "GR",
    "region": "turkey_balkans",
    "league": "Super League",
    "leagueKey": "other",
    "founded": 1961,
    "stadium": "Livadia Stadyumu",
    "capacity": 5915,
    "city": "Livadia",
    "lat": 38.4422,
    "lng": 22.8781,
    "aliases": [
      "levadiakos fc"
    ],
    "logoPath": "/logos/levadiakos.png"
  },
  {
    "id": "ofi-crete",
    "name": "OFI Girit",
    "country": "Yunanistan",
    "countryCode": "GR",
    "region": "turkey_balkans",
    "league": "Super League",
    "leagueKey": "other",
    "founded": 1925,
    "stadium": "Theodoros Vardinogiannis",
    "capacity": 9088,
    "city": "Kandiye",
    "lat": 35.3358,
    "lng": 25.1258,
    "aliases": [
      "ofi",
      "ofi crete"
    ],
    "logoPath": "/logos/ofi-crete.png"
  },
  {
    "id": "olympiacos",
    "name": "Olympiacos",
    "country": "Yunanistan",
    "countryCode": "GR",
    "region": "turkey_balkans",
    "league": "Super League",
    "leagueKey": "other",
    "founded": 1925,
    "stadium": "Karaiskakis Stadyumu",
    "capacity": 33334,
    "city": "Pire",
    "lat": 37.9465,
    "lng": 23.6644,
    "aliases": [
      "olympiakos"
    ],
    "logoPath": "/logos/olympiacos.png"
  },
  {
    "id": "paok",
    "name": "PAOK",
    "country": "Yunanistan",
    "countryCode": "GR",
    "region": "turkey_balkans",
    "league": "Super League",
    "leagueKey": "other",
    "founded": 1926,
    "stadium": "Toumba Stadyumu",
    "capacity": 28703,
    "city": "Selanik",
    "lat": 40.6139,
    "lng": 22.9722,
    "aliases": [
      "paok selanik"
    ],
    "logoPath": "/logos/paok.png"
  },
  {
    "id": "panathinaikos",
    "name": "Panathinaikos",
    "country": "Yunanistan",
    "countryCode": "GR",
    "region": "turkey_balkans",
    "league": "Super League",
    "leagueKey": "other",
    "founded": 1908,
    "stadium": "OAKA Stadyumu",
    "capacity": 69618,
    "city": "Atina",
    "lat": 38.0361,
    "lng": 23.7875,
    "aliases": [
      "pao"
    ],
    "logoPath": "/logos/panathinaikos.png"
  },
  {
    "id": "panetolikos",
    "name": "Panetolikos",
    "country": "Yunanistan",
    "countryCode": "GR",
    "region": "turkey_balkans",
    "league": "Super League",
    "leagueKey": "other",
    "founded": 1926,
    "stadium": "Panetolikos Stadyumu",
    "capacity": 7321,
    "city": "Agrinio",
    "lat": 38.6281,
    "lng": 21.4142,
    "aliases": [
      "panetolikos fc"
    ],
    "logoPath": "/logos/panetolikos.png"
  },
  {
    "id": "volos",
    "name": "Volos NFC",
    "country": "Yunanistan",
    "countryCode": "GR",
    "region": "turkey_balkans",
    "league": "Super League",
    "leagueKey": "other",
    "founded": 2017,
    "stadium": "Panthessaliko Stadyumu",
    "capacity": 22700,
    "city": "Volos",
    "lat": 39.3878,
    "lng": 22.9311,
    "aliases": [
      "volos"
    ],
    "logoPath": "/logos/volos.png"
  },
  {
    "id": "shakhtar-donetsk",
    "name": "Shakhtar Donetsk",
    "country": "Ukrayna",
    "countryCode": "UA",
    "region": "east_europe",
    "league": "Premier Liha",
    "leagueKey": "other",
    "founded": 1936,
    "stadium": "Donbass Arena",
    "capacity": 52187,
    "city": "Donetsk",
    "lat": 48.0211,
    "lng": 37.8101,
    "aliases": [
      "shakhtar"
    ],
    "logoPath": "/logos/shakhtar-donetsk.png"
  },
  {
    "id": "dinamo-zagreb",
    "name": "Dinamo Zagreb",
    "country": "Hırvatistan",
    "countryCode": "HR",
    "region": "turkey_balkans",
    "league": "HNL",
    "leagueKey": "other",
    "founded": 1911,
    "stadium": "Stadion Maksimir",
    "capacity": 35123,
    "city": "Zagreb",
    "lat": 45.8189,
    "lng": 16.018,
    "aliases": [
      "zagreb"
    ],
    "logoPath": "/logos/dinamo-zagreb.png"
  },
  {
    "id": "athletico-pr",
    "name": "Athletico Paranaense",
    "country": "Brezilya",
    "countryCode": "BR",
    "region": "south_america",
    "league": "Brasileirão",
    "leagueKey": "brazil",
    "founded": 1924,
    "stadium": "Ligga Arena",
    "capacity": 42372,
    "city": "Curitiba",
    "lat": -25.4483,
    "lng": -49.2769,
    "aliases": [
      "athletico pr",
      "furacao"
    ],
    "logoPath": "/logos/athletico-pr.png"
  },
  {
    "id": "atletico-mg",
    "name": "Atlético Mineiro",
    "country": "Brezilya",
    "countryCode": "BR",
    "region": "south_america",
    "league": "Brasileirão",
    "leagueKey": "brazil",
    "founded": 1908,
    "stadium": "Arena MRV",
    "capacity": 44892,
    "city": "Belo Horizonte",
    "lat": -19.9301,
    "lng": -44.0139,
    "aliases": [
      "galo",
      "atletico mg"
    ],
    "logoPath": "/logos/atletico-mg.png"
  },
  {
    "id": "bahia",
    "name": "Bahia",
    "country": "Brezilya",
    "countryCode": "BR",
    "region": "south_america",
    "league": "Brasileirão",
    "leagueKey": "brazil",
    "founded": 1931,
    "stadium": "Arena Fonte Nova",
    "capacity": 47907,
    "city": "Salvador",
    "lat": -12.9788,
    "lng": -38.5044,
    "aliases": [
      "ec bahia"
    ],
    "logoPath": "/logos/bahia.png"
  },
  {
    "id": "botafogo",
    "name": "Botafogo",
    "country": "Brezilya",
    "countryCode": "BR",
    "region": "south_america",
    "league": "Brasileirão",
    "leagueKey": "brazil",
    "founded": 1904,
    "stadium": "Estádio Nilton Santos",
    "capacity": 44661,
    "city": "Rio de Janeiro",
    "lat": -22.8933,
    "lng": -43.2923,
    "aliases": [
      "botafogo fr"
    ],
    "logoPath": "/logos/botafogo.png"
  },
  {
    "id": "chapecoense",
    "name": "Chapecoense",
    "country": "Brezilya",
    "countryCode": "BR",
    "region": "south_america",
    "league": "Brasileirão",
    "leagueKey": "brazil",
    "founded": 1973,
    "stadium": "Arena Condá",
    "capacity": 20089,
    "city": "Chapecó",
    "lat": -27.104,
    "lng": -52.6074,
    "aliases": [
      "chape"
    ],
    "logoPath": "/logos/chapecoense.png"
  },
  {
    "id": "corinthians",
    "name": "Corinthians",
    "country": "Brezilya",
    "countryCode": "BR",
    "region": "south_america",
    "league": "Brasileirão",
    "leagueKey": "brazil",
    "founded": 1910,
    "stadium": "Neo Química Arena",
    "capacity": 47605,
    "city": "São Paulo",
    "lat": -23.5453,
    "lng": -46.4742,
    "aliases": [
      "timao"
    ],
    "logoPath": "/logos/corinthians.png"
  },
  {
    "id": "coritiba",
    "name": "Coritiba",
    "country": "Brezilya",
    "countryCode": "BR",
    "region": "south_america",
    "league": "Brasileirão",
    "leagueKey": "brazil",
    "founded": 1909,
    "stadium": "Couto Pereira",
    "capacity": 40502,
    "city": "Curitiba",
    "lat": -25.4211,
    "lng": -49.2594,
    "aliases": [
      "coxa"
    ],
    "logoPath": "/logos/coritiba.png"
  },
  {
    "id": "cruzeiro",
    "name": "Cruzeiro",
    "country": "Brezilya",
    "countryCode": "BR",
    "region": "south_america",
    "league": "Brasileirão",
    "leagueKey": "brazil",
    "founded": 1921,
    "stadium": "Mineirão",
    "capacity": 61927,
    "city": "Belo Horizonte",
    "lat": -19.8659,
    "lng": -43.9711,
    "aliases": [
      "cruzeiro ec"
    ],
    "logoPath": "/logos/cruzeiro.png"
  },
  {
    "id": "flamengo",
    "name": "Flamengo",
    "country": "Brezilya",
    "countryCode": "BR",
    "region": "south_america",
    "league": "Brasileirão",
    "leagueKey": "brazil",
    "founded": 1895,
    "stadium": "Maracanã",
    "capacity": 78838,
    "city": "Rio de Janeiro",
    "lat": -22.9121,
    "lng": -43.2302,
    "aliases": [
      "mengao",
      "fla"
    ],
    "logoPath": "/logos/flamengo.png"
  },
  {
    "id": "fluminense",
    "name": "Fluminense",
    "country": "Brezilya",
    "countryCode": "BR",
    "region": "south_america",
    "league": "Brasileirão",
    "leagueKey": "brazil",
    "founded": 1902,
    "stadium": "Maracanã",
    "capacity": 78838,
    "city": "Rio de Janeiro",
    "lat": -22.9121,
    "lng": -43.2302,
    "aliases": [
      "flu"
    ],
    "logoPath": "/logos/fluminense.png"
  },
  {
    "id": "gremio",
    "name": "Grêmio",
    "country": "Brezilya",
    "countryCode": "BR",
    "region": "south_america",
    "league": "Brasileirão",
    "leagueKey": "brazil",
    "founded": 1903,
    "stadium": "Arena do Grêmio",
    "capacity": 55662,
    "city": "Porto Alegre",
    "lat": -29.9739,
    "lng": -51.1947,
    "aliases": [
      "gremio"
    ],
    "logoPath": "/logos/gremio.png"
  },
  {
    "id": "internacional",
    "name": "Internacional",
    "country": "Brezilya",
    "countryCode": "BR",
    "region": "south_america",
    "league": "Brasileirão",
    "leagueKey": "brazil",
    "founded": 1909,
    "stadium": "Estádio Beira-Rio",
    "capacity": 50842,
    "city": "Porto Alegre",
    "lat": -30.0656,
    "lng": -51.2358,
    "aliases": [
      "inter porto alegre"
    ],
    "logoPath": "/logos/internacional.png"
  },
  {
    "id": "mirassol",
    "name": "Mirassol",
    "country": "Brezilya",
    "countryCode": "BR",
    "region": "south_america",
    "league": "Brasileirão",
    "leagueKey": "brazil",
    "founded": 1925,
    "stadium": "Estádio Campos Maia",
    "capacity": 15000,
    "city": "Mirassol",
    "lat": -20.8169,
    "lng": -49.5094,
    "aliases": [
      "mirassol fc"
    ],
    "logoPath": "/logos/mirassol.png"
  },
  {
    "id": "palmeiras",
    "name": "Palmeiras",
    "country": "Brezilya",
    "countryCode": "BR",
    "region": "south_america",
    "league": "Brasileirão",
    "leagueKey": "brazil",
    "founded": 1914,
    "stadium": "Allianz Parque",
    "capacity": 43713,
    "city": "São Paulo",
    "lat": -23.5275,
    "lng": -46.6785,
    "aliases": [
      "verdao"
    ],
    "logoPath": "/logos/palmeiras.png"
  },
  {
    "id": "rb-bragantino",
    "name": "Red Bull Bragantino",
    "country": "Brezilya",
    "countryCode": "BR",
    "region": "south_america",
    "league": "Brasileirão",
    "leagueKey": "brazil",
    "founded": 1928,
    "stadium": "Nabi Abi Chedid",
    "capacity": 15010,
    "city": "Bragança Paulista",
    "lat": -22.9614,
    "lng": -46.5356,
    "aliases": [
      "bragantino"
    ],
    "logoPath": "/logos/rb-bragantino.png"
  },
  {
    "id": "remo",
    "name": "Clube do Remo",
    "country": "Brezilya",
    "countryCode": "BR",
    "region": "south_america",
    "league": "Brasileirão",
    "leagueKey": "brazil",
    "founded": 1905,
    "stadium": "Baenão",
    "capacity": 13792,
    "city": "Belém",
    "lat": -1.4453,
    "lng": -48.4686,
    "aliases": [
      "remo"
    ],
    "logoPath": "/logos/remo.png"
  },
  {
    "id": "santos-br",
    "name": "Santos",
    "country": "Brezilya",
    "countryCode": "BR",
    "region": "south_america",
    "league": "Brasileirão",
    "leagueKey": "brazil",
    "founded": 1912,
    "stadium": "Vila Belmiro",
    "capacity": 16068,
    "city": "Santos",
    "lat": -23.9511,
    "lng": -46.3389,
    "aliases": [
      "santos fc",
      "peixe"
    ],
    "logoPath": "/logos/santos-br.png"
  },
  {
    "id": "sao-paulo",
    "name": "São Paulo",
    "country": "Brezilya",
    "countryCode": "BR",
    "region": "south_america",
    "league": "Brasileirão",
    "leagueKey": "brazil",
    "founded": 1930,
    "stadium": "MorumBIS",
    "capacity": 66795,
    "city": "São Paulo",
    "lat": -23.6001,
    "lng": -46.7201,
    "aliases": [
      "spfc",
      "sao paulo"
    ],
    "logoPath": "/logos/sao-paulo.png"
  },
  {
    "id": "vasco-da-gama",
    "name": "Vasco da Gama",
    "country": "Brezilya",
    "countryCode": "BR",
    "region": "south_america",
    "league": "Brasileirão",
    "leagueKey": "brazil",
    "founded": 1898,
    "stadium": "São Januário",
    "capacity": 21880,
    "city": "Rio de Janeiro",
    "lat": -22.8908,
    "lng": -43.2281,
    "aliases": [
      "vasco"
    ],
    "logoPath": "/logos/vasco-da-gama.png"
  },
  {
    "id": "vitoria-br",
    "name": "Vitória",
    "country": "Brezilya",
    "countryCode": "BR",
    "region": "south_america",
    "league": "Brasileirão",
    "leagueKey": "brazil",
    "founded": 1899,
    "stadium": "Barradão",
    "capacity": 30793,
    "city": "Salvador",
    "lat": -12.9194,
    "lng": -38.4275,
    "aliases": [
      "ec vitoria"
    ],
    "logoPath": "/logos/vitoria-br.png"
  },
  {
    "id": "aldosivi",
    "name": "Aldosivi",
    "country": "Arjantin",
    "countryCode": "AR",
    "region": "south_america",
    "league": "Liga Profesional",
    "leagueKey": "argentina",
    "founded": 1913,
    "stadium": "José María Minella",
    "capacity": 35180,
    "city": "Mar del Plata",
    "lat": -38.0178,
    "lng": -57.5822,
    "aliases": [
      "aldosivi"
    ],
    "logoPath": "/logos/aldosivi.png"
  },
  {
    "id": "argentinos-juniors",
    "name": "Argentinos Juniors",
    "country": "Arjantin",
    "countryCode": "AR",
    "region": "south_america",
    "league": "Liga Profesional",
    "leagueKey": "argentina",
    "founded": 1904,
    "stadium": "Diego Armando Maradona",
    "capacity": 24000,
    "city": "Buenos Aires",
    "lat": -34.6061,
    "lng": -58.4725,
    "aliases": [
      "argentinos"
    ],
    "logoPath": "/logos/argentinos-juniors.png"
  },
  {
    "id": "atletico-tucuman",
    "name": "Atlético Tucumán",
    "country": "Arjantin",
    "countryCode": "AR",
    "region": "south_america",
    "league": "Liga Profesional",
    "leagueKey": "argentina",
    "founded": 1902,
    "stadium": "Monumental José Fierro",
    "capacity": 35200,
    "city": "San Miguel de Tucumán",
    "lat": -26.8128,
    "lng": -65.1992,
    "aliases": [
      "tucuman"
    ],
    "logoPath": "/logos/atletico-tucuman.png"
  },
  {
    "id": "banfield",
    "name": "Banfield",
    "country": "Arjantin",
    "countryCode": "AR",
    "region": "south_america",
    "league": "Liga Profesional",
    "leagueKey": "argentina",
    "founded": 1896,
    "stadium": "Florencio Sola",
    "capacity": 34900,
    "city": "Banfield",
    "lat": -34.7506,
    "lng": -58.3875,
    "aliases": [
      "ca banfield"
    ],
    "logoPath": "/logos/banfield.png"
  },
  {
    "id": "barracas-central",
    "name": "Barracas Central",
    "country": "Arjantin",
    "countryCode": "AR",
    "region": "south_america",
    "league": "Liga Profesional",
    "leagueKey": "argentina",
    "founded": 1904,
    "stadium": "Claudio Chiqui Tapia",
    "capacity": 18000,
    "city": "Buenos Aires",
    "lat": -34.6489,
    "lng": -58.3936,
    "aliases": [
      "barracas"
    ],
    "logoPath": "/logos/barracas-central.png"
  },
  {
    "id": "belgrano",
    "name": "Belgrano",
    "country": "Arjantin",
    "countryCode": "AR",
    "region": "south_america",
    "league": "Liga Profesional",
    "leagueKey": "argentina",
    "founded": 1905,
    "stadium": "Julio César Villagra",
    "capacity": 34830,
    "city": "Córdoba",
    "lat": -31.4036,
    "lng": -64.2061,
    "aliases": [
      "belgrano cordoba"
    ],
    "logoPath": "/logos/belgrano.png"
  },
  {
    "id": "boca-juniors",
    "name": "Boca Juniors",
    "country": "Arjantin",
    "countryCode": "AR",
    "region": "south_america",
    "league": "Liga Profesional",
    "leagueKey": "argentina",
    "founded": 1905,
    "stadium": "La Bombonera",
    "capacity": 54000,
    "city": "Buenos Aires",
    "lat": -34.6356,
    "lng": -58.3647,
    "aliases": [
      "boca",
      "cabj"
    ],
    "logoPath": "/logos/boca-juniors.png"
  },
  {
    "id": "central-cordoba",
    "name": "Central Córdoba",
    "country": "Arjantin",
    "countryCode": "AR",
    "region": "south_america",
    "league": "Liga Profesional",
    "leagueKey": "argentina",
    "founded": 1919,
    "stadium": "Madre de Ciudades",
    "capacity": 30000,
    "city": "Santiago del Estero",
    "lat": -27.7689,
    "lng": -64.2625,
    "aliases": [
      "central cordoba"
    ],
    "logoPath": "/logos/central-cordoba.png"
  },
  {
    "id": "defensa-y-justicia",
    "name": "Defensa y Justicia",
    "country": "Arjantin",
    "countryCode": "AR",
    "region": "south_america",
    "league": "Liga Profesional",
    "leagueKey": "argentina",
    "founded": 1935,
    "stadium": "Norberto Tomaghello",
    "capacity": 20000,
    "city": "Florencio Varela",
    "lat": -34.8217,
    "lng": -58.2864,
    "aliases": [
      "defensa"
    ],
    "logoPath": "/logos/defensa-y-justicia.png"
  },
  {
    "id": "deportivo-riestra",
    "name": "Deportivo Riestra",
    "country": "Arjantin",
    "countryCode": "AR",
    "region": "south_america",
    "league": "Liga Profesional",
    "leagueKey": "argentina",
    "founded": 1931,
    "stadium": "Guillermo Laza",
    "capacity": 4000,
    "city": "Buenos Aires",
    "lat": -34.6514,
    "lng": -58.4425,
    "aliases": [
      "riestra"
    ],
    "logoPath": "/logos/deportivo-riestra.png"
  },
  {
    "id": "estudiantes-lp",
    "name": "Estudiantes de La Plata",
    "country": "Arjantin",
    "countryCode": "AR",
    "region": "south_america",
    "league": "Liga Profesional",
    "leagueKey": "argentina",
    "founded": 1905,
    "stadium": "Estadio UNO",
    "capacity": 32530,
    "city": "La Plata",
    "lat": -34.9119,
    "lng": -57.9389,
    "aliases": [
      "estudiantes"
    ],
    "logoPath": "/logos/estudiantes-lp.png"
  },
  {
    "id": "estudiantes-rc",
    "name": "Estudiantes de Río Cuarto",
    "country": "Arjantin",
    "countryCode": "AR",
    "region": "south_america",
    "league": "Liga Profesional",
    "leagueKey": "argentina",
    "founded": 1912,
    "stadium": "Antonio Candini",
    "capacity": 12000,
    "city": "Río Cuarto",
    "lat": -33.1381,
    "lng": -64.3556,
    "aliases": [
      "rio cuarto"
    ],
    "logoPath": "/logos/estudiantes-rc.png"
  },
  {
    "id": "gimnasia-mendoza",
    "name": "Gimnasia de Mendoza",
    "country": "Arjantin",
    "countryCode": "AR",
    "region": "south_america",
    "league": "Liga Profesional",
    "leagueKey": "argentina",
    "founded": 1908,
    "stadium": "Víctor Legrotaglie",
    "capacity": 14000,
    "city": "Mendoza",
    "lat": -32.8936,
    "lng": -68.8625,
    "aliases": [
      "gimnasia mendoza"
    ],
    "logoPath": "/logos/gimnasia-mendoza.png"
  },
  {
    "id": "gimnasia-lp",
    "name": "Gimnasia La Plata",
    "country": "Arjantin",
    "countryCode": "AR",
    "region": "south_america",
    "league": "Liga Profesional",
    "leagueKey": "argentina",
    "founded": 1887,
    "stadium": "Juan Carmelo Zerillo",
    "capacity": 30973,
    "city": "La Plata",
    "lat": -34.9108,
    "lng": -57.9325,
    "aliases": [
      "gimnasia"
    ],
    "logoPath": "/logos/gimnasia-lp.png"
  },
  {
    "id": "huracan",
    "name": "Huracán",
    "country": "Arjantin",
    "countryCode": "AR",
    "region": "south_america",
    "league": "Liga Profesional",
    "leagueKey": "argentina",
    "founded": 1908,
    "stadium": "Tomás Adolfo Ducó",
    "capacity": 48314,
    "city": "Buenos Aires",
    "lat": -34.6433,
    "lng": -58.3964,
    "aliases": [
      "huracan"
    ],
    "logoPath": "/logos/huracan.png"
  },
  {
    "id": "independiente",
    "name": "Independiente",
    "country": "Arjantin",
    "countryCode": "AR",
    "region": "south_america",
    "league": "Liga Profesional",
    "leagueKey": "argentina",
    "founded": 1905,
    "stadium": "Libertadores de América",
    "capacity": 42069,
    "city": "Avellaneda",
    "lat": -34.6703,
    "lng": -58.3711,
    "aliases": [
      "cai"
    ],
    "logoPath": "/logos/independiente.png"
  },
  {
    "id": "independiente-rivadavia",
    "name": "Independiente Rivadavia",
    "country": "Arjantin",
    "countryCode": "AR",
    "region": "south_america",
    "league": "Liga Profesional",
    "leagueKey": "argentina",
    "founded": 1913,
    "stadium": "Bautista Gargantini",
    "capacity": 24000,
    "city": "Mendoza",
    "lat": -32.8911,
    "lng": -68.8639,
    "aliases": [
      "rivadavia"
    ],
    "logoPath": "/logos/independiente-rivadavia.png"
  },
  {
    "id": "instituto",
    "name": "Instituto",
    "country": "Arjantin",
    "countryCode": "AR",
    "region": "south_america",
    "league": "Liga Profesional",
    "leagueKey": "argentina",
    "founded": 1918,
    "stadium": "Juan Domingo Perón",
    "capacity": 26000,
    "city": "Córdoba",
    "lat": -31.3842,
    "lng": -64.1803,
    "aliases": [
      "instituto cordoba"
    ],
    "logoPath": "/logos/instituto.png"
  },
  {
    "id": "lanus",
    "name": "Lanús",
    "country": "Arjantin",
    "countryCode": "AR",
    "region": "south_america",
    "league": "Liga Profesional",
    "leagueKey": "argentina",
    "founded": 1915,
    "stadium": "La Fortaleza",
    "capacity": 47027,
    "city": "Lanús",
    "lat": -34.7178,
    "lng": -58.3839,
    "aliases": [
      "lanus"
    ],
    "logoPath": "/logos/lanus.png"
  },
  {
    "id": "newells-old-boys",
    "name": "Newell's Old Boys",
    "country": "Arjantin",
    "countryCode": "AR",
    "region": "south_america",
    "league": "Liga Profesional",
    "leagueKey": "argentina",
    "founded": 1903,
    "stadium": "Marcelo Bielsa",
    "capacity": 42000,
    "city": "Rosario",
    "lat": -32.9558,
    "lng": -60.6614,
    "aliases": [
      "newells"
    ],
    "logoPath": "/logos/newells-old-boys.png"
  },
  {
    "id": "platense",
    "name": "Platense",
    "country": "Arjantin",
    "countryCode": "AR",
    "region": "south_america",
    "league": "Liga Profesional",
    "leagueKey": "argentina",
    "founded": 1905,
    "stadium": "Ciudad de Vicente López",
    "capacity": 28530,
    "city": "Vicente López",
    "lat": -34.5403,
    "lng": -58.4814,
    "aliases": [
      "platense"
    ],
    "logoPath": "/logos/platense.png"
  },
  {
    "id": "racing-club",
    "name": "Racing Club",
    "country": "Arjantin",
    "countryCode": "AR",
    "region": "south_america",
    "league": "Liga Profesional",
    "leagueKey": "argentina",
    "founded": 1903,
    "stadium": "El Cilindro",
    "capacity": 55000,
    "city": "Avellaneda",
    "lat": -34.6675,
    "lng": -58.3686,
    "aliases": [
      "racing avellaneda"
    ],
    "logoPath": "/logos/racing-club.png"
  },
  {
    "id": "river-plate",
    "name": "River Plate",
    "country": "Arjantin",
    "countryCode": "AR",
    "region": "south_america",
    "league": "Liga Profesional",
    "leagueKey": "argentina",
    "founded": 1901,
    "stadium": "Estadio Monumental",
    "capacity": 84567,
    "city": "Buenos Aires",
    "lat": -34.5453,
    "lng": -58.4497,
    "aliases": [
      "river",
      "carp"
    ],
    "logoPath": "/logos/river-plate.png"
  },
  {
    "id": "rosario-central",
    "name": "Rosario Central",
    "country": "Arjantin",
    "countryCode": "AR",
    "region": "south_america",
    "league": "Liga Profesional",
    "leagueKey": "argentina",
    "founded": 1889,
    "stadium": "Gigante de Arroyito",
    "capacity": 46955,
    "city": "Rosario",
    "lat": -32.9142,
    "lng": -60.6744,
    "aliases": [
      "rosario"
    ],
    "logoPath": "/logos/rosario-central.png"
  },
  {
    "id": "san-lorenzo",
    "name": "San Lorenzo",
    "country": "Arjantin",
    "countryCode": "AR",
    "region": "south_america",
    "league": "Liga Profesional",
    "leagueKey": "argentina",
    "founded": 1908,
    "stadium": "Nuevo Gasómetro",
    "capacity": 47964,
    "city": "Buenos Aires",
    "lat": -34.6522,
    "lng": -58.44,
    "aliases": [
      "casla"
    ],
    "logoPath": "/logos/san-lorenzo.png"
  },
  {
    "id": "sarmiento",
    "name": "Sarmiento",
    "country": "Arjantin",
    "countryCode": "AR",
    "region": "south_america",
    "league": "Liga Profesional",
    "leagueKey": "argentina",
    "founded": 1911,
    "stadium": "Eva Perón",
    "capacity": 22000,
    "city": "Junín",
    "lat": -34.5856,
    "lng": -60.9289,
    "aliases": [
      "sarmiento junin"
    ],
    "logoPath": "/logos/sarmiento.png"
  },
  {
    "id": "talleres",
    "name": "Talleres",
    "country": "Arjantin",
    "countryCode": "AR",
    "region": "south_america",
    "league": "Liga Profesional",
    "leagueKey": "argentina",
    "founded": 1913,
    "stadium": "Mario Alberto Kempes",
    "capacity": 57000,
    "city": "Córdoba",
    "lat": -31.3689,
    "lng": -64.2461,
    "aliases": [
      "talleres cordoba"
    ],
    "logoPath": "/logos/talleres.png"
  },
  {
    "id": "tigre",
    "name": "Tigre",
    "country": "Arjantin",
    "countryCode": "AR",
    "region": "south_america",
    "league": "Liga Profesional",
    "leagueKey": "argentina",
    "founded": 1902,
    "stadium": "José Dellagiovanna",
    "capacity": 26282,
    "city": "Victoria",
    "lat": -34.4492,
    "lng": -58.5422,
    "aliases": [
      "ca tigre"
    ],
    "logoPath": "/logos/tigre.png"
  },
  {
    "id": "union-santa-fe",
    "name": "Unión de Santa Fe",
    "country": "Arjantin",
    "countryCode": "AR",
    "region": "south_america",
    "league": "Liga Profesional",
    "leagueKey": "argentina",
    "founded": 1907,
    "stadium": "15 de Abril",
    "capacity": 30000,
    "city": "Santa Fe",
    "lat": -31.6319,
    "lng": -60.7158,
    "aliases": [
      "union santa fe"
    ],
    "logoPath": "/logos/union-santa-fe.png"
  },
  {
    "id": "velez-sarsfield",
    "name": "Vélez Sarsfield",
    "country": "Arjantin",
    "countryCode": "AR",
    "region": "south_america",
    "league": "Liga Profesional",
    "leagueKey": "argentina",
    "founded": 1910,
    "stadium": "José Amalfitani",
    "capacity": 49540,
    "city": "Buenos Aires",
    "lat": -34.6353,
    "lng": -58.5208,
    "aliases": [
      "velez"
    ],
    "logoPath": "/logos/velez-sarsfield.png"
  },
  {
    "id": "atlanta-united",
    "name": "Atlanta United",
    "country": "ABD",
    "countryCode": "US",
    "region": "north_america",
    "league": "MLS",
    "leagueKey": "mls",
    "founded": 2014,
    "stadium": "Mercedes-Benz Stadium",
    "capacity": 42500,
    "city": "Atlanta",
    "lat": 33.7554,
    "lng": -84.4008,
    "aliases": [
      "atlanta"
    ],
    "logoPath": "/logos/atlanta-united.png"
  },
  {
    "id": "austin-fc",
    "name": "Austin FC",
    "country": "ABD",
    "countryCode": "US",
    "region": "north_america",
    "league": "MLS",
    "leagueKey": "mls",
    "founded": 2018,
    "stadium": "Q2 Stadium",
    "capacity": 20738,
    "city": "Austin",
    "lat": 30.3877,
    "lng": -97.7195,
    "aliases": [
      "austin"
    ],
    "logoPath": "/logos/austin-fc.png"
  },
  {
    "id": "cf-montreal",
    "name": "CF Montréal",
    "country": "Kanada",
    "countryCode": "CA",
    "region": "north_america",
    "league": "MLS",
    "leagueKey": "mls",
    "founded": 1992,
    "stadium": "Stade Saputo",
    "capacity": 19619,
    "city": "Montréal",
    "lat": 45.5631,
    "lng": -73.5525,
    "aliases": [
      "montreal"
    ],
    "logoPath": "/logos/cf-montreal.png"
  },
  {
    "id": "charlotte-fc",
    "name": "Charlotte FC",
    "country": "ABD",
    "countryCode": "US",
    "region": "north_america",
    "league": "MLS",
    "leagueKey": "mls",
    "founded": 2019,
    "stadium": "Bank of America Stadium",
    "capacity": 38000,
    "city": "Charlotte",
    "lat": 35.2258,
    "lng": -80.8528,
    "aliases": [
      "charlotte"
    ],
    "logoPath": "/logos/charlotte-fc.png"
  },
  {
    "id": "chicago-fire",
    "name": "Chicago Fire",
    "country": "ABD",
    "countryCode": "US",
    "region": "north_america",
    "league": "MLS",
    "leagueKey": "mls",
    "founded": 1997,
    "stadium": "Soldier Field",
    "capacity": 24955,
    "city": "Chicago",
    "lat": 41.8623,
    "lng": -87.6167,
    "aliases": [
      "chicago"
    ],
    "logoPath": "/logos/chicago-fire.png"
  },
  {
    "id": "colorado-rapids",
    "name": "Colorado Rapids",
    "country": "ABD",
    "countryCode": "US",
    "region": "north_america",
    "league": "MLS",
    "leagueKey": "mls",
    "founded": 1995,
    "stadium": "Dick's Sporting Goods Park",
    "capacity": 18061,
    "city": "Denver",
    "lat": 39.8056,
    "lng": -104.8919,
    "aliases": [
      "colorado"
    ],
    "logoPath": "/logos/colorado-rapids.png"
  },
  {
    "id": "columbus-crew",
    "name": "Columbus Crew",
    "country": "ABD",
    "countryCode": "US",
    "region": "north_america",
    "league": "MLS",
    "leagueKey": "mls",
    "founded": 1994,
    "stadium": "Lower.com Field",
    "capacity": 20371,
    "city": "Columbus",
    "lat": 39.9685,
    "lng": -83.0171,
    "aliases": [
      "columbus"
    ],
    "logoPath": "/logos/columbus-crew.png"
  },
  {
    "id": "dc-united",
    "name": "D.C. United",
    "country": "ABD",
    "countryCode": "US",
    "region": "north_america",
    "league": "MLS",
    "leagueKey": "mls",
    "founded": 1995,
    "stadium": "Audi Field",
    "capacity": 20000,
    "city": "Washington",
    "lat": 38.8686,
    "lng": -77.0128,
    "aliases": [
      "dc united"
    ],
    "logoPath": "/logos/dc-united.png"
  },
  {
    "id": "fc-cincinnati",
    "name": "FC Cincinnati",
    "country": "ABD",
    "countryCode": "US",
    "region": "north_america",
    "league": "MLS",
    "leagueKey": "mls",
    "founded": 2015,
    "stadium": "TQL Stadium",
    "capacity": 26000,
    "city": "Cincinnati",
    "lat": 39.1114,
    "lng": -84.5222,
    "aliases": [
      "cincinnati"
    ],
    "logoPath": "/logos/fc-cincinnati.png"
  },
  {
    "id": "fc-dallas",
    "name": "FC Dallas",
    "country": "ABD",
    "countryCode": "US",
    "region": "north_america",
    "league": "MLS",
    "leagueKey": "mls",
    "founded": 1995,
    "stadium": "Toyota Stadium",
    "capacity": 19096,
    "city": "Frisco",
    "lat": 33.1544,
    "lng": -96.8353,
    "aliases": [
      "dallas"
    ],
    "logoPath": "/logos/fc-dallas.png"
  },
  {
    "id": "houston-dynamo",
    "name": "Houston Dynamo",
    "country": "ABD",
    "countryCode": "US",
    "region": "north_america",
    "league": "MLS",
    "leagueKey": "mls",
    "founded": 2005,
    "stadium": "Shell Energy Stadium",
    "capacity": 20656,
    "city": "Houston",
    "lat": 29.7522,
    "lng": -95.3522,
    "aliases": [
      "houston"
    ],
    "logoPath": "/logos/houston-dynamo.png"
  },
  {
    "id": "inter-miami",
    "name": "Inter Miami",
    "country": "ABD",
    "countryCode": "US",
    "region": "north_america",
    "league": "MLS",
    "leagueKey": "mls",
    "founded": 2018,
    "stadium": "Chase Stadium",
    "capacity": 21550,
    "city": "Miami",
    "lat": 26.1931,
    "lng": -80.1611,
    "aliases": [
      "miami"
    ],
    "logoPath": "/logos/inter-miami.png"
  },
  {
    "id": "la-galaxy",
    "name": "LA Galaxy",
    "country": "ABD",
    "countryCode": "US",
    "region": "north_america",
    "league": "MLS",
    "leagueKey": "mls",
    "founded": 1994,
    "stadium": "Dignity Health Sports Park",
    "capacity": 27000,
    "city": "Los Angeles",
    "lat": 33.8644,
    "lng": -118.2611,
    "aliases": [
      "galaxy"
    ],
    "logoPath": "/logos/la-galaxy.png"
  },
  {
    "id": "lafc",
    "name": "LAFC",
    "country": "ABD",
    "countryCode": "US",
    "region": "north_america",
    "league": "MLS",
    "leagueKey": "mls",
    "founded": 2014,
    "stadium": "BMO Stadium",
    "capacity": 22000,
    "city": "Los Angeles",
    "lat": 34.0128,
    "lng": -118.2847,
    "aliases": [
      "los angeles fc"
    ],
    "logoPath": "/logos/lafc.png"
  },
  {
    "id": "minnesota-united",
    "name": "Minnesota United",
    "country": "ABD",
    "countryCode": "US",
    "region": "north_america",
    "league": "MLS",
    "leagueKey": "mls",
    "founded": 2010,
    "stadium": "Allianz Field",
    "capacity": 19400,
    "city": "Saint Paul",
    "lat": 44.9528,
    "lng": -93.165,
    "aliases": [
      "minnesota"
    ],
    "logoPath": "/logos/minnesota-united.png"
  },
  {
    "id": "nashville-sc",
    "name": "Nashville SC",
    "country": "ABD",
    "countryCode": "US",
    "region": "north_america",
    "league": "MLS",
    "leagueKey": "mls",
    "founded": 2017,
    "stadium": "Geodis Park",
    "capacity": 30000,
    "city": "Nashville",
    "lat": 36.1302,
    "lng": -86.7655,
    "aliases": [
      "nashville"
    ],
    "logoPath": "/logos/nashville-sc.png"
  },
  {
    "id": "new-england-rev",
    "name": "New England Revolution",
    "country": "ABD",
    "countryCode": "US",
    "region": "north_america",
    "league": "MLS",
    "leagueKey": "mls",
    "founded": 1995,
    "stadium": "Gillette Stadium",
    "capacity": 20000,
    "city": "Foxborough",
    "lat": 42.0909,
    "lng": -71.2643,
    "aliases": [
      "new england"
    ],
    "logoPath": "/logos/new-england-rev.png"
  },
  {
    "id": "nycfc",
    "name": "New York City FC",
    "country": "ABD",
    "countryCode": "US",
    "region": "north_america",
    "league": "MLS",
    "leagueKey": "mls",
    "founded": 2013,
    "stadium": "Yankee Stadium",
    "capacity": 28743,
    "city": "New York",
    "lat": 40.8296,
    "lng": -73.9262,
    "aliases": [
      "nycfc"
    ],
    "logoPath": "/logos/nycfc.png"
  },
  {
    "id": "orlando-city",
    "name": "Orlando City",
    "country": "ABD",
    "countryCode": "US",
    "region": "north_america",
    "league": "MLS",
    "leagueKey": "mls",
    "founded": 2010,
    "stadium": "Inter&Co Stadium",
    "capacity": 25500,
    "city": "Orlando",
    "lat": 28.5411,
    "lng": -81.3894,
    "aliases": [
      "orlando"
    ],
    "logoPath": "/logos/orlando-city.png"
  },
  {
    "id": "philadelphia-union",
    "name": "Philadelphia Union",
    "country": "ABD",
    "countryCode": "US",
    "region": "north_america",
    "league": "MLS",
    "leagueKey": "mls",
    "founded": 2008,
    "stadium": "Subaru Park",
    "capacity": 18500,
    "city": "Chester",
    "lat": 39.8328,
    "lng": -75.3789,
    "aliases": [
      "philadelphia"
    ],
    "logoPath": "/logos/philadelphia-union.png"
  },
  {
    "id": "portland-timbers",
    "name": "Portland Timbers",
    "country": "ABD",
    "countryCode": "US",
    "region": "north_america",
    "league": "MLS",
    "leagueKey": "mls",
    "founded": 2009,
    "stadium": "Providence Park",
    "capacity": 25218,
    "city": "Portland",
    "lat": 45.5214,
    "lng": -122.6917,
    "aliases": [
      "portland"
    ],
    "logoPath": "/logos/portland-timbers.png"
  },
  {
    "id": "real-salt-lake",
    "name": "Real Salt Lake",
    "country": "ABD",
    "countryCode": "US",
    "region": "north_america",
    "league": "MLS",
    "leagueKey": "mls",
    "founded": 2004,
    "stadium": "America First Field",
    "capacity": 20213,
    "city": "Sandy",
    "lat": 40.5829,
    "lng": -111.8934,
    "aliases": [
      "rsl"
    ],
    "logoPath": "/logos/real-salt-lake.png"
  },
  {
    "id": "ny-red-bulls",
    "name": "New York Red Bulls",
    "country": "ABD",
    "countryCode": "US",
    "region": "north_america",
    "league": "MLS",
    "leagueKey": "mls",
    "founded": 1994,
    "stadium": "Sports Illustrated Stadium",
    "capacity": 25000,
    "city": "Harrison",
    "lat": 40.7367,
    "lng": -74.1503,
    "aliases": [
      "red bull ny"
    ],
    "logoPath": "/logos/ny-red-bulls.png"
  },
  {
    "id": "san-diego-fc",
    "name": "San Diego FC",
    "country": "ABD",
    "countryCode": "US",
    "region": "north_america",
    "league": "MLS",
    "leagueKey": "mls",
    "founded": 2023,
    "stadium": "Snapdragon Stadium",
    "capacity": 35000,
    "city": "San Diego",
    "lat": 32.7844,
    "lng": -117.1228,
    "aliases": [
      "san diego"
    ],
    "logoPath": "/logos/san-diego-fc.png"
  },
  {
    "id": "san-jose-earthquakes",
    "name": "San Jose Earthquakes",
    "country": "ABD",
    "countryCode": "US",
    "region": "north_america",
    "league": "MLS",
    "leagueKey": "mls",
    "founded": 1994,
    "stadium": "PayPal Park",
    "capacity": 18000,
    "city": "San Jose",
    "lat": 37.3514,
    "lng": -121.925,
    "aliases": [
      "san jose"
    ],
    "logoPath": "/logos/san-jose-earthquakes.png"
  },
  {
    "id": "seattle-sounders",
    "name": "Seattle Sounders",
    "country": "ABD",
    "countryCode": "US",
    "region": "north_america",
    "league": "MLS",
    "leagueKey": "mls",
    "founded": 2007,
    "stadium": "Lumen Field",
    "capacity": 37722,
    "city": "Seattle",
    "lat": 47.5952,
    "lng": -122.3316,
    "aliases": [
      "seattle"
    ],
    "logoPath": "/logos/seattle-sounders.png"
  },
  {
    "id": "sporting-kc",
    "name": "Sporting Kansas City",
    "country": "ABD",
    "countryCode": "US",
    "region": "north_america",
    "league": "MLS",
    "leagueKey": "mls",
    "founded": 1995,
    "stadium": "Children's Mercy Park",
    "capacity": 18467,
    "city": "Kansas City",
    "lat": 39.1216,
    "lng": -94.8231,
    "aliases": [
      "kansas city"
    ],
    "logoPath": "/logos/sporting-kc.png"
  },
  {
    "id": "st-louis-city",
    "name": "St. Louis CITY SC",
    "country": "ABD",
    "countryCode": "US",
    "region": "north_america",
    "league": "MLS",
    "leagueKey": "mls",
    "founded": 2019,
    "stadium": "Energizer Park",
    "capacity": 22423,
    "city": "St. Louis",
    "lat": 38.6311,
    "lng": -90.2108,
    "aliases": [
      "st louis"
    ],
    "logoPath": "/logos/st-louis-city.png"
  },
  {
    "id": "toronto-fc",
    "name": "Toronto FC",
    "country": "Kanada",
    "countryCode": "CA",
    "region": "north_america",
    "league": "MLS",
    "leagueKey": "mls",
    "founded": 2005,
    "stadium": "BMO Field",
    "capacity": 28351,
    "city": "Toronto",
    "lat": 43.6332,
    "lng": -79.4186,
    "aliases": [
      "toronto"
    ],
    "logoPath": "/logos/toronto-fc.png"
  },
  {
    "id": "vancouver-whitecaps",
    "name": "Vancouver Whitecaps",
    "country": "Kanada",
    "countryCode": "CA",
    "region": "north_america",
    "league": "MLS",
    "leagueKey": "mls",
    "founded": 2009,
    "stadium": "BC Place",
    "capacity": 22120,
    "city": "Vancouver",
    "lat": 49.2768,
    "lng": -123.112,
    "aliases": [
      "vancouver"
    ],
    "logoPath": "/logos/vancouver-whitecaps.png"
  },
  {
    "id": "qarabag",
    "name": "Qarabağ FK",
    "country": "Azerbaycan",
    "countryCode": "AZ",
    "region": "caucasus_turkey",
    "league": "Premyer Liqa",
    "leagueKey": "azerbaijan",
    "founded": 1951,
    "stadium": "Tofiq Bəhramov Stadyumu",
    "capacity": 31200,
    "city": "Bakü",
    "lat": 40.3975,
    "lng": 49.8525,
    "aliases": [
      "karabag",
      "qarabag"
    ],
    "logoPath": "/logos/qarabag.png"
  },
  {
    "id": "neftci-baku",
    "name": "Neftçi Bakü",
    "country": "Azerbaycan",
    "countryCode": "AZ",
    "region": "caucasus_turkey",
    "league": "Premyer Liqa",
    "leagueKey": "azerbaijan",
    "founded": 1937,
    "stadium": "Neftçi Arena",
    "capacity": 11000,
    "city": "Bakü",
    "lat": 40.3997,
    "lng": 49.9422,
    "aliases": [
      "neftci",
      "neftchi"
    ],
    "logoPath": "/logos/neftci-baku.png"
  },
  {
    "id": "sabah-fk",
    "name": "Sabah FK",
    "country": "Azerbaycan",
    "countryCode": "AZ",
    "region": "caucasus_turkey",
    "league": "Premyer Liqa",
    "leagueKey": "azerbaijan",
    "founded": 2017,
    "stadium": "Bank Respublika Arena",
    "capacity": 13000,
    "city": "Bakü",
    "lat": 40.4831,
    "lng": 49.7544,
    "aliases": [
      "sabah"
    ],
    "logoPath": "/logos/sabah-fk.png"
  },
  {
    "id": "club-america",
    "name": "Club América",
    "country": "Meksika",
    "countryCode": "MX",
    "region": "north_america",
    "league": "Liga MX",
    "leagueKey": "world",
    "founded": 1916,
    "stadium": "Estadio Azteca",
    "capacity": 83264,
    "city": "Meksiko",
    "lat": 19.3029,
    "lng": -99.1505,
    "aliases": [
      "america"
    ],
    "logoPath": "/logos/club-america.png"
  },
  {
    "id": "atlante",
    "name": "Atlante",
    "country": "Meksika",
    "countryCode": "MX",
    "region": "north_america",
    "league": "Liga MX",
    "leagueKey": "world",
    "founded": 1916,
    "stadium": "Estadio Ciudad de los Deportes",
    "capacity": 34253,
    "city": "Meksiko",
    "lat": 19.3834,
    "lng": -99.1782,
    "aliases": [
      "atlante"
    ],
    "logoPath": "/logos/atlante.png"
  },
  {
    "id": "atlas",
    "name": "Atlas",
    "country": "Meksika",
    "countryCode": "MX",
    "region": "north_america",
    "league": "Liga MX",
    "leagueKey": "world",
    "founded": 1916,
    "stadium": "Estadio Jalisco",
    "capacity": 55020,
    "city": "Guadalajara",
    "lat": 20.705,
    "lng": -103.3281,
    "aliases": [
      "atlas fc"
    ],
    "logoPath": "/logos/atlas.png"
  },
  {
    "id": "atletico-san-luis",
    "name": "Atlético San Luis",
    "country": "Meksika",
    "countryCode": "MX",
    "region": "north_america",
    "league": "Liga MX",
    "leagueKey": "world",
    "founded": 2013,
    "stadium": "Estadio Alfonso Lastras",
    "capacity": 27029,
    "city": "San Luis Potosí",
    "lat": 22.1422,
    "lng": -100.9522,
    "aliases": [
      "san luis"
    ],
    "logoPath": "/logos/atletico-san-luis.png"
  },
  {
    "id": "cruz-azul",
    "name": "Cruz Azul",
    "country": "Meksika",
    "countryCode": "MX",
    "region": "north_america",
    "league": "Liga MX",
    "leagueKey": "world",
    "founded": 1927,
    "stadium": "Estadio Azteca",
    "capacity": 83264,
    "city": "Meksiko",
    "lat": 19.3029,
    "lng": -99.1505,
    "aliases": [
      "cruz azul"
    ],
    "logoPath": "/logos/cruz-azul.png"
  },
  {
    "id": "fc-juarez",
    "name": "FC Juárez",
    "country": "Meksika",
    "countryCode": "MX",
    "region": "north_america",
    "league": "Liga MX",
    "leagueKey": "world",
    "founded": 2015,
    "stadium": "Olímpico Benito Juárez",
    "capacity": 19703,
    "city": "Ciudad Juárez",
    "lat": 31.7478,
    "lng": -106.4539,
    "aliases": [
      "juarez"
    ],
    "logoPath": "/logos/fc-juarez.png"
  },
  {
    "id": "chivas",
    "name": "Chivas Guadalajara",
    "country": "Meksika",
    "countryCode": "MX",
    "region": "north_america",
    "league": "Liga MX",
    "leagueKey": "world",
    "founded": 1906,
    "stadium": "Estadio Akron",
    "capacity": 46232,
    "city": "Guadalajara",
    "lat": 20.6817,
    "lng": -103.4628,
    "aliases": [
      "guadalajara",
      "chivas"
    ],
    "logoPath": "/logos/chivas.png"
  },
  {
    "id": "club-leon",
    "name": "Club León",
    "country": "Meksika",
    "countryCode": "MX",
    "region": "north_america",
    "league": "Liga MX",
    "leagueKey": "world",
    "founded": 1944,
    "stadium": "Estadio León",
    "capacity": 31297,
    "city": "León",
    "lat": 21.1156,
    "lng": -101.6578,
    "aliases": [
      "leon"
    ],
    "logoPath": "/logos/club-leon.png"
  },
  {
    "id": "monterrey",
    "name": "CF Monterrey",
    "country": "Meksika",
    "countryCode": "MX",
    "region": "north_america",
    "league": "Liga MX",
    "leagueKey": "world",
    "founded": 1945,
    "stadium": "Estadio BBVA",
    "capacity": 53500,
    "city": "Monterrey",
    "lat": 25.6691,
    "lng": -100.2444,
    "aliases": [
      "rayados",
      "monterrey"
    ],
    "logoPath": "/logos/monterrey.png"
  },
  {
    "id": "necaxa",
    "name": "Club Necaxa",
    "country": "Meksika",
    "countryCode": "MX",
    "region": "north_america",
    "league": "Liga MX",
    "leagueKey": "world",
    "founded": 1923,
    "stadium": "Estadio Victoria",
    "capacity": 23851,
    "city": "Aguascalientes",
    "lat": 21.8806,
    "lng": -102.2761,
    "aliases": [
      "necaxa"
    ],
    "logoPath": "/logos/necaxa.png"
  },
  {
    "id": "pachuca",
    "name": "CF Pachuca",
    "country": "Meksika",
    "countryCode": "MX",
    "region": "north_america",
    "league": "Liga MX",
    "leagueKey": "world",
    "founded": 1901,
    "stadium": "Estadio Hidalgo",
    "capacity": 25922,
    "city": "Pachuca",
    "lat": 20.1053,
    "lng": -98.7561,
    "aliases": [
      "pachuca"
    ],
    "logoPath": "/logos/pachuca.png"
  },
  {
    "id": "puebla",
    "name": "Club Puebla",
    "country": "Meksika",
    "countryCode": "MX",
    "region": "north_america",
    "league": "Liga MX",
    "leagueKey": "world",
    "founded": 1944,
    "stadium": "Estadio Cuauhtémoc",
    "capacity": 47417,
    "city": "Puebla",
    "lat": 19.0781,
    "lng": -98.1644,
    "aliases": [
      "puebla"
    ],
    "logoPath": "/logos/puebla.png"
  },
  {
    "id": "pumas-unam",
    "name": "Pumas UNAM",
    "country": "Meksika",
    "countryCode": "MX",
    "region": "north_america",
    "league": "Liga MX",
    "leagueKey": "world",
    "founded": 1954,
    "stadium": "Estadio Olímpico Universitario",
    "capacity": 58445,
    "city": "Meksiko",
    "lat": 19.3319,
    "lng": -99.1922,
    "aliases": [
      "pumas"
    ],
    "logoPath": "/logos/pumas-unam.png"
  },
  {
    "id": "queretaro",
    "name": "Querétaro FC",
    "country": "Meksika",
    "countryCode": "MX",
    "region": "north_america",
    "league": "Liga MX",
    "leagueKey": "world",
    "founded": 1950,
    "stadium": "Estadio Corregidora",
    "capacity": 34107,
    "city": "Querétaro",
    "lat": 20.5775,
    "lng": -100.3661,
    "aliases": [
      "queretaro"
    ],
    "logoPath": "/logos/queretaro.png"
  },
  {
    "id": "santos-laguna",
    "name": "Santos Laguna",
    "country": "Meksika",
    "countryCode": "MX",
    "region": "north_america",
    "league": "Liga MX",
    "leagueKey": "world",
    "founded": 1983,
    "stadium": "Estadio Corona",
    "capacity": 29101,
    "city": "Torreón",
    "lat": 25.6286,
    "lng": -103.3803,
    "aliases": [
      "santos laguna"
    ],
    "logoPath": "/logos/santos-laguna.png"
  },
  {
    "id": "tigres-uanl",
    "name": "Tigres UANL",
    "country": "Meksika",
    "countryCode": "MX",
    "region": "north_america",
    "league": "Liga MX",
    "leagueKey": "world",
    "founded": 1960,
    "stadium": "Estadio Universitario",
    "capacity": 41886,
    "city": "Monterrey",
    "lat": 25.7225,
    "lng": -100.3122,
    "aliases": [
      "tigres"
    ],
    "logoPath": "/logos/tigres-uanl.png"
  },
  {
    "id": "tijuana",
    "name": "Club Tijuana",
    "country": "Meksika",
    "countryCode": "MX",
    "region": "north_america",
    "league": "Liga MX",
    "leagueKey": "world",
    "founded": 2007,
    "stadium": "Estadio Caliente",
    "capacity": 27333,
    "city": "Tijuana",
    "lat": 32.5061,
    "lng": -116.9936,
    "aliases": [
      "xolos"
    ],
    "logoPath": "/logos/tijuana.png"
  },
  {
    "id": "toluca",
    "name": "Deportivo Toluca",
    "country": "Meksika",
    "countryCode": "MX",
    "region": "north_america",
    "league": "Liga MX",
    "leagueKey": "world",
    "founded": 1917,
    "stadium": "Estadio Nemesio Díez",
    "capacity": 27273,
    "city": "Toluca",
    "lat": 19.2875,
    "lng": -99.6669,
    "aliases": [
      "toluca"
    ],
    "logoPath": "/logos/toluca.png"
  },
  {
    "id": "al-hilal",
    "name": "Al-Hilal",
    "country": "Suudi Arabistan",
    "countryCode": "SA",
    "region": "middle_east",
    "league": "Saudi Pro League",
    "leagueKey": "world",
    "founded": 1957,
    "stadium": "Kingdom Arena",
    "capacity": 26000,
    "city": "Riyad",
    "lat": 24.7745,
    "lng": 46.6054,
    "aliases": [
      "hilal"
    ],
    "logoPath": "/logos/al-hilal.png"
  },
  {
    "id": "al-nassr",
    "name": "Al-Nassr",
    "country": "Suudi Arabistan",
    "countryCode": "SA",
    "region": "middle_east",
    "league": "Saudi Pro League",
    "leagueKey": "world",
    "founded": 1955,
    "stadium": "Al-Awwal Park",
    "capacity": 25000,
    "city": "Riyad",
    "lat": 24.7292,
    "lng": 46.6236,
    "aliases": [
      "nassr"
    ],
    "logoPath": "/logos/al-nassr.png"
  },
  {
    "id": "al-ittihad",
    "name": "Al-Ittihad",
    "country": "Suudi Arabistan",
    "countryCode": "SA",
    "region": "middle_east",
    "league": "Saudi Pro League",
    "leagueKey": "world",
    "founded": 1927,
    "stadium": "King Abdullah Sports City",
    "capacity": 62345,
    "city": "Cidde",
    "lat": 21.7634,
    "lng": 39.1642,
    "aliases": [
      "ittihad"
    ],
    "logoPath": "/logos/al-ittihad.png"
  },
  {
    "id": "al-ahli-ksa",
    "name": "Al-Ahli",
    "country": "Suudi Arabistan",
    "countryCode": "SA",
    "region": "middle_east",
    "league": "Saudi Pro League",
    "leagueKey": "world",
    "founded": 1937,
    "stadium": "King Abdullah Sports City",
    "capacity": 62345,
    "city": "Cidde",
    "lat": 21.7634,
    "lng": 39.1642,
    "aliases": [
      "ahli"
    ],
    "logoPath": "/logos/al-ahli-ksa.png"
  },
  {
    "id": "al-shabab",
    "name": "Al-Shabab",
    "country": "Suudi Arabistan",
    "countryCode": "SA",
    "region": "middle_east",
    "league": "Saudi Pro League",
    "leagueKey": "world",
    "founded": 1947,
    "stadium": "Al-Shabab Club Stadium",
    "capacity": 15000,
    "city": "Riyad",
    "lat": 24.7836,
    "lng": 46.6186,
    "aliases": [
      "shabab"
    ],
    "logoPath": "/logos/al-shabab.png"
  },
  {
    "id": "al-ettifaq",
    "name": "Al-Ettifaq",
    "country": "Suudi Arabistan",
    "countryCode": "SA",
    "region": "middle_east",
    "league": "Saudi Pro League",
    "leagueKey": "world",
    "founded": 1945,
    "stadium": "EGO Stadium",
    "capacity": 15000,
    "city": "Dammam",
    "lat": 26.4258,
    "lng": 50.1119,
    "aliases": [
      "ettifaq"
    ],
    "logoPath": "/logos/al-ettifaq.png"
  },
  {
    "id": "al-qadsiah",
    "name": "Al-Qadsiah",
    "country": "Suudi Arabistan",
    "countryCode": "SA",
    "region": "middle_east",
    "league": "Saudi Pro League",
    "leagueKey": "world",
    "founded": 1967,
    "stadium": "Prince Mohamed bin Fahd",
    "capacity": 26000,
    "city": "El-Huber",
    "lat": 26.4267,
    "lng": 50.1136,
    "aliases": [
      "qadsiah"
    ],
    "logoPath": "/logos/al-qadsiah.png"
  },
  {
    "id": "al-taawoun",
    "name": "Al-Taawoun",
    "country": "Suudi Arabistan",
    "countryCode": "SA",
    "region": "middle_east",
    "league": "Saudi Pro League",
    "leagueKey": "world",
    "founded": 1956,
    "stadium": "King Abdullah Sport City",
    "capacity": 25000,
    "city": "Bureyde",
    "lat": 26.3519,
    "lng": 43.9522,
    "aliases": [
      "taawoun"
    ],
    "logoPath": "/logos/al-taawoun.png"
  },
  {
    "id": "al-fateh",
    "name": "Al-Fateh",
    "country": "Suudi Arabistan",
    "countryCode": "SA",
    "region": "middle_east",
    "league": "Saudi Pro League",
    "leagueKey": "world",
    "founded": 1958,
    "stadium": "Al-Fateh Club Stadium",
    "capacity": 11000,
    "city": "El-Ahsa",
    "lat": 25.3833,
    "lng": 49.5833,
    "aliases": [
      "fateh"
    ],
    "logoPath": "/logos/al-fateh.png"
  },
  {
    "id": "al-fayha",
    "name": "Al-Fayha",
    "country": "Suudi Arabistan",
    "countryCode": "SA",
    "region": "middle_east",
    "league": "Saudi Pro League",
    "leagueKey": "world",
    "founded": 1954,
    "stadium": "Al Majma'ah Sports City",
    "capacity": 7000,
    "city": "El-Mecmaa",
    "lat": 25.8878,
    "lng": 45.3447,
    "aliases": [
      "fayha"
    ],
    "logoPath": "/logos/al-fayha.png"
  },
  {
    "id": "al-khaleej",
    "name": "Al-Khaleej",
    "country": "Suudi Arabistan",
    "countryCode": "SA",
    "region": "middle_east",
    "league": "Saudi Pro League",
    "leagueKey": "world",
    "founded": 1945,
    "stadium": "Prince Mohamed bin Fahd",
    "capacity": 26000,
    "city": "Seyhat",
    "lat": 26.475,
    "lng": 50.0417,
    "aliases": [
      "khaleej"
    ],
    "logoPath": "/logos/al-khaleej.png"
  },
  {
    "id": "al-riyadh",
    "name": "Al-Riyadh",
    "country": "Suudi Arabistan",
    "countryCode": "SA",
    "region": "middle_east",
    "league": "Saudi Pro League",
    "leagueKey": "world",
    "founded": 1953,
    "stadium": "Prince Faisal bin Fahd",
    "capacity": 22188,
    "city": "Riyad",
    "lat": 24.6625,
    "lng": 46.7397,
    "aliases": [
      "riyadh"
    ],
    "logoPath": "/logos/al-riyadh.png"
  }
] as const;
