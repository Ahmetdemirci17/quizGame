import { useCallback, useMemo, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  RotateCcw,
  SkipForward,
  Sparkles,
  Trophy,
  UserRound,
  XCircle,
} from "lucide-react";
import type { CareerPlayer } from "@/data/careers";
import { useQuizSession } from "@/hooks/useQuizSession";
import {
  CAREER_PLAYERS,
  filterCareerPlayers,
  type CareerPoolFilter,
} from "@/lib/careerGame";
import { formatNumberTR, shuffleClubs, TOTAL_ROUNDS } from "@/lib/geo";
import {
  evaluatePlayerGuess,
  getPlayerAge,
  type PlayerGuessEvaluation,
} from "@/lib/playerGame";
import type { GameMode } from "@/lib/quizSession";
import { CareerTimelineCard } from "@/components/CareerTimelineCard";
import { CountryFlag } from "@/components/CountryFlag";
import { GameSummaryDialog } from "@/components/GameSummaryDialog";
import { PlayerCombobox } from "@/components/PlayerCombobox";
import { PlayerDeductionTable } from "@/components/PlayerDeductionTable";
import { RoundRail } from "@/components/RoundRail";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface CareerChainViewProps {
  mode: GameMode;
  soundEnabled: boolean;
  bestScore: number;
  bestStreak: number;
  onBestScoreUpdate: (score: number) => void;
  onBestStreakUpdate: (streak: number) => void;
  onScoreChange: (score: number) => void;
  onAnnounce: (msg: string) => void;
}

const CAREER_POOL_FILTERS: ReadonlyArray<{
  key: CareerPoolFilter;
  label: string;
  summaryLabel: string;
}> = [
  { key: "all", label: "Tümü (Top 100)", summaryLabel: "Top 100 Kulüp · Tümü" },
  { key: "active", label: "Aktif Yıldızlar", summaryLabel: "Top 100 Kulüp · Aktif" },
  { key: "legends", label: "Efsaneler", summaryLabel: "Top 100 Kulüp · Efsaneler" },
  { key: "super_lig", label: "Süper Lig Bağlantılı", summaryLabel: "Süper Lig Bağlantılı" },
];

export function CareerChainView({
  mode,
  soundEnabled,
  bestScore,
  bestStreak,
  onBestScoreUpdate,
  onBestStreakUpdate,
  onScoreChange,
  onAnnounce,
}: CareerChainViewProps) {
  const [poolFilter, setPoolFilter] = useState<CareerPoolFilter>("all");

  const activePool = useMemo(() => filterCareerPlayers(poolFilter), [poolFilter]);

  const filterCounts = useMemo(
    () => ({
      all: CAREER_PLAYERS.length,
      active: filterCareerPlayers("active").length,
      legends: filterCareerPlayers("legends").length,
      super_lig: filterCareerPlayers("super_lig").length,
    }),
    [],
  );

  const {
    session,
    metrics,
    guessedIds,
    summaryOpen,
    setSummaryOpen,
    startFresh,
    submitGuess,
    skipRound,
    nextRound,
  } = useQuizSession<CareerPlayer, PlayerGuessEvaluation<CareerPlayer>>({
    initialDeck: shuffleClubs(CAREER_PLAYERS),
    initialMode: mode,
    soundEnabled,
    bestScore,
    bestStreak,
    getId: (p) => p.id,
    getEvalId: (ev) => ev.guess.id,
    evaluate: evaluatePlayerGuess,
    isCorrectEval: (ev) => ev.isCorrect,
    buildHistory: (target, roundIndex, outcome, attemptsUsed, points) => ({
      roundIndex,
      itemId: target.id,
      title: target.name,
      subtitle: target.isRetired
        ? `Emekli · ${target.position}`
        : `${target.club} · ${target.position}`,
      imagePath: target.photoPath,
      isPortrait: true,
      countryCode: target.countryCode,
      outcome,
      attemptsUsed,
      points,
    }),
    onScoreChange,
    onBestScoreUpdate,
    onBestStreakUpdate,
    onAnnounce,
  });

  const targetPlayer = metrics.target ?? activePool[0] ?? CAREER_PLAYERS[0];

  const handleSelectFilter = useCallback(
    (nextFilter: CareerPoolFilter) => {
      setPoolFilter(nextFilter);
      const nextPool = filterCareerPlayers(nextFilter);
      const label =
        CAREER_POOL_FILTERS.find((item) => item.key === nextFilter)?.label ?? "Tümü";
      startFresh(
        shuffleClubs(nextPool),
        mode,
        `Kariyer Zinciri havuzu değişti: ${label} (${nextPool.length} futbolcu).`,
      );
    },
    [mode, startFresh],
  );

  const handleRestart = useCallback(() => {
    startFresh(shuffleClubs(activePool), mode, "Yeni Kariyer Zinciri oyunu başladı.");
  }, [activePool, mode, startFresh]);

  const handleGuessPlayer = useCallback(
    (player: CareerPlayer) => {
      submitGuess(
        player,
        (guess, _ev, rem) =>
          `${guess.name} (${guess.country}, ${guess.isRetired ? "Emekli" : guess.club}). Kalan hak ${rem}.`,
      );
    },
    [submitGuess],
  );

  const handleNext = useCallback(() => {
    nextRound();
  }, [nextRound]);

  const activeFilterMeta =
    CAREER_POOL_FILTERS.find((f) => f.key === poolFilter) ?? CAREER_POOL_FILTERS[0];

  return (
    <>
      <div className="mx-auto flex w-full max-w-[1160px] flex-1 flex-col gap-5 px-4 py-6 sm:px-6 sm:py-7">
        {/* Top 100 Pool Filter Bar */}
        <div
          role="group"
          aria-label="Kariyer havuzu filtresi"
          className="flex items-center gap-1.5 overflow-x-auto pb-0.5"
        >
          {CAREER_POOL_FILTERS.map((item) => {
            const active = poolFilter === item.key;
            const count = filterCounts[item.key];
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => handleSelectFilter(item.key)}
                aria-pressed={active}
                className={cn(
                  "inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-200 cursor-pointer whitespace-nowrap",
                  active
                    ? "bg-foreground text-background shadow-xs"
                    : "bg-card text-muted-foreground border border-border/70 hover:bg-surface-well hover:text-foreground",
                )}
              >
                <span>{item.label}</span>
                <span
                  className={cn(
                    "font-mono-num text-[11px]",
                    active ? "opacity-75" : "opacity-65",
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <RoundRail
          mode={session.mode}
          currentRoundIndex={session.roundIndex}
          history={session.history}
          streak={session.streak}
        />

        <div className="grid flex-1 grid-cols-1 gap-5 lg:grid-cols-12 lg:items-stretch">
          {/* LEFT 5 COLUMNS: Chronological Transfer Timeline */}
          <section
            aria-label="Kariyer transfer zinciri"
            className="lg:col-span-5 flex flex-col"
          >
            <CareerTimelineCard
              player={targetPlayer}
              attemptsUsed={metrics.attemptsUsed}
              roundStatus={session.roundStatus}
              roundNumber={session.roundIndex + 1}
              totalRounds={session.mode === "classic" ? TOTAL_ROUNDS : null}
              pointsAwarded={session.roundPoints}
              onSkipRound={skipRound}
            />
          </section>

          {/* RIGHT 7 COLUMNS: Search / Reveal Card + 7-Column Player Deduction Table */}
          <section
            aria-label="Futbolcu tahmin paneli"
            className="lg:col-span-7 flex flex-col gap-5"
          >
            {!metrics.isRevealed ? (
              <Card className="p-4 sm:p-5">
                <PlayerCombobox
                  players={activePool}
                  guessedIds={guessedIds}
                  disabled={false}
                  onSubmitPlayer={handleGuessPlayer}
                />
              </Card>
            ) : (
              <Card
                className={cn(
                  "p-6 animate-row-enter",
                  session.roundStatus === "won" && "ring-2 ring-status-exact/35",
                  session.roundStatus === "lost" && "ring-2 ring-status-fail/30",
                )}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                  <div className="space-y-2 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      {session.roundStatus === "won" ? (
                        <Badge variant="exact" className="font-mono-num">
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          Doğru · +{session.roundPoints} puan
                        </Badge>
                      ) : session.roundStatus === "skipped" ? (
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
                        <CountryFlag code={targetPlayer.countryCode} className="h-3.5 w-5" />
                        {targetPlayer.country} · {targetPlayer.position}
                      </span>
                    </div>

                    <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-foreground leading-tight">
                      {targetPlayer.name}
                    </h2>

                    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                      <span className="inline-flex items-center gap-1">
                        <UserRound className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                        {targetPlayer.isRetired
                          ? "Emekli · Efsane Futbolcu"
                          : `${targetPlayer.club} (${targetPlayer.league})`}
                      </span>
                      <span className="font-mono-num">
                        Yaş{" "}
                        <strong className="text-foreground">
                          {getPlayerAge(targetPlayer.birthYear)}
                        </strong>
                      </span>
                      <span className="font-mono-num">
                        Boy{" "}
                        <strong className="text-foreground">
                          {targetPlayer.heightCm} cm
                        </strong>
                      </span>
                    </p>
                  </div>

                  <Button
                    type="button"
                    size="lg"
                    onClick={handleNext}
                    className="h-12 px-7 shrink-0"
                  >
                    {metrics.isFinalClassicRound ? (
                      <>
                        <Sparkles className="h-4 w-4" aria-hidden="true" />
                        <span>Skor Kartını Gör</span>
                      </>
                    ) : (
                      <>
                        <span>Sonraki Futbolcu</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </>
                    )}
                  </Button>
                </div>
              </Card>
            )}

            <PlayerDeductionTable guesses={session.guesses} hintsUsed={session.hintsUsed} />
          </section>
        </div>

        {/* Quiz Footer Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-xs text-muted-foreground border-t border-border/70">
          <div className="flex flex-wrap items-center gap-5">
            <span>
              En yüksek skor{" "}
              <strong className="font-mono-num text-foreground">
                {formatNumberTR(bestScore)}
              </strong>
            </span>
            <span>
              En iyi seri{" "}
              <strong className="font-mono-num text-foreground">{bestStreak}</strong>
            </span>
            <span className="hidden sm:inline">
              Aktif havuz{" "}
              <strong className="font-mono-num text-foreground">
                {activePool.length} futbolcu
              </strong>
            </span>
          </div>

          <div className="flex items-center gap-2">
            {session.mode === "classic" && session.history.length === TOTAL_ROUNDS && (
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
              onClick={handleRestart}
              className="h-8 text-xs"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Yeniden Başlat
            </Button>
          </div>
        </div>
      </div>

      <GameSummaryDialog
        open={summaryOpen}
        onOpenChange={setSummaryOpen}
        gameTitle="Kariyer Zinciri"
        history={session.history}
        totalScore={session.totalScore}
        bestScore={bestScore}
        maxStreak={session.sessionMaxStreak}
        poolLabel={activeFilterMeta.summaryLabel}
        onRestart={handleRestart}
      />
    </>
  );
}
