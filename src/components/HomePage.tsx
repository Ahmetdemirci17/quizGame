import {
  ArrowLeftRight,
  ArrowRight,
  Building2,
  CircleDot,
  Grid2x2,
  Shirt,
  Timer,
  Trophy,
} from "lucide-react";
import { CLUBS } from "@/data/clubs";
import { PLAYERS } from "@/data/players";
import { CAREER_PLAYERS } from "@/lib/careerGame";
import { formatNumberTR } from "@/lib/geo";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface HomePageProps {
  clubBestScore: number;
  playerBestScore: number;
  careerBestScore: number;
  onSelectGame: (game: "logo-quiz" | "player-quiz" | "career-chain") => void;
}

const SHOWCASE_CLUB_IDS = [
  "galatasaray",
  "real-madrid",
  "liverpool",
  "flamengo",
  "boca-juniors",
  "inter-miami",
  "qarabag",
] as const;

const UPCOMING_GAMES = [
  {
    id: "stadium-quiz",
    title: "Stadyum Bilmece",
    description:
      "Tribün detayları ve mimari kesitlerden dünyanın ikonik stadyumlarını 5 tahminde tanı.",
    tag: "Mimari & Coğrafya",
    icon: Building2,
  },
  {
    id: "kit-quiz",
    title: "Forma Bilmece",
    description:
      "Renk blokları, desen ve yaka detaylarından unutulmaz sezon formalarını tahmin et.",
    tag: "Tasarım & Sezon",
    icon: Shirt,
  },
  {
    id: "trivia-duel",
    title: "Bilgi Düellosu",
    description:
      "Zamana karşı tek kişilik serilerde futbol tarihi, rekorlar ve istatistiklerle yarış.",
    tag: "Hız & Seri",
    icon: Timer,
  },
] as const;

const CAREER_PREVIEW_IDS = ["sporting-cp", "manchester-united", "real-madrid"] as const;

export function HomePage({
  clubBestScore,
  playerBestScore,
  careerBestScore,
  onSelectGame,
}: HomePageProps) {
  const showcaseClubs = SHOWCASE_CLUB_IDS.map((id) =>
    CLUBS.find((c) => c.id === id),
  ).filter((c): c is NonNullable<typeof c> => Boolean(c));

  const careerPreviewClubs = CAREER_PREVIEW_IDS.map((id) =>
    CLUBS.find((c) => c.id === id),
  ).filter((c): c is NonNullable<typeof c> => Boolean(c));

  const previewPlayers = PLAYERS.slice(0, 3);
  const countryCount = new Set(CLUBS.map((c) => c.countryCode)).size;

  return (
    <div className="mx-auto w-full max-w-[1160px] px-4 py-10 sm:px-6 sm:py-14 space-y-12">
      {/* Apple-Caliber Poised Hero Section */}
      <section
        aria-label="Arma futbol oyun merkezi"
        className="mx-auto max-w-3xl text-center space-y-6"
      >
        <div className="inline-flex items-center gap-2 rounded-full bg-card px-4 py-1.5 text-xs font-medium text-muted-foreground shadow-xs border border-border/70">
          <span className="h-2 w-2 rounded-full bg-status-exact" aria-hidden="true" />
          <span>
            {CLUBS.length} kulüp · {countryCount} ülke · {PLAYERS.length} yıldız futbolcu
          </span>
        </div>

        <h2 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-[-0.035em] leading-[1.06] text-foreground">
          Futbol bilginin en rafine testi.
        </h2>

        <p className="mx-auto max-w-2xl text-base sm:text-lg text-muted-foreground leading-relaxed">
          Dünya 1. liglerinin kulüp armaları ve yıldız futbolcuları. Piksel ve çember
          halkalı zoom-out modlarıyla 5 hakta doğru ismi bul, puanları topla.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          <Button
            type="button"
            size="lg"
            onClick={() => onSelectGame("logo-quiz")}
            className="h-12 px-7 text-sm"
          >
            <span>Arma Bilmece Oyna</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>

          <Button
            type="button"
            variant="outline"
            size="lg"
            onClick={() => onSelectGame("player-quiz")}
            className="h-12 px-6 text-sm bg-card"
          >
            <span>Futbolcu Bilmece</span>
          </Button>

          <Button
            type="button"
            variant="outline"
            size="lg"
            onClick={() => onSelectGame("career-chain")}
            className="h-12 px-6 text-sm bg-card"
          >
            <ArrowLeftRight className="h-4 w-4 text-primary" aria-hidden="true" />
            <span>Kariyer Zinciri</span>
          </Button>
        </div>

        {/* Floating Subtle World Club Showcase Strip */}
        <div className="pt-4">
          <div className="inline-flex flex-wrap items-center justify-center gap-3 rounded-full bg-card/90 px-5 py-2.5 shadow-xs border border-border/70">
            {showcaseClubs.map((club) => (
              <img
                key={club.id}
                src={club.logoPath}
                alt={club.name}
                width={28}
                height={28}
                className="h-7 w-7 object-contain opacity-90 transition-transform duration-200 hover:scale-110"
              />
            ))}
          </div>
        </div>
      </section>

      {/* 2 Visual Modes Highlight Strip */}
      <section
        aria-label="Görsel oyun modları"
        className="mx-auto grid max-w-3xl grid-cols-1 sm:grid-cols-2 gap-4"
      >
        <div className="apple-card flex items-start gap-3.5 p-5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-surface-well text-primary">
            <Grid2x2 className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-foreground">Piksel Modu</h3>
            <p className="mt-0.5 text-xs text-muted-foreground leading-relaxed">
              5×5 renk paletinden başlayıp her tahminde netleşen mozaik deneyimi.
            </p>
          </div>
        </div>

        <div className="apple-card flex items-start gap-3.5 p-5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-surface-well text-primary">
            <CircleDot className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-foreground">Zoom-Out</h3>
            <p className="mt-0.5 text-xs text-muted-foreground leading-relaxed">
              Çemberin tam ortasından başlayıp her hakta dışa doğru halkalar açılarak çözülür.
            </p>
          </div>
        </div>
      </section>

      {/* 6-Card Apple Arcade-Inspired Games Grid */}
      <section aria-label="Oyunlar" className="space-y-5">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              Oyunlar
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Tek kişilik, 5 haklı puan toplamalı futbol bilgi oyunları.
            </p>
          </div>
          <span className="hidden sm:inline-block rounded-full bg-surface-well px-3 py-1 text-xs font-medium text-muted-foreground">
            6 oyunluk koleksiyon
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* CARD 1: ARMA BİLMECE (ACTIVE) */}
          <Card className="group flex flex-col justify-between overflow-hidden p-6 transition-transform duration-200 hover:-translate-y-0.5">
            <div>
              {/* Visual Preview Stage */}
              <div className="relative flex h-44 items-center justify-center gap-4 overflow-hidden rounded-2xl bg-surface-well p-5">
                {showcaseClubs.slice(0, 3).map((club, idx) => (
                  <div
                    key={club.id}
                    className={
                      idx === 1
                        ? "flex h-24 w-24 items-center justify-center rounded-2xl bg-card p-3 shadow-sm transition-transform duration-300 group-hover:scale-105"
                        : "flex h-16 w-16 items-center justify-center rounded-2xl bg-card/85 p-2.5 shadow-xs"
                    }
                  >
                    <img
                      src={club.logoPath}
                      alt=""
                      className="h-full w-full object-contain"
                    />
                  </div>
                ))}
                <Badge variant="exact" className="absolute top-3 left-3 text-[11px]">
                  Oynanabilir
                </Badge>
              </div>

              <div className="mt-5 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-xl font-bold tracking-tight text-foreground">
                    Arma Bilmece
                  </h3>
                  <span className="font-mono-num text-xs font-medium text-muted-foreground">
                    {CLUBS.length} kulüp
                  </span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Avrupa, Süper Lig, Brezilya, Arjantin, MLS ve Azerbaycan liglerinden kulüp
                  armalarını ülke, kuruluş, kapasite, yön ve mesafe ipuçlarıyla tahmin et.
                </p>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between gap-3 pt-4 border-t border-border/70">
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Trophy className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                <span>
                  En yüksek:{" "}
                  <strong className="font-mono-num text-foreground">
                    {formatNumberTR(clubBestScore)}
                  </strong>
                </span>
              </div>
              <Button
                type="button"
                size="sm"
                onClick={() => onSelectGame("logo-quiz")}
                className="px-5"
              >
                <span>Oyna</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Button>
            </div>
          </Card>

          {/* CARD 2: FUTBOLCU BİLMECE (ACTIVE) */}
          <Card className="group flex flex-col justify-between overflow-hidden p-6 transition-transform duration-200 hover:-translate-y-0.5">
            <div>
              {/* Visual Preview Stage */}
              <div className="relative flex h-44 items-center justify-center gap-3 overflow-hidden rounded-2xl bg-surface-well p-5">
                {previewPlayers.map((pl, idx) => (
                  <div
                    key={pl.id}
                    className={
                      idx === 1
                        ? "h-24 w-24 overflow-hidden rounded-full bg-card ring-2 ring-card shadow-sm transition-transform duration-300 group-hover:scale-105"
                        : "h-16 w-16 overflow-hidden rounded-full bg-card ring-2 ring-card shadow-xs"
                    }
                  >
                    <img
                      src={pl.photoPath}
                      alt=""
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                ))}
                <Badge variant="accent" className="absolute top-3 left-3 text-[11px]">
                  Yeni · Oynanabilir
                </Badge>
              </div>

              <div className="mt-5 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-xl font-bold tracking-tight text-foreground">
                    Futbolcu Bilmece
                  </h3>
                  <span className="font-mono-num text-xs font-medium text-muted-foreground">
                    {PLAYERS.length} yıldız
                  </span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Yüz portresinden dünya yıldızlarını ve Süper Lig oyuncularını 5 hakta tanı.
                  Ülke, mevki, yaş, boy ve kulüp ipuçlarıyla hedefe yaklaş.
                </p>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between gap-3 pt-4 border-t border-border/70">
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Trophy className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                <span>
                  En yüksek:{" "}
                  <strong className="font-mono-num text-foreground">
                    {formatNumberTR(playerBestScore)}
                  </strong>
                </span>
              </div>
              <Button
                type="button"
                size="sm"
                onClick={() => onSelectGame("player-quiz")}
                className="px-5"
              >
                <span>Oyna</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Button>
            </div>
          </Card>

          {/* CARD 3: KARİYER ZİNCİRİ (ACTIVE) */}
          <Card className="group flex flex-col justify-between overflow-hidden p-6 transition-transform duration-200 hover:-translate-y-0.5">
            <div>
              {/* Visual Career Chain Preview Stage */}
              <div className="relative flex h-44 items-center justify-center gap-2.5 overflow-hidden rounded-2xl bg-surface-well p-5">
                {careerPreviewClubs.map((club, idx) => (
                  <div key={club.id} className="flex items-center gap-2.5">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-card p-2.5 shadow-xs transition-transform duration-300 group-hover:scale-105">
                      <img
                        src={club.logoPath}
                        alt=""
                        width={44}
                        height={44}
                        className="h-11 w-11 object-contain"
                      />
                    </div>
                    {idx < careerPreviewClubs.length - 1 && (
                      <ArrowRight
                        className="h-4 w-4 shrink-0 text-muted-foreground/70"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                ))}
                <Badge variant="accent" className="absolute top-3 left-3 text-[11px]">
                  Yeni · Oynanabilir
                </Badge>
              </div>

              <div className="mt-5 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-xl font-bold tracking-tight text-foreground">
                    Kariyer Zinciri
                  </h3>
                  <span className="font-mono-num text-xs font-medium text-muted-foreground">
                    {CAREER_PLAYERS.length} kariyer
                  </span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Kariyerinde forma giydiği kulüplerin kronolojisinden gizli futbolcuyu 5 hakta
                  bul; her tahminle ülke, lig ve yaş ipuçlarını değerlendir.
                </p>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between gap-3 pt-4 border-t border-border/70">
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Trophy className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                <span>
                  En yüksek:{" "}
                  <strong className="font-mono-num text-foreground">
                    {formatNumberTR(careerBestScore)}
                  </strong>
                </span>
              </div>
              <Button
                type="button"
                size="sm"
                onClick={() => onSelectGame("career-chain")}
                className="px-5"
              >
                <span>Oyna</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Button>
            </div>
          </Card>

          {/* CARDS 4–6: UPCOMING GAMES ("Yakında") */}
          {UPCOMING_GAMES.map((game) => {
            const Icon = game.icon;
            return (
              <Card
                key={game.id}
                className="flex flex-col justify-between overflow-hidden p-6 opacity-85"
              >
                <div>
                  <div className="relative flex h-44 items-center justify-center rounded-2xl bg-surface-well/80 p-5">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-card text-muted-foreground shadow-xs">
                      <Icon className="h-7 w-7" aria-hidden="true" />
                    </div>
                    <Badge variant="secondary" className="absolute top-3 left-3 text-[11px]">
                      Yakında gelecek
                    </Badge>
                  </div>

                  <div className="mt-5 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-xl font-bold tracking-tight text-foreground">
                        {game.title}
                      </h3>
                      <span className="text-xs text-muted-foreground">{game.tag}</span>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {game.description}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between gap-3 pt-4 border-t border-border/70">
                  <span className="text-xs font-medium text-muted-foreground">
                    Hazırlanıyor
                  </span>
                  <Button type="button" variant="secondary" size="sm" disabled className="px-4">
                    Yakında
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      </section>
    </div>
  );
}
