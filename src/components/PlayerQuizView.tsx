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
import { PLAYERS, type Player } from "@/data/players";
import {
  formatNumberTR,
  getPotentialPoints,
  MAX_ATTEMPTS,
  shuffleClubs,
  TOTAL_ROUNDS,
} from "@/lib/geo";
import {
  evaluatePlayerGuess,
  getPlayerAge,
  type PlayerGuessEvaluation,
} from "@/lib/playerGame";
import { playSound } from "@/lib/sound";
import { CountryFlag } from "@/components/CountryFlag";
import { GameSummaryDialog } from "@/components/GameSummaryDialog";
import {
  OpticalCrestVault,
  type RevealMode,
  type RoundStatus,
} from "@/components/OpticalCrestVault";
import { PlayerCombobox } from "@/components/PlayerCombobox";
import { PlayerDeductionTable } from "@/components/PlayerDeductionTable";
import { RoundRail, type CompletedRound } from "@/components/RoundRail";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface PlayerQuizViewProps {
  mode: "classic" | "endless";
  revealMode: RevealMode;
  onRevealModeChange: (mode: RevealMode) => void;
  isDarkTheme: boolean;
  soundEnabled: boolean;
  bestScore: number;
  bestStreak: number;
  onBestScoreUpdate: (score: number) => void;
  onBestStreakUpdate: (streak: number) => void;
  onScoreChange: (score: number) => void;
  onAnnounce: (msg: string) => void;
}

export function PlayerQuizView({
  mode,
  revealMode,
  onRevealModeChange,
  isDarkTheme,
  soundEnabled,
  bestScore,
  bestStreak,
  onBestScoreUpdate,
  onBestStreakUpdate,
  onScoreChange,
  onAnnounce,
}: PlayerQuizViewProps) {
  const [deck, setDeck] = useState<Player[]>(() => shuffleClubs(PLAYERS));
  const [roundIndex, setRoundIndex] = useState(0);
  const [guesses, setGuesses] = useState<PlayerGuessEvaluation[]>([]);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [roundStatus, setRoundStatus] = useState<RoundStatus>("playing");
  const [roundPoints, setRoundPoints] = useState(0);
  const [totalScore, setTotalScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [sessionMaxStreak, setSessionMaxStreak] = useState(0);
  const [history, setHistory] = useState<CompletedRound[]>([]);
  const [summaryOpen, setSummaryOpen] = useState(false);

  const targetPlayer = deck[roundIndex % deck.length] ?? PLAYERS[0];
  const attemptsUsed = guesses.length + hintsUsed;
  const focusLevel = Math.min(MAX_ATTEMPTS, attemptsUsed + 1);
  const canRevealHint = roundStatus === "playing" && focusLevel < MAX_ATTEMPTS;
  const isFinalClassicRound = mode === "classic" && roundIndex >= TOTAL_ROUNDS - 1;
  const isRevealed = roundStatus !== "playing";

  const guessedIds = useMemo(() => new Set(guesses.map((g) => g.guess.id)), [guesses]);

  const startFresh = useCallback(() => {
    setDeck(shuffleClubs(PLAYERS));
    setRoundIndex(0);
    setGuesses([]);
    setHintsUsed(0);
    setRoundStatus("playing");
    setRoundPoints(0);
    setTotalScore(0);
    onScoreChange(0);
    setStreak(0);
    setSessionMaxStreak(0);
    setHistory([]);
    setSummaryOpen(false);
    onAnnounce("Yeni Futbolcu Bilmece oyunu başladı.");
  }, [onAnnounce, onScoreChange]);

  const recordOutcome = useCallback(
    (outcome: "won" | "lost" | "skipped", usedCount: number, earned: number) => {
      setRoundStatus(outcome);
      setRoundPoints(earned);

      const nextTotal = totalScore + earned;
      setTotalScore(nextTotal);
      onScoreChange(nextTotal);
      if (nextTotal > bestScore) {
        onBestScoreUpdate(nextTotal);
      }

      const nextStreak = outcome === "won" ? streak + 1 : 0;
      setStreak(nextStreak);
      setSessionMaxStreak((prev) => Math.max(prev, nextStreak));
      if (nextStreak > bestStreak) {
        onBestStreakUpdate(nextStreak);
      }

      setHistory((prev) => [
        ...prev,
        {
          roundIndex,
          itemId: targetPlayer.id,
          title: targetPlayer.name,
          subtitle: `${targetPlayer.club} · ${targetPlayer.position}`,
          imagePath: targetPlayer.photoPath,
          isPortrait: true,
          countryCode: targetPlayer.countryCode,
          outcome,
          attemptsUsed: usedCount,
          points: earned,
        },
      ]);
    },
    [
      bestScore,
      bestStreak,
      onBestScoreUpdate,
      onBestStreakUpdate,
      onScoreChange,
      roundIndex,
      streak,
      targetPlayer,
      totalScore,
    ],
  );

  function handleGuessPlayer(player: Player) {
    if (roundStatus !== "playing" || guessedIds.has(player.id)) return;

    const evaluation = evaluatePlayerGuess(player, targetPlayer);
    const nextGuesses = [...guesses, evaluation];
    const nextAttemptsUsed = nextGuesses.length + hintsUsed;

    setGuesses(nextGuesses);

    if (evaluation.isCorrect) {
      const earned = getPotentialPoints(attemptsUsed);
      playSound("win", soundEnabled);
      recordOutcome("won", nextAttemptsUsed, earned);
      onAnnounce(`Doğru tahmin! ${targetPlayer.name}. ${earned} puan kazandın.`);
      return;
    }

    if (nextAttemptsUsed >= MAX_ATTEMPTS) {
      playSound("fail", soundEnabled);
      recordOutcome("lost", nextAttemptsUsed, 0);
      onAnnounce(`Tahmin hakkı doldu. Doğru cevap ${targetPlayer.name}.`);
      return;
    }

    playSound("guess", soundEnabled);
    onAnnounce(
      `${player.name} (${player.country}, ${player.position}). Kalan hak ${MAX_ATTEMPTS - nextAttemptsUsed}.`,
    );
  }

  function handleRevealHint() {
    if (!canRevealHint) return;
    setHintsUsed((h) => h + 1);
    playSound("hint", soundEnabled);
  }

  function handleSkipRound() {
    if (roundStatus !== "playing") return;
    playSound("fail", soundEnabled);
    recordOutcome("skipped", attemptsUsed, 0);
    onAnnounce(`Tur pas geçildi. Doğru cevap ${targetPlayer.name}.`);
  }

  const handleNextRound = useCallback(() => {
    if (roundStatus === "playing") return;

    if (mode === "classic" && roundIndex >= TOTAL_ROUNDS - 1) {
      setSummaryOpen(true);
      return;
    }

    const nextIdx = roundIndex + 1;
    if (nextIdx >= deck.length) {
      const lastId = targetPlayer.id;
      const fresh = shuffleClubs(PLAYERS);
      if (fresh.length > 1 && fresh[0].id === lastId) {
        [fresh[0], fresh[1]] = [fresh[1], fresh[0]];
      }
      setDeck((prev) => [...prev, ...fresh]);
    }

    setRoundIndex(nextIdx);
    setGuesses([]);
    setHintsUsed(0);
    setRoundStatus("playing");
    setRoundPoints(0);
  }, [deck.length, mode, roundIndex, roundStatus, targetPlayer.id]);

  return (
    <>
      <div className="mx-auto flex w-full max-w-[1160px] flex-1 flex-col gap-5 px-4 py-6 sm:px-6 sm:py-7">
        <RoundRail
          mode={mode}
          currentRoundIndex={roundIndex}
          history={history}
          streak={streak}
        />

        <div className="grid flex-1 grid-cols-1 gap-5 lg:grid-cols-12 lg:items-stretch">
          {/* LEFT 5 COLUMNS: Footballer Portrait Puzzle Vault */}
          <section
            aria-label="Futbolcu portre alanı"
            className="lg:col-span-5 flex flex-col"
          >
            <OpticalCrestVault
              mediaKey={targetPlayer.id}
              imagePath={targetPlayer.photoPath}
              revealedLabel={`${targetPlayer.name} portre fotoğrafı`}
              mediaType="portrait"
              revealMode={revealMode}
              onRevealModeChange={onRevealModeChange}
              isDarkTheme={isDarkTheme}
              attemptsUsed={attemptsUsed}
              focusLevel={focusLevel}
              roundStatus={roundStatus}
              roundNumber={roundIndex + 1}
              totalRounds={mode === "classic" ? TOTAL_ROUNDS : null}
              pointsAwarded={roundPoints}
              canRevealHint={canRevealHint}
              nextPointsIfHint={getPotentialPoints(attemptsUsed + 1)}
              onRevealHint={handleRevealHint}
              onSkipRound={handleSkipRound}
            />
          </section>

          {/* RIGHT 7 COLUMNS: Search / Reveal Card + Player Deduction Table */}
          <section
            aria-label="Futbolcu tahmin paneli"
            className="lg:col-span-7 flex flex-col gap-5"
          >
            {!isRevealed ? (
              <Card className="p-4 sm:p-5">
                <PlayerCombobox
                  players={PLAYERS}
                  guessedIds={guessedIds}
                  disabled={false}
                  onSubmitPlayer={handleGuessPlayer}
                />
              </Card>
            ) : (
              <Card
                className={cn(
                  "p-6 animate-row-enter",
                  roundStatus === "won" && "ring-2 ring-status-exact/35",
                  roundStatus === "lost" && "ring-2 ring-status-fail/30",
                )}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                  <div className="space-y-2 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      {roundStatus === "won" ? (
                        <Badge variant="exact" className="font-mono-num">
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          Doğru · +{roundPoints} puan
                        </Badge>
                      ) : roundStatus === "skipped" ? (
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
                        {targetPlayer.club} ({targetPlayer.league})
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
                    onClick={handleNextRound}
                    className="h-12 px-7 shrink-0"
                  >
                    {isFinalClassicRound ? (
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

            <PlayerDeductionTable guesses={guesses} hintsUsed={hintsUsed} />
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
              Havuz{" "}
              <strong className="font-mono-num text-foreground">
                {PLAYERS.length} futbolcu
              </strong>
            </span>
          </div>

          <div className="flex items-center gap-2">
            {mode === "classic" && history.length === TOTAL_ROUNDS && (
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
              onClick={startFresh}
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
        gameTitle="Futbolcu Bilmece"
        history={history}
        totalScore={totalScore}
        bestScore={bestScore}
        maxStreak={sessionMaxStreak}
        poolLabel="Dünya & Süper Lig"
        onRestart={startFresh}
      />
    </>
  );
}
