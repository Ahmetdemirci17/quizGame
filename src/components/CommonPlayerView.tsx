import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Flame,
  RotateCcw,
  ShieldAlert,
  Shuffle,
  SkipForward,
  Sparkles,
  Trophy,
  Users,
  X,
  XCircle,
} from "lucide-react";
import type { Club } from "@/data/clubs";
import type { CareerPlayer } from "@/data/careers";
import { TOP_100_CLUB_IDS } from "@/data/topClubs";
import { CAREER_PLAYERS } from "@/lib/careerGame";
import {
  DEFAULT_COMMON_PLAYER_INDEX,
  evaluateCommonPlayerGuess,
  findCommonPlayers,
  formatStopsYears,
  getRarityTier,
  makePairKey,
  pickBotClub,
  PLAYABLE_COMMON_CLUBS,
  type CommonGuessResult,
  type CommonPlayerMatch,
} from "@/lib/commonPlayerGame";
import { formatNumberTR } from "@/lib/geo";
import { playSound } from "@/lib/sound";
import { ClubCombobox } from "@/components/ClubCombobox";
import { CountryFlag } from "@/components/CountryFlag";
import { PlayerAvatar } from "@/components/PlayerAvatar";
import { PlayerCombobox } from "@/components/PlayerCombobox";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface CommonPlayerViewProps {
  soundEnabled: boolean;
  bestStreak: number;
  bestScore: number;
  onBestStreakUpdate: (streak: number) => void;
  onBestScoreUpdate: (score: number) => void;
  onScoreChange: (score: number) => void;
  onStreakChange: (streak: number) => void;
  onAnnounce: (msg: string) => void;
}

type CommonPhase = "pick-club" | "bot-picking" | "guessing" | "resolved";

interface CommonHistoryEntry {
  id: string;
  clubA: Club;
  clubB: Club;
  outcome: "won" | "lost" | "skipped";
  guessedPlayerName?: string;
  points: number;
  validCount: number;
}

const QUICK_PICK_CLUB_IDS = [
  "galatasaray",
  "fenerbahce",
  "besiktas",
  "real-madrid",
  "barcelona",
  "chelsea",
  "arsenal",
  "manchester-united",
  "juventus",
  "inter",
  "bayern-munich",
  "psg",
] as const;

const EMPTY_SET = new Set<string>();

export function CommonPlayerView({
  soundEnabled,
  bestStreak,
  bestScore,
  onBestStreakUpdate,
  onBestScoreUpdate,
  onScoreChange,
  onStreakChange,
  onAnnounce,
}: CommonPlayerViewProps) {
  const [phase, setPhase] = useState<CommonPhase>("pick-club");
  const [userClub, setUserClub] = useState<Club | null>(null);
  const [botClub, setBotClub] = useState<Club | null>(null);
  const [botPreviewClub, setBotPreviewClub] = useState<Club | null>(null);

  const [streak, setStreak] = useState(0);
  const [sessionScore, setSessionScore] = useState(0);
  const [history, setHistory] = useState<CommonHistoryEntry[]>([]);
  const [recentPairs, setRecentPairs] = useState<Set<string>>(() => new Set());

  const [lastResult, setLastResult] = useState<CommonGuessResult | null>(null);
  const [lastSkipped, setLastSkipped] = useState(false);
  const [endedStreakSnapshot, setEndedStreakSnapshot] = useState(0);

  const botTimersRef = useRef<number[]>([]);

  const clearBotTimers = useCallback(() => {
    for (const id of botTimersRef.current) {
      window.clearTimeout(id);
    }
    botTimersRef.current = [];
  }, []);

  useEffect(() => {
    return () => clearBotTimers();
  }, [clearBotTimers]);

  useEffect(() => {
    onScoreChange(sessionScore);
  }, [sessionScore, onScoreChange]);

  useEffect(() => {
    onStreakChange(streak);
  }, [streak, onStreakChange]);

  const quickPickClubs = useMemo(
    () =>
      QUICK_PICK_CLUB_IDS.map((id) => DEFAULT_COMMON_PLAYER_INDEX.clubById.get(id)).filter(
        (club): club is Club => Boolean(club),
      ),
    [],
  );

  const activeValidPlayers = useMemo<readonly CommonPlayerMatch[]>(() => {
    if (!userClub || !botClub) return [];
    return findCommonPlayers(userClub.id, botClub.id);
  }, [userClub, botClub]);

  const activeRarity = useMemo(
    () => getRarityTier(activeValidPlayers.length),
    [activeValidPlayers.length],
  );

  const startMatchupWithClub = useCallback(
    (chosenClub: Club, pairsSet: ReadonlySet<string>) => {
      clearBotTimers();
      const pickedBot = pickBotClub(chosenClub.id, pairsSet);
      if (!pickedBot) return;

      setUserClub(chosenClub);
      setBotClub(null);
      setLastResult(null);
      setLastSkipped(false);
      setEndedStreakSnapshot(0);

      const prefersReducedMotion =
        typeof window !== "undefined" &&
        window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

      const finalizeLockIn = () => {
        setBotClub(pickedBot);
        setBotPreviewClub(null);
        setPhase("guessing");
        setRecentPairs((prev) => {
          const next = new Set(prev);
          next.add(makePairKey(chosenClub.id, pickedBot.id));
          return next;
        });
        playSound("hint", soundEnabled);
        const count = findCommonPlayers(chosenClub.id, pickedBot.id).length;
        onAnnounce(
          `Eşleşme hazır: ${chosenClub.name} ve ${pickedBot.name}. Havuzda ${count} ortak futbolcu var. Tek tahmin hakkın bulunuyor.`,
        );
      };

      if (prefersReducedMotion) {
        finalizeLockIn();
        return;
      }

      setPhase("bot-picking");
      const partnerIds = DEFAULT_COMMON_PLAYER_INDEX.partnerIdsByClubId.get(chosenClub.id) ?? [];
      const previewSteps = partnerIds
        .slice(0, 6)
        .map((id) => DEFAULT_COMMON_PLAYER_INDEX.clubById.get(id))
        .filter((club): club is Club => Boolean(club));

      const frames = [previewSteps[0], previewSteps[1], previewSteps[2]].filter(
        (club): club is Club => Boolean(club),
      );

      frames.forEach((club, idx) => {
        const timer = window.setTimeout(() => {
          setBotPreviewClub(club);
        }, idx * 115);
        botTimersRef.current.push(timer);
      });

      const doneTimer = window.setTimeout(finalizeLockIn, Math.max(260, frames.length * 120 + 60));
      botTimersRef.current.push(doneTimer);
    },
    [clearBotTimers, onAnnounce, soundEnabled],
  );

  const handleSelectUserClub = useCallback(
    (club: Club) => {
      startMatchupWithClub(club, recentPairs);
    },
    [recentPairs, startMatchupWithClub],
  );

  const handleRandomUserClub = useCallback(() => {
    const topClubs = TOP_100_CLUB_IDS.map((id) =>
      DEFAULT_COMMON_PLAYER_INDEX.clubById.get(id),
    ).filter((club): club is Club => Boolean(club));
    const pool = topClubs.length > 0 ? topClubs : PLAYABLE_COMMON_CLUBS;
    const chosen = pool[Math.floor(Math.random() * pool.length)];
    if (chosen) {
      startMatchupWithClub(chosen, recentPairs);
    }
  }, [recentPairs, startMatchupWithClub]);

  const handleSubmitGuess = useCallback(
    (player: CareerPlayer) => {
      if (phase !== "guessing" || !userClub || !botClub) return;

      const result = evaluateCommonPlayerGuess(player, userClub.id, botClub.id, streak);
      setLastResult(result);
      setLastSkipped(false);
      setPhase("resolved");

      if (result.isCorrect) {
        const nextScore = sessionScore + result.points;
        setStreak(result.nextStreak);
        setSessionScore(nextScore);
        setEndedStreakSnapshot(0);
        playSound("win", soundEnabled);

        if (result.nextStreak > bestStreak) onBestStreakUpdate(result.nextStreak);
        if (nextScore > bestScore) onBestScoreUpdate(nextScore);

        setHistory((prev) => [
          {
            id: `${Date.now()}-${player.id}`,
            clubA: userClub,
            clubB: botClub,
            outcome: "won",
            guessedPlayerName: player.name,
            points: result.points,
            validCount: result.validPlayers.length,
          },
          ...prev,
        ]);

        onAnnounce(
          `Doğru! ${player.name} hem ${userClub.name} hem ${botClub.name} forması giydi. +${result.points} puan, aktif seri ${result.nextStreak}.`,
        );
      } else {
        setEndedStreakSnapshot(streak);
        setStreak(0);
        playSound("fail", soundEnabled);

        setHistory((prev) => [
          {
            id: `${Date.now()}-${player.id}`,
            clubA: userClub,
            clubB: botClub,
            outcome: "lost",
            guessedPlayerName: player.name,
            points: 0,
            validCount: result.validPlayers.length,
          },
          ...prev,
        ]);

        onAnnounce(
          `Yanlış tahmin! ${player.name} bu iki takımda birlikte oynamadı. Seri sıfırlandı.`,
        );
      }
    },
    [
      bestScore,
      bestStreak,
      botClub,
      onAnnounce,
      onBestScoreUpdate,
      onBestStreakUpdate,
      phase,
      sessionScore,
      soundEnabled,
      streak,
      userClub,
    ],
  );

  const handleSkipRound = useCallback(() => {
    if (phase !== "guessing" || !userClub || !botClub) return;
    setEndedStreakSnapshot(streak);
    setStreak(0);
    setLastResult(null);
    setLastSkipped(true);
    setPhase("resolved");
    playSound("fail", soundEnabled);

    setHistory((prev) => [
      {
        id: `${Date.now()}-skip`,
        clubA: userClub,
        clubB: botClub,
        outcome: "skipped",
        points: 0,
        validCount: activeValidPlayers.length,
      },
      ...prev,
    ]);

    onAnnounce(
      `Tur pas geçildi. ${userClub.name} ve ${botClub.name} için ${activeValidPlayers.length} geçerli ortak oyuncu gösteriliyor.`,
    );
  }, [activeValidPlayers.length, botClub, onAnnounce, phase, soundEnabled, streak, userClub]);

  const handlePickNewClub = useCallback(() => {
    clearBotTimers();
    setPhase("pick-club");
    setUserClub(null);
    setBotClub(null);
    setBotPreviewClub(null);
    setLastResult(null);
    setLastSkipped(false);
    setEndedStreakSnapshot(0);
  }, [clearBotTimers]);

  const handleRematchSameClub = useCallback(() => {
    if (!userClub) return;
    startMatchupWithClub(userClub, recentPairs);
  }, [recentPairs, startMatchupWithClub, userClub]);

  const handleResetSession = useCallback(() => {
    clearBotTimers();
    setPhase("pick-club");
    setUserClub(null);
    setBotClub(null);
    setBotPreviewClub(null);
    setStreak(0);
    setSessionScore(0);
    setHistory([]);
    setRecentPairs(new Set());
    setLastResult(null);
    setLastSkipped(false);
    setEndedStreakSnapshot(0);
    onAnnounce("Ortak Oyuncu oturumu sıfırlandı.");
  }, [clearBotTimers, onAnnounce]);

  const solvedCount = useMemo(
    () => history.filter((item) => item.outcome === "won").length,
    [history],
  );

  const displayedBotClub = phase === "bot-picking" ? botPreviewClub : botClub;
  const resolvedListToDisplay = lastResult?.isCorrect
    ? lastResult.otherValidPlayers
    : activeValidPlayers;

  const missExplanation = useMemo(() => {
    if (!lastResult || lastResult.isCorrect || !userClub || !botClub) return "";
    if (lastResult.missReason === "only_a") {
      return `${lastResult.guess.name} yalnızca ${userClub.name} forması giydi, ${botClub.name} takımında A Takım düzeyinde oynamadı.`;
    }
    if (lastResult.missReason === "only_b") {
      return `${lastResult.guess.name} yalnızca ${botClub.name} forması giydi, ${userClub.name} takımında A Takım düzeyinde oynamadı.`;
    }
    return `${lastResult.guess.name} bu iki takımda da A Takım forması giymedi.`;
  }, [botClub, lastResult, userClub]);

  return (
    <div className="mx-auto flex w-full max-w-[1160px] flex-1 flex-col gap-5 px-4 py-6 sm:px-6 sm:py-7">
      {/* Top Hardcore Streak & Session Telemetry Bar */}
      <Card className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5">
        <div className="flex flex-wrap items-center gap-3 sm:gap-5">
          <div className="flex items-center gap-2">
            <div
              className={cn(
                "flex h-9 w-9 items-center justify-center rounded-2xl transition-colors",
                streak > 0
                  ? "bg-status-exact-bg text-status-exact"
                  : "bg-surface-well text-muted-foreground",
              )}
            >
              <Flame className="h-4.5 w-4.5" aria-hidden="true" />
            </div>
            <div className="leading-tight">
              <p className="text-[11px] font-medium text-muted-foreground">Aktif Seri</p>
              <p className="font-mono-num text-lg font-bold text-foreground">{streak}</p>
            </div>
          </div>

          <div className="h-7 w-px bg-border/80 hidden sm:block" aria-hidden="true" />

          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-surface-well text-primary">
              <Trophy className="h-4 w-4" aria-hidden="true" />
            </div>
            <div className="leading-tight">
              <p className="text-[11px] font-medium text-muted-foreground">En İyi Seri</p>
              <p className="font-mono-num text-lg font-bold text-foreground">{bestStreak}</p>
            </div>
          </div>

          <div className="h-7 w-px bg-border/80 hidden sm:block" aria-hidden="true" />

          <div className="leading-tight">
            <p className="text-[11px] font-medium text-muted-foreground">İsabet</p>
            <p className="font-mono-num text-sm font-semibold text-foreground">
              {solvedCount} / {history.length} tur
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="accent" className="gap-1.5">
            <Bot className="h-3.5 w-3.5" aria-hidden="true" />
            Bot Eşleşmesi
          </Badge>
          <Badge variant="miss" className="gap-1.5 border-status-fail-border bg-status-fail-bg text-status-fail">
            <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
            Hardcore · Tek Hak
          </Badge>
        </div>
      </Card>

      {/* Main 12-Column Apple Split Stage */}
      <div className="grid flex-1 grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        {/* LEFT 5 COLUMNS: Two-Club Matchup Stage */}
        <section aria-label="İki takım eşleşme sahnesi" className="lg:col-span-5 flex flex-col">
          <Card className="flex flex-col justify-between gap-5 p-6 sm:p-7">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-muted-foreground">Ortak Oyuncu Sahnesi</p>
                <h2 className="mt-0.5 font-display text-xl font-bold tracking-tight text-foreground">
                  {phase === "pick-club"
                    ? "Takımını Seç"
                    : phase === "bot-picking"
                      ? "Bot Rakip Seçiyor..."
                      : phase === "guessing"
                        ? "Ortak Oyuncuyu Bul"
                        : lastResult?.isCorrect
                          ? "Doğru Eşleşme"
                          : lastSkipped
                            ? "Tur Pas Geçildi"
                            : "Hak Doldu"}
                </h2>
              </div>

              {userClub && botClub && (
                <Badge
                  variant={
                    activeRarity.label === "Ender"
                      ? "accent"
                      : activeRarity.label === "Zor"
                        ? "close"
                        : "secondary"
                  }
                  className="font-mono-num shrink-0"
                >
                  {activeRarity.label} · {activeValidPlayers.length} ortak
                </Badge>
              )}
            </div>

            {/* Dual Club Pedestals with Center Intersection Medallion */}
            <div className="relative grid grid-cols-2 gap-3.5">
              {/* Club A: User's Club */}
              <div
                className={cn(
                  "flex flex-col items-center justify-center rounded-3xl p-4 sm:p-5 text-center transition-all min-h-[192px]",
                  userClub
                    ? "bg-surface-well/95 ring-1 ring-border"
                    : "border-2 border-dashed border-border bg-surface-well/45",
                )}
              >
                <span className="mb-3 rounded-full bg-card px-2.5 py-0.5 text-[11px] font-semibold text-primary shadow-xs">
                  Senin Takımın
                </span>

                {userClub ? (
                  <>
                    <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-card p-3 shadow-xs">
                      <img
                        src={userClub.logoPath}
                        alt={`${userClub.name} arması`}
                        width={56}
                        height={56}
                        className="h-14 w-14 object-contain"
                      />
                    </div>
                    <p className="mt-3 line-clamp-2 font-display text-sm font-bold leading-snug text-foreground">
                      {userClub.name}
                    </p>
                    <p className="mt-1 inline-flex items-center gap-1.5 text-[11px] text-muted-foreground">
                      <CountryFlag code={userClub.countryCode} className="h-3 w-4.5" />
                      <span className="truncate max-w-[115px]">{userClub.league}</span>
                    </p>
                  </>
                ) : (
                  <div className="flex flex-col items-center gap-2 py-4 text-muted-foreground">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-card/80 shadow-xs">
                      <Users className="h-6 w-6 opacity-60" aria-hidden="true" />
                    </div>
                    <p className="text-xs font-medium">Sağdan bir kulüp seç</p>
                  </div>
                )}
              </div>

              {/* Center Intersection Connector */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 z-10 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-card text-foreground shadow-md ring-1 ring-border"
              >
                <X className="h-4 w-4 text-primary stroke-[2.5]" />
              </div>

              {/* Club B: Bot's Random Club */}
              <div
                className={cn(
                  "flex flex-col items-center justify-center rounded-3xl p-4 sm:p-5 text-center transition-all min-h-[192px]",
                  displayedBotClub
                    ? "bg-surface-well/95 ring-1 ring-primary/25"
                    : "border-2 border-dashed border-border bg-surface-well/45",
                )}
              >
                <span className="mb-3 inline-flex items-center gap-1 rounded-full bg-card px-2.5 py-0.5 text-[11px] font-semibold text-foreground shadow-xs">
                  <Bot className="h-3 w-3 text-primary" aria-hidden="true" />
                  Bot&apos;un Takımı
                </span>

                {displayedBotClub ? (
                  <>
                    <div
                      className={cn(
                        "flex h-20 w-20 items-center justify-center rounded-2xl bg-card p-3 shadow-xs transition-transform duration-200",
                        phase === "bot-picking" && "scale-95 opacity-80",
                      )}
                    >
                      <img
                        src={displayedBotClub.logoPath}
                        alt={`${displayedBotClub.name} arması`}
                        width={56}
                        height={56}
                        className="h-14 w-14 object-contain"
                      />
                    </div>
                    <p className="mt-3 line-clamp-2 font-display text-sm font-bold leading-snug text-foreground">
                      {displayedBotClub.name}
                    </p>
                    <p className="mt-1 inline-flex items-center gap-1.5 text-[11px] text-muted-foreground">
                      <CountryFlag code={displayedBotClub.countryCode} className="h-3 w-4.5" />
                      <span className="truncate max-w-[115px]">{displayedBotClub.league}</span>
                    </p>
                  </>
                ) : (
                  <div className="flex flex-col items-center gap-2 py-4 text-muted-foreground">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-card/80 shadow-xs">
                      <Bot className="h-6 w-6 opacity-60" aria-hidden="true" />
                    </div>
                    <p className="text-xs font-medium">Rastgele eşleşecek</p>
                  </div>
                )}
              </div>
            </div>

            {/* Potential Score / Stakes Info */}
            {phase === "guessing" && userClub && botClub && (
              <div className="space-y-3">
                <div className="flex items-center justify-between rounded-2xl bg-surface-well px-4 py-3 text-xs">
                  <span className="text-muted-foreground">Doğru tahmin ödülü</span>
                  <span className="font-mono-num font-bold text-foreground">
                    +{100 + activeRarity.bonus + Math.min(streak, 10) * 25} puan
                  </span>
                </div>

                <Button
                  type="button"
                  variant="outline"
                  onClick={handleSkipRound}
                  className="h-11 w-full rounded-full text-xs font-semibold"
                >
                  <SkipForward className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Pas Geç (Cevapları Gör)</span>
                </Button>
              </div>
            )}

            {phase === "pick-club" && (
              <p className="rounded-2xl bg-surface-well/80 px-4 py-3 text-xs leading-relaxed text-muted-foreground">
                Bot yalnızca seçtiğin takımla veri tabanında{" "}
                <strong className="text-foreground">en az 1 ortak A Takım oyuncusu</strong> bulunan
                bir rakip kulüp verir. Tek hakta bilirsen serin büyür!
              </p>
            )}
          </Card>
        </section>

        {/* RIGHT 7 COLUMNS: Team Picker / Hardcore Guess / Results & Common Players */}
        <section
          aria-label="Takım seçimi ve ortak oyuncu tahmini"
          className="lg:col-span-7 flex flex-col gap-5"
        >
          {/* PHASE 1: PICK TEAM A */}
          {phase === "pick-club" && (
            <Card className="p-5 sm:p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-display text-lg font-bold tracking-tight text-foreground">
                    1. Takımı Seç
                  </h3>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    Top 100 ve bağlantılı {PLAYABLE_COMMON_CLUBS.length} kulüp arasından ara veya
                    hızlı seçim yap.
                  </p>
                </div>

                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={handleRandomUserClub}
                  className="h-9 rounded-full px-4 text-xs"
                >
                  <Shuffle className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  <span>Rastgele Takımım</span>
                </Button>
              </div>

              <ClubCombobox
                clubs={PLAYABLE_COMMON_CLUBS}
                guessedIds={EMPTY_SET}
                disabled={false}
                showCrest={true}
                label="Kendi takımını ara ve seç"
                placeholder="Kulüp ara (ör. Galatasaray, Real Madrid, Chelsea, Inter)..."
                submitLabel="Takımı Seç"
                onSubmitClub={handleSelectUserClub}
              />

              {/* Quick Popular Top Clubs Strip */}
              <div className="space-y-2">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Popüler Hızlı Seçim
                </p>
                <div className="flex flex-wrap gap-2">
                  {quickPickClubs.map((club) => (
                    <button
                      key={club.id}
                      type="button"
                      onClick={() => handleSelectUserClub(club)}
                      className="inline-flex min-h-9 items-center gap-2 rounded-full border border-border/80 bg-surface-well/70 px-3 py-1.5 text-xs font-medium text-foreground transition-all hover:bg-card hover:shadow-xs cursor-pointer"
                    >
                      <img
                        src={club.logoPath}
                        alt=""
                        width={16}
                        height={16}
                        className="h-4 w-4 object-contain"
                      />
                      <span>{club.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </Card>
          )}

          {/* PHASE 2: BOT PICKING */}
          {phase === "bot-picking" && (
            <Card className="p-8 text-center space-y-3 animate-row-enter">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <Bot className="h-6 w-6 animate-pulse" aria-hidden="true" />
              </div>
              <h3 className="font-display text-lg font-bold text-foreground">
                Bot ortak oyunculu rakip kulübü seçiyor...
              </h3>
              <p className="text-xs text-muted-foreground">
                {userClub?.name} ile en az 1 ortak futbolcusu bulunan kulüpler taranıyor.
              </p>
            </Card>
          )}

          {/* PHASE 3: GUESSING (HARDCORE 1 ATTEMPT) */}
          {phase === "guessing" && userClub && botClub && (
            <Card className="p-5 sm:p-6 space-y-4 animate-row-enter">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="font-display text-lg font-bold tracking-tight text-foreground">
                    İki Takımda da Oynayan Futbolcuyu Yaz
                  </h3>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    Hem <strong className="text-foreground">{userClub.name}</strong> hem de{" "}
                    <strong className="text-foreground">{botClub.name}</strong> A Takım forması
                    giymiş bir futbolcu seç.
                  </p>
                </div>
                <Badge variant="secondary" className="font-mono-num text-[11px]">
                  1 / 1 hak
                </Badge>
              </div>

              <PlayerCombobox
                players={CAREER_PLAYERS}
                guessedIds={EMPTY_SET}
                disabled={false}
                hideClubInfo={true}
                label="Ortak futbolcu ara ve tahmin et"
                placeholder="Futbolcu ara (ör. Sneijder, Drogba, Zidane, Cristiano Ronaldo)..."
                submitLabel="Tahmini Kilitle"
                onSubmitPlayer={handleSubmitGuess}
              />

              <p className="text-[11px] text-muted-foreground">
                İpucu gizliliği aktif: listede kulüp isimleri gösterilmez. Havuzda bu eşleşme için{" "}
                <strong className="font-mono-num text-foreground">
                  {activeValidPlayers.length} geçerli futbolcu
                </strong>{" "}
                kayıtlı.
              </p>
            </Card>
          )}

          {/* PHASE 4: RESOLVED (WIN / LOSS / SKIP + ALL COMMON PLAYERS) */}
          {phase === "resolved" && userClub && botClub && (
            <>
              <Card
                className={cn(
                  "p-6 space-y-5 animate-row-enter",
                  lastResult?.isCorrect && "ring-2 ring-status-exact/35",
                  lastResult && !lastResult.isCorrect && "ring-2 ring-status-fail/30",
                )}
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="space-y-2 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      {lastResult?.isCorrect ? (
                        <Badge variant="exact" className="font-mono-num">
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          Doğru · +{lastResult.points} puan · Seri {lastResult.nextStreak}
                        </Badge>
                      ) : lastSkipped ? (
                        <Badge variant="secondary">
                          <SkipForward className="h-3.5 w-3.5" aria-hidden="true" />
                          Pas geçildi · Seri sıfırlandı
                        </Badge>
                      ) : (
                        <Badge variant="miss" className="border-status-fail-border bg-status-fail-bg text-status-fail">
                          <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          Yanlış tahmin ·{" "}
                          {endedStreakSnapshot > 0
                            ? `${endedStreakSnapshot}'lik seri sona erdi`
                            : "Seri sıfırlandı"}
                        </Badge>
                      )}
                    </div>

                    {lastResult ? (
                      <div className="flex items-center gap-3 pt-1">
                        <PlayerAvatar
                          name={lastResult.guess.name}
                          photoPath={lastResult.guess.photoPath}
                          size="lg"
                          className="ring-2 ring-surface-well"
                        />
                        <div className="min-w-0">
                          <h3 className="font-display text-2xl font-bold tracking-tight text-foreground leading-tight truncate">
                            {lastResult.guess.name}
                          </h3>
                          <p className="mt-0.5 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                            <CountryFlag
                              code={lastResult.guess.countryCode}
                              className="h-3.5 w-5"
                            />
                            <span>
                              {lastResult.guess.country} · {lastResult.guess.position}
                            </span>
                            {lastResult.guess.isRetired && <span>· Efsane</span>}
                          </p>
                        </div>
                      </div>
                    ) : (
                      <h3 className="font-display text-xl font-bold tracking-tight text-foreground pt-1">
                        {userClub.name} × {botClub.name} Ortak Oyuncuları
                      </h3>
                    )}
                  </div>
                </div>

                {/* Proof pills on Win, or Diagnostic explanation on Miss */}
                {lastResult?.isCorrect ? (
                  <div className="space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <div className="flex items-center gap-2.5 rounded-2xl border border-status-exact-border bg-status-exact-bg/60 px-3.5 py-2.5">
                        <img
                          src={userClub.logoPath}
                          alt=""
                          width={24}
                          height={24}
                          className="h-6 w-6 shrink-0 object-contain"
                        />
                        <div className="min-w-0">
                          <p className="truncate text-xs font-semibold text-foreground">
                            {userClub.name}
                          </p>
                          <p className="font-mono-num text-[11px] text-status-exact font-medium">
                            {formatStopsYears(lastResult.guessStopsA)}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2.5 rounded-2xl border border-status-exact-border bg-status-exact-bg/60 px-3.5 py-2.5">
                        <img
                          src={botClub.logoPath}
                          alt=""
                          width={24}
                          height={24}
                          className="h-6 w-6 shrink-0 object-contain"
                        />
                        <div className="min-w-0">
                          <p className="truncate text-xs font-semibold text-foreground">
                            {botClub.name}
                          </p>
                          <p className="font-mono-num text-[11px] text-status-exact font-medium">
                            {formatStopsYears(lastResult.guessStopsB)}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 text-[11px] text-muted-foreground">
                      <span className="rounded-full bg-surface-well px-2.5 py-1 font-mono-num">
                        Taban +{lastResult.breakdown.base}
                      </span>
                      {lastResult.breakdown.rarityBonus > 0 && (
                        <span className="rounded-full bg-surface-well px-2.5 py-1 font-mono-num text-primary font-medium">
                          {lastResult.breakdown.rarityLabel} +{lastResult.breakdown.rarityBonus}
                        </span>
                      )}
                      {lastResult.breakdown.streakBonus > 0 && (
                        <span className="rounded-full bg-status-exact-bg px-2.5 py-1 font-mono-num text-status-exact font-medium">
                          Seri Bonusu +{lastResult.breakdown.streakBonus}
                        </span>
                      )}
                    </div>
                  </div>
                ) : lastResult && !lastResult.isCorrect ? (
                  <div className="space-y-2.5 rounded-2xl bg-surface-well p-4 text-xs">
                    <p className="font-medium text-foreground leading-relaxed">{missExplanation}</p>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-muted-foreground">Oynadığı kulüpler:</span>
                      {lastResult.guess.stops
                        .filter((s) => !s.youth)
                        .slice(0, 6)
                        .map((stop, idx) => (
                          <span
                            key={`${stop.clubName}-${idx}`}
                            className="rounded-full bg-card px-2.5 py-0.5 text-[11px] font-medium text-foreground shadow-xs"
                          >
                            {stop.clubName}
                          </span>
                        ))}
                    </div>
                  </div>
                ) : null}

                {/* Click-to-Continue Controls */}
                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <Button
                    type="button"
                    size="lg"
                    onClick={handlePickNewClub}
                    className="h-11 px-6"
                  >
                    <span>Yeni Takım Seç</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>

                  <Button
                    type="button"
                    variant="secondary"
                    size="lg"
                    onClick={handleRematchSameClub}
                    className="h-11 px-5"
                  >
                    <Shuffle className="h-4 w-4 text-primary" aria-hidden="true" />
                    <span>{userClub.name} ile Yeni Eşleşme</span>
                  </Button>
                </div>
              </Card>

              {/* All / Remaining Valid Common Players Showcase */}
              <Card className="p-5 sm:p-6 space-y-3.5 animate-row-enter">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-display text-sm font-bold text-foreground">
                    {lastResult?.isCorrect
                      ? resolvedListToDisplay.length > 0
                        ? `Diğer Geçerli Ortak Oyuncular (${resolvedListToDisplay.length})`
                        : "Eşsiz Tahmin!"
                      : `Geçerli Ortak Oyuncular (${resolvedListToDisplay.length})`}
                  </h4>
                  <span className="text-[11px] text-muted-foreground">
                    {userClub.name} ∩ {botClub.name}
                  </span>
                </div>

                {resolvedListToDisplay.length === 0 ? (
                  <div className="flex items-center gap-2.5 rounded-2xl bg-status-exact-bg/60 px-4 py-3 text-xs text-status-exact font-medium">
                    <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>
                      Veri tabanında bu eşleşmedeki tek ortak oyuncuyu tek seferde bildin!
                    </span>
                  </div>
                ) : (
                  <div className="grid max-h-72 grid-cols-1 sm:grid-cols-2 gap-2.5 overflow-y-auto pr-1">
                    {resolvedListToDisplay.map((match) => (
                      <div
                        key={match.player.id}
                        className="flex items-start gap-2.5 rounded-2xl bg-surface-well/85 p-3"
                      >
                        <PlayerAvatar
                          name={match.player.name}
                          photoPath={match.player.photoPath}
                          size="sm"
                          className="mt-0.5"
                        />
                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="flex items-center gap-1.5">
                            <CountryFlag
                              code={match.player.countryCode}
                              className="h-3 w-4.5 shrink-0"
                            />
                            <p className="truncate text-xs font-semibold text-foreground">
                              {match.player.name}
                            </p>
                          </div>
                          <p className="text-[11px] text-muted-foreground leading-snug">
                            <span className="font-medium text-foreground">{userClub.name}:</span>{" "}
                            <span className="font-mono-num">
                              {formatStopsYears(match.stopsA)}
                            </span>
                          </p>
                          <p className="text-[11px] text-muted-foreground leading-snug">
                            <span className="font-medium text-foreground">{botClub.name}:</span>{" "}
                            <span className="font-mono-num">
                              {formatStopsYears(match.stopsB)}
                            </span>
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </Card>
            </>
          )}

          {/* Session Round History */}
          {history.length > 0 && (
            <Card className="overflow-hidden">
              <div className="flex items-center justify-between border-b border-border px-5 py-3.5">
                <h4 className="font-display text-sm font-semibold text-foreground">
                  Oturum Geçmişi
                </h4>
                <span className="font-mono-num text-xs text-muted-foreground">
                  {history.length} eşleşme
                </span>
              </div>
              <ul className="divide-y divide-border/60 max-h-56 overflow-y-auto">
                {history.map((entry) => (
                  <li
                    key={entry.id}
                    className="flex items-center justify-between gap-3 px-5 py-2.5 text-xs"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="flex items-center gap-1 shrink-0">
                        <img
                          src={entry.clubA.logoPath}
                          alt=""
                          width={20}
                          height={20}
                          className="h-5 w-5 object-contain"
                        />
                        <span className="text-muted-foreground text-[10px]">×</span>
                        <img
                          src={entry.clubB.logoPath}
                          alt=""
                          width={20}
                          height={20}
                          className="h-5 w-5 object-contain"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-foreground">
                          {entry.clubA.name} × {entry.clubB.name}
                        </p>
                        <p className="truncate text-[11px] text-muted-foreground">
                          {entry.guessedPlayerName ?? "Pas geçildi"} · {entry.validCount} ortak
                        </p>
                      </div>
                    </div>

                    {entry.outcome === "won" ? (
                      <Badge variant="exact" className="font-mono-num shrink-0">
                        +{entry.points} p
                      </Badge>
                    ) : entry.outcome === "skipped" ? (
                      <Badge variant="secondary" className="shrink-0">
                        Pas
                      </Badge>
                    ) : (
                      <Badge variant="miss" className="shrink-0">
                        Yanlış
                      </Badge>
                    )}
                  </li>
                ))}
              </ul>
            </Card>
          )}
        </section>
      </div>

      {/* Mode Footer Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-xs text-muted-foreground border-t border-border/70">
        <div className="flex flex-wrap items-center gap-5">
          <span>
            En iyi seri{" "}
            <strong className="font-mono-num text-foreground">{bestStreak}</strong>
          </span>
          <span>
            En yüksek skor{" "}
            <strong className="font-mono-num text-foreground">
              {formatNumberTR(bestScore)}
            </strong>
          </span>
          <span className="hidden sm:inline">
            Havuz{" "}
            <strong className="font-mono-num text-foreground">
              {PLAYABLE_COMMON_CLUBS.length} kulüp · {CAREER_PLAYERS.length} futbolcu
            </strong>
          </span>
        </div>

        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={handleResetSession}
          className="h-8 text-xs"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Oturumu Sıfırla
        </Button>
      </div>
    </div>
  );
}
