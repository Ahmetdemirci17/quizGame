import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  CircleHelp,
  Flame,
  Home,
  Infinity as InfinityIcon,
  MapPin,
  Moon,
  RotateCcw,
  SkipForward,
  Sparkles,
  Sun,
  Trophy,
  Volume2,
  VolumeX,
  XCircle,
} from "lucide-react";
import { CLUBS, type Club, type LeagueKey } from "@/data/clubs";
import { useQuizSession } from "@/hooks/useQuizSession";
import {
  evaluateGuess,
  formatNumberTR,
  getPotentialPoints,
  MAX_ATTEMPTS,
  shuffleClubs,
  TOTAL_ROUNDS,
  type GuessEvaluation,
} from "@/lib/geo";
import type { GameMode } from "@/lib/quizSession";
import { BrandMark } from "@/components/BrandMark";
import { CareerChainView } from "@/components/CareerChainView";
import { ClubCombobox } from "@/components/ClubCombobox";
import { CommonPlayerView } from "@/components/CommonPlayerView";
import { CountryFlag } from "@/components/CountryFlag";
import { DeductionTable } from "@/components/DeductionTable";
import { GameSummaryDialog } from "@/components/GameSummaryDialog";
import { HomePage } from "@/components/HomePage";
import { HowToPlayDialog } from "@/components/HowToPlayDialog";
import {
  OpticalCrestVault,
  type RevealMode,
} from "@/components/OpticalCrestVault";
import { PlayerQuizView } from "@/components/PlayerQuizView";
import { RoundRail } from "@/components/RoundRail";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

type ActivePage = "home" | "logo-quiz" | "player-quiz" | "career-chain" | "common-player";
type PoolFilter = "all" | LeagueKey;

const LEAGUE_FILTERS: ReadonlyArray<{ key: PoolFilter; label: string }> = [
  { key: "all", label: "Tümü" },
  { key: "super_lig", label: "Süper Lig" },
  { key: "premier_league", label: "Premier League" },
  { key: "championship", label: "Championship" },
  { key: "laliga", label: "LaLiga" },
  { key: "serie_a", label: "Serie A" },
  { key: "bundesliga", label: "Bundesliga" },
  { key: "ligue_1", label: "Ligue 1" },
  { key: "brazil", label: "Brezilya" },
  { key: "argentina", label: "Arjantin" },
  { key: "mls", label: "ABD (MLS)" },
  { key: "azerbaijan", label: "Azerbaycan" },
  { key: "world", label: "Meksika & Suudi" },
  { key: "other", label: "Diğer Avrupa" },
];

const POOL_LABELS: Record<PoolFilter, string> = {
  all: "Tüm Dünya Ligleri",
  super_lig: "Süper Lig",
  premier_league: "Premier League",
  championship: "İngiltere Championship (2. Lig)",
  laliga: "LaLiga",
  serie_a: "Serie A",
  bundesliga: "Bundesliga",
  ligue_1: "Ligue 1",
  brazil: "Brezilya Série A",
  argentina: "Arjantin Liga Profesional",
  mls: "ABD MLS",
  azerbaijan: "Azerbaycan Premyer Liqa",
  world: "Meksika & Suudi Pro Lig",
  other: "Diğer Avrupa Ligleri",
};

const STORAGE_CLUB_BEST = "arma_best_score_v1";
const STORAGE_CLUB_STREAK = "arma_best_streak_v1";
const STORAGE_PLAYER_BEST = "arma_player_best_score_v1";
const STORAGE_PLAYER_STREAK = "arma_player_best_streak_v1";
const STORAGE_CAREER_BEST = "arma_career_best_score_v1";
const STORAGE_CAREER_STREAK = "arma_career_best_streak_v1";
const STORAGE_COMMON_BEST_SCORE = "arma_common_best_score_v1";
const STORAGE_COMMON_BEST_STREAK = "arma_common_best_streak_v1";
const STORAGE_THEME = "arma_theme_v2";
const STORAGE_SOUND = "arma_sound_v1";

function readNumberStorage(key: string): number {
  try {
    const raw = window.localStorage.getItem(key);
    const parsed = raw ? Number(raw) : 0;
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
  } catch {
    return 0;
  }
}

function writeStorage(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // ignore storage errors
  }
}

function getPoolClubs(pool: PoolFilter): Club[] {
  if (pool === "all") return [...CLUBS];
  return CLUBS.filter((c) => c.leagueKey === pool);
}

export function App() {
  const [activePage, setActivePage] = useState<ActivePage>("home");
  const [pool, setPool] = useState<PoolFilter>("all");
  const [mode, setMode] = useState<GameMode>("classic");
  const [revealMode, setRevealMode] = useState<RevealMode>("pixel");

  const [theme, setTheme] = useState<"light" | "dark">(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_THEME);
      return saved === "dark" ? "dark" : "light";
    } catch {
      return "light";
    }
  });
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_SOUND);
      return saved === null ? true : saved === "true";
    } catch {
      return true;
    }
  });

  // Personal records (Club Quiz + Player Quiz + Career Chain)
  const [clubBestScore, setClubBestScore] = useState<number>(() =>
    readNumberStorage(STORAGE_CLUB_BEST),
  );
  const [clubBestStreak, setClubBestStreak] = useState<number>(() =>
    readNumberStorage(STORAGE_CLUB_STREAK),
  );
  const [playerBestScore, setPlayerBestScore] = useState<number>(() =>
    readNumberStorage(STORAGE_PLAYER_BEST),
  );
  const [playerBestStreak, setPlayerBestStreak] = useState<number>(() =>
    readNumberStorage(STORAGE_PLAYER_STREAK),
  );
  const [careerBestScore, setCareerBestScore] = useState<number>(() =>
    readNumberStorage(STORAGE_CAREER_BEST),
  );
  const [careerBestStreak, setCareerBestStreak] = useState<number>(() =>
    readNumberStorage(STORAGE_CAREER_STREAK),
  );
  const [commonBestScore, setCommonBestScore] = useState<number>(() =>
    readNumberStorage(STORAGE_COMMON_BEST_SCORE),
  );
  const [commonBestStreak, setCommonBestStreak] = useState<number>(() =>
    readNumberStorage(STORAGE_COMMON_BEST_STREAK),
  );
  const [playerLiveScore, setPlayerLiveScore] = useState(0);
  const [careerLiveScore, setCareerLiveScore] = useState(0);
  const [commonLiveScore, setCommonLiveScore] = useState(0);
  const [commonLiveStreak, setCommonLiveStreak] = useState(0);

  const [helpOpen, setHelpOpen] = useState(false);
  const [announcement, setAnnouncement] = useState("");

  const poolClubs = useMemo(() => getPoolClubs(pool), [pool]);

  const handleClubBestScore = useCallback((score: number) => {
    setClubBestScore(score);
    writeStorage(STORAGE_CLUB_BEST, String(score));
  }, []);

  const handleClubBestStreak = useCallback((st: number) => {
    setClubBestStreak(st);
    writeStorage(STORAGE_CLUB_STREAK, String(st));
  }, []);

  const {
    session: clubSession,
    metrics: clubMetrics,
    guessedIds,
    summaryOpen,
    setSummaryOpen,
    startFresh: startClubSessionRaw,
    submitGuess: submitClubGuess,
    revealHint: revealClubHint,
    skipRound: handleSkipRound,
    nextRound: nextClubRound,
  } = useQuizSession<Club, GuessEvaluation>({
    initialDeck: shuffleClubs(getPoolClubs("all")),
    initialMode: mode,
    soundEnabled,
    bestScore: clubBestScore,
    bestStreak: clubBestStreak,
    getId: (c) => c.id,
    getEvalId: (ev) => ev.guess.id,
    evaluate: evaluateGuess,
    isCorrectEval: (ev) => ev.isCorrect,
    buildHistory: (target, roundIndex, outcome, attemptsUsed, points) => ({
      roundIndex,
      itemId: target.id,
      title: target.name,
      subtitle: `${target.league} · ${target.founded}`,
      imagePath: target.logoPath,
      countryCode: target.countryCode,
      outcome,
      attemptsUsed,
      points,
    }),
    onBestScoreUpdate: handleClubBestScore,
    onBestStreakUpdate: handleClubBestStreak,
    onAnnounce: setAnnouncement,
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") root.classList.add("dark");
    else root.classList.remove("dark");
    writeStorage(STORAGE_THEME, theme);
  }, [theme]);

  useEffect(() => {
    writeStorage(STORAGE_SOUND, String(soundEnabled));
  }, [soundEnabled]);

  useEffect(() => {
    document.title =
      activePage === "home"
        ? "Arma — Futbol Bilgi Oyunları"
        : activePage === "logo-quiz"
          ? "Arma Bilmece — Kulüp Logosu Oyunu"
          : activePage === "player-quiz"
            ? "Futbolcu Bilmece — Yüzden İsim Tahmini"
            : activePage === "career-chain"
              ? "Kariyer Zinciri — Transfer Geçmişinden Bul"
              : "Ortak Oyuncu — İki Takım, Tek Hak";
  }, [activePage]);

  const targetClub = clubMetrics.target ?? poolClubs[0];

  const startFreshClubSession = useCallback(
    (nextPool: PoolFilter, nextMode: GameMode) => {
      const nextClubs = shuffleClubs(getPoolClubs(nextPool));
      setPool(nextPool);
      setMode(nextMode);
      startClubSessionRaw(
        nextClubs,
        nextMode,
        `Yeni oyun başladı. ${POOL_LABELS[nextPool]}, ${nextMode === "classic" ? "10 tur" : "sınırsız mod"}.`,
      );
    },
    [startClubSessionRaw],
  );

  const handleGuessClub = useCallback(
    (club: Club) => {
      submitClubGuess(club, (guess, ev, rem) => {
        const dirMsg = ev.compass ? `${ev.compass.label} yönünde` : "";
        return `${guess.name}: ${ev.distanceKm} km ${dirMsg}. Kalan hak ${rem}.`;
      });
    },
    [submitClubGuess],
  );

  const handleRevealHint = useCallback(() => {
    const nextLvl = Math.min(MAX_ATTEMPTS, clubMetrics.attemptsUsed + 2);
    revealClubHint(`Görsel netleştirildi. Görünürlük ${nextLvl} / ${MAX_ATTEMPTS}.`);
  }, [clubMetrics.attemptsUsed, revealClubHint]);

  const handleNextClubRound = useCallback(() => {
    nextClubRound(`${clubSession.roundIndex + 2}. tur başladı.`);
  }, [clubSession.roundIndex, nextClubRound]);

  const handlePlayerBestScore = useCallback((score: number) => {
    setPlayerBestScore(score);
    writeStorage(STORAGE_PLAYER_BEST, String(score));
  }, []);

  const handlePlayerBestStreak = useCallback((st: number) => {
    setPlayerBestStreak(st);
    writeStorage(STORAGE_PLAYER_STREAK, String(st));
  }, []);

  const handleCareerBestScore = useCallback((score: number) => {
    setCareerBestScore(score);
    writeStorage(STORAGE_CAREER_BEST, String(score));
  }, []);

  const handleCareerBestStreak = useCallback((st: number) => {
    setCareerBestStreak(st);
    writeStorage(STORAGE_CAREER_STREAK, String(st));
  }, []);

  const handleCommonBestScore = useCallback((score: number) => {
    setCommonBestScore(score);
    writeStorage(STORAGE_COMMON_BEST_SCORE, String(score));
  }, []);

  const handleCommonBestStreak = useCallback((st: number) => {
    setCommonBestStreak(st);
    writeStorage(STORAGE_COMMON_BEST_STREAK, String(st));
  }, []);

  const headerScore =
    activePage === "player-quiz"
      ? playerLiveScore
      : activePage === "career-chain"
        ? careerLiveScore
        : activePage === "common-player"
          ? commonLiveScore
          : clubSession.totalScore;

  return (
    <TooltipProvider delayDuration={180}>
      <div className="flex min-h-[100dvh] flex-col">
        <a href="#main-content" className="skip-link">
          Ana içeriğe geç
        </a>

        <div className="sr-only" aria-live="polite" aria-atomic="true">
          {announcement}
        </div>

        {/* Apple Translucent Frosted Glass Navigation Header */}
        <header className="apple-glass sticky top-0 z-30 border-b border-border/80">
          <div className="mx-auto flex w-full max-w-[1160px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
            {/* Brand -> Home */}
            <button
              type="button"
              onClick={() => setActivePage("home")}
              className="flex items-center gap-3 text-left cursor-pointer group"
            >
              <BrandMark className="h-8 w-8 shrink-0 transition-transform duration-200 group-hover:scale-105" />
              <div className="leading-tight">
                <h1 className="font-display text-lg font-bold tracking-tight text-foreground">
                  Arma
                </h1>
                <p className="hidden sm:block text-xs text-muted-foreground">
                  Futbol Bilgi Oyunları
                </p>
              </div>
            </button>

            {/* Primary Apple Navigation Pills */}
            <nav
              aria-label="Ana gezinme"
              className="order-3 flex w-full items-center justify-start sm:justify-center overflow-x-auto rounded-full bg-surface-well p-1 sm:order-2 sm:w-auto"
            >
              {(
                [
                  { key: "home", label: "Ana Sayfa", icon: Home },
                  { key: "logo-quiz", label: "Arma Bilmece", icon: null },
                  { key: "player-quiz", label: "Futbolcu Bilmece", icon: null },
                  { key: "career-chain", label: "Kariyer Zinciri", icon: null },
                  { key: "common-player", label: "Ortak Oyuncu", icon: null },
                ] as const
              ).map(({ key, label, icon: Icon }) => {
                const active = activePage === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => {
                      setActivePage(key);
                      window.scrollTo({ top: 0 });
                    }}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "inline-flex flex-1 sm:flex-initial items-center justify-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-200 cursor-pointer whitespace-nowrap",
                      active
                        ? "bg-card text-foreground shadow-xs"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {Icon && <Icon className="h-3.5 w-3.5" aria-hidden="true" />}
                    <span>{label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Right Controls */}
            <div className="order-2 flex items-center gap-1.5 sm:order-3">
              {activePage !== "home" && activePage !== "common-player" && (
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      type="button"
                      variant="secondary"
                      size="sm"
                      onClick={() => {
                        const nextMode = mode === "classic" ? "endless" : "classic";
                        if (activePage === "logo-quiz") {
                          startFreshClubSession(pool, nextMode);
                        } else {
                          setMode(nextMode);
                        }
                      }}
                      className="h-9 px-3.5 text-xs"
                      aria-label={
                        mode === "classic"
                          ? "Sınırsız moda geç"
                          : "10 turluk klasik moda geç"
                      }
                    >
                      {mode === "endless" ? (
                        <>
                          <InfinityIcon className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                          <span className="hidden md:inline">Sınırsız</span>
                        </>
                      ) : (
                        <span>10 Tur</span>
                      )}
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    {mode === "classic"
                      ? "10 turluk yarışma (tıkla: Sınırsız)"
                      : "Sınırsız mod (tıkla: 10 Tur)"}
                  </TooltipContent>
                </Tooltip>
              )}

              {activePage === "common-player" && (
                <div
                  aria-label={`Aktif seri ${commonLiveStreak}`}
                  className="hidden sm:flex h-9 items-center gap-1.5 rounded-full bg-surface-well px-3.5 text-xs font-semibold text-foreground"
                >
                  <Flame
                    className={cn(
                      "h-3.5 w-3.5",
                      commonLiveStreak > 0 ? "text-status-exact" : "text-muted-foreground",
                    )}
                    aria-hidden="true"
                  />
                  <span className="font-mono-num">{commonLiveStreak}</span>
                  <span className="text-muted-foreground font-medium">seri</span>
                </div>
              )}

              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => setTheme((t) => (t === "light" ? "dark" : "light"))}
                    aria-label={theme === "light" ? "Koyu görünüme geç" : "Açık görünüme geç"}
                  >
                    {theme === "light" ? (
                      <Moon className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Sun className="h-4 w-4" aria-hidden="true" />
                    )}
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  {theme === "light" ? "Koyu görünüm" : "Açık görünüm"}
                </TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => setSoundEnabled((s) => !s)}
                    aria-label={soundEnabled ? "Sesi kapat" : "Sesi aç"}
                    aria-pressed={soundEnabled}
                  >
                    {soundEnabled ? (
                      <Volume2 className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <VolumeX className="h-4 w-4" aria-hidden="true" />
                    )}
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  {soundEnabled ? "Ses açık" : "Ses kapalı"}
                </TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => setHelpOpen(true)}
                    aria-label="Nasıl oynanır"
                  >
                    <CircleHelp className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Nasıl oynanır</TooltipContent>
              </Tooltip>

              {activePage !== "home" && (
                <div
                  aria-label={`Toplam skor ${formatNumberTR(headerScore)} puan`}
                  className="flex h-9 items-center gap-1.5 rounded-full bg-foreground px-4 text-background shadow-xs"
                >
                  <Trophy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span className="font-mono-num text-sm font-semibold">
                    {formatNumberTR(headerScore)}
                  </span>
                  <span className="hidden sm:inline text-xs opacity-75">puan</span>
                </div>
              )}
            </div>
          </div>

          {/* World Premier Leagues Bar (shown inside Arma Bilmece) */}
          {activePage === "logo-quiz" && (
            <nav
              aria-label="Lig seçimi"
              className="mx-auto w-full max-w-[1160px] overflow-x-auto px-4 pb-2.5 sm:px-6 [mask-image:linear-gradient(to_right,black_93%,transparent)]"
            >
              <div className="flex items-center gap-1.5 w-max pr-8">
                {LEAGUE_FILTERS.map((item) => {
                  const active = pool === item.key;
                  const count =
                    item.key === "all"
                      ? CLUBS.length
                      : CLUBS.filter((c) => c.leagueKey === item.key).length;
                  if (count === 0) return null;
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => startFreshClubSession(item.key, mode)}
                      aria-pressed={active}
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-all duration-200 cursor-pointer whitespace-nowrap",
                        active
                          ? "bg-foreground text-background shadow-xs"
                          : "text-muted-foreground hover:bg-surface-well hover:text-foreground",
                      )}
                    >
                      <span>{item.label}</span>
                      <span
                        className={cn(
                          "font-mono-num text-[11px]",
                          active ? "opacity-75" : "opacity-60",
                        )}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </nav>
          )}
        </header>

        {/* Active View */}
        <main id="main-content" tabIndex={-1} className="flex flex-1 flex-col outline-none">
          {activePage === "home" && (
            <HomePage
              clubBestScore={clubBestScore}
              playerBestScore={playerBestScore}
              careerBestScore={careerBestScore}
              commonBestStreak={commonBestStreak}
              onSelectGame={(game) => {
                setActivePage(game);
                window.scrollTo({ top: 0 });
              }}
            />
          )}

          {activePage === "logo-quiz" && (
            <div className="mx-auto flex w-full max-w-[1160px] flex-1 flex-col gap-5 px-4 py-6 sm:px-6 sm:py-7">
              <RoundRail
                mode={clubSession.mode}
                currentRoundIndex={clubSession.roundIndex}
                history={clubSession.history}
                streak={clubSession.streak}
              />

              <div className="grid flex-1 grid-cols-1 gap-5 lg:grid-cols-12 lg:items-stretch">
                {/* LEFT 5 COLUMNS: Crest Studio Card with Piksel / Zoom-Out */}
                <section
                  aria-label="Arma görüntüleme alanı"
                  className="lg:col-span-5 flex flex-col"
                >
                  <OpticalCrestVault
                    mediaKey={targetClub.id}
                    imagePath={targetClub.logoPath}
                    zoomImagePath={targetClub.zoomLogoPath}
                    revealedLabel={`${targetClub.name} orijinal kulüp arması`}
                    mediaType="logo"
                    revealMode={revealMode}
                    onRevealModeChange={setRevealMode}
                    isDarkTheme={theme === "dark"}
                    attemptsUsed={clubMetrics.attemptsUsed}
                    focusLevel={clubMetrics.focusLevel}
                    roundStatus={clubSession.roundStatus}
                    roundNumber={clubSession.roundIndex + 1}
                    totalRounds={clubSession.mode === "classic" ? TOTAL_ROUNDS : null}
                    pointsAwarded={clubSession.roundPoints}
                    canRevealHint={clubMetrics.canRevealHint}
                    nextPointsIfHint={getPotentialPoints(clubMetrics.attemptsUsed + 1)}
                    onRevealHint={handleRevealHint}
                    onSkipRound={handleSkipRound}
                  />
                </section>

                {/* RIGHT 7 COLUMNS: Search / Reveal Card + Guess Table */}
                <section
                  aria-label="Tahmin paneli ve ipuçları"
                  className="lg:col-span-7 flex flex-col gap-5"
                >
                  {!clubMetrics.isRevealed ? (
                    <Card className="p-4 sm:p-5">
                      <ClubCombobox
                        clubs={poolClubs}
                        guessedIds={guessedIds}
                        disabled={false}
                        onSubmitClub={handleGuessClub}
                      />
                    </Card>
                  ) : (
                    <Card
                      className={cn(
                        "p-6 animate-row-enter",
                        clubSession.roundStatus === "won" && "ring-2 ring-status-exact/35",
                        clubSession.roundStatus === "lost" && "ring-2 ring-status-fail/30",
                      )}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                        <div className="space-y-2 min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            {clubSession.roundStatus === "won" ? (
                              <Badge variant="exact" className="font-mono-num">
                                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                                Doğru · +{clubSession.roundPoints} puan
                              </Badge>
                            ) : clubSession.roundStatus === "skipped" ? (
                              <Badge variant="secondary">
                                <SkipForward className="h-3.5 w-3.5" aria-hidden="true" />
                                Pas geçildi
                              </Badge>
                            ) : (
                              <Badge variant="miss">
                                <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                                Hak doldu
                              </Badge>
                            )}
                            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                              <CountryFlag code={targetClub.countryCode} className="h-3.5 w-5" />
                              {targetClub.country} · {targetClub.league}
                            </span>
                          </div>

                          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-foreground leading-tight">
                            {targetClub.name}
                          </h2>

                          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                            <span className="inline-flex items-center gap-1">
                              <MapPin className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                              {targetClub.stadium}, {targetClub.city}
                            </span>
                            <span className="font-mono-num">
                              Kuruluş{" "}
                              <strong className="text-foreground">{targetClub.founded}</strong>
                            </span>
                            <span className="font-mono-num">
                              Kapasite{" "}
                              <strong className="text-foreground">
                                {formatNumberTR(targetClub.capacity)}
                              </strong>
                            </span>
                          </p>
                        </div>

                        <Button
                          type="button"
                          size="lg"
                          onClick={handleNextClubRound}
                          className="h-12 px-7 shrink-0"
                        >
                          {clubMetrics.isFinalClassicRound ? (
                            <>
                              <Sparkles className="h-4 w-4" aria-hidden="true" />
                              <span>Skor Kartını Gör</span>
                            </>
                          ) : (
                            <>
                              <span>Sonraki Logo</span>
                              <ArrowRight className="h-4 w-4" aria-hidden="true" />
                            </>
                          )}
                        </Button>
                      </div>
                    </Card>
                  )}

                  <DeductionTable guesses={clubSession.guesses} hintsUsed={clubSession.hintsUsed} />
                </section>
              </div>

              {/* Quiz Footer Strip */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-xs text-muted-foreground border-t border-border/70">
                <div className="flex flex-wrap items-center gap-5">
                  <span>
                    En yüksek skor{" "}
                    <strong className="font-mono-num text-foreground">
                      {formatNumberTR(clubBestScore)}
                    </strong>
                  </span>
                  <span>
                    En iyi seri{" "}
                    <strong className="font-mono-num text-foreground">{clubBestStreak}</strong>
                  </span>
                  <span className="hidden sm:inline">
                    Aktif havuz{" "}
                    <strong className="font-mono-num text-foreground">
                      {poolClubs.length} kulüp
                    </strong>
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {clubSession.mode === "classic" && clubSession.history.length === TOTAL_ROUNDS && (
                    <Button
                      type="button"
                      variant="secondary"
                      size="sm"
                      onClick={() => setSummaryOpen(true)}
                      className="h-8 text-xs"
                    >
                      <Trophy className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                      Skor Kartı
                    </Button>
                  )}
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => startFreshClubSession(pool, mode)}
                    className="h-8 text-xs"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    Yeniden Başlat
                  </Button>
                </div>
              </div>
            </div>
          )}

          {activePage === "player-quiz" && (
            <PlayerQuizView
              key={mode}
              mode={mode}
              revealMode={revealMode}
              onRevealModeChange={setRevealMode}
              isDarkTheme={theme === "dark"}
              soundEnabled={soundEnabled}
              bestScore={playerBestScore}
              bestStreak={playerBestStreak}
              onBestScoreUpdate={handlePlayerBestScore}
              onBestStreakUpdate={handlePlayerBestStreak}
              onScoreChange={setPlayerLiveScore}
              onAnnounce={setAnnouncement}
            />
          )}

          {activePage === "career-chain" && (
            <CareerChainView
              key={`career-${mode}`}
              mode={mode}
              soundEnabled={soundEnabled}
              bestScore={careerBestScore}
              bestStreak={careerBestStreak}
              onBestScoreUpdate={handleCareerBestScore}
              onBestStreakUpdate={handleCareerBestStreak}
              onScoreChange={setCareerLiveScore}
              onAnnounce={setAnnouncement}
            />
          )}

          {activePage === "common-player" && (
            <CommonPlayerView
              soundEnabled={soundEnabled}
              bestStreak={commonBestStreak}
              bestScore={commonBestScore}
              onBestStreakUpdate={handleCommonBestStreak}
              onBestScoreUpdate={handleCommonBestScore}
              onScoreChange={setCommonLiveScore}
              onStreakChange={setCommonLiveStreak}
              onAnnounce={setAnnouncement}
            />
          )}
        </main>

        {/* Minimal Global Footer on Home */}
        {activePage === "home" && (
          <footer className="border-t border-border/70">
            <div className="mx-auto flex w-full max-w-[1160px] flex-wrap items-center justify-between gap-2 px-4 py-5 text-xs text-muted-foreground sm:px-6">
              <span>Arma · Tek Kişilik Futbol Bilgi Oyunları</span>
              <span>
                {CLUBS.length} kulüp arması · {Object.keys(POOL_LABELS).length - 1} lig kategorisi ·
                Piksel ve Zoom-Out modları
              </span>
            </div>
          </footer>
        )}

        <HowToPlayDialog open={helpOpen} onOpenChange={setHelpOpen} />
        <GameSummaryDialog
          open={summaryOpen}
          onOpenChange={setSummaryOpen}
          gameTitle="Arma Bilmece"
          history={clubSession.history}
          totalScore={clubSession.totalScore}
          bestScore={clubBestScore}
          maxStreak={clubSession.sessionMaxStreak}
          poolLabel={POOL_LABELS[pool]}
          onRestart={() => startFreshClubSession(pool, mode)}
        />
      </div>
    </TooltipProvider>
  );
}

export default App;
