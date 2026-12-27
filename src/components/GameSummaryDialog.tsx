import { useState } from "react";
import { Check, Copy, RotateCcw, Trophy } from "lucide-react";
import type { CompletedRound } from "@/components/RoundRail";
import { CountryFlag } from "@/components/CountryFlag";
import { PlayerAvatar } from "@/components/PlayerAvatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { formatNumberTR, SCORE_BY_ATTEMPT, TOTAL_ROUNDS } from "@/lib/geo";

interface GameSummaryDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  gameTitle: string;
  history: readonly CompletedRound[];
  totalScore: number;
  bestScore: number;
  maxStreak: number;
  poolLabel: string;
  onRestart: () => void;
}

export function GameSummaryDialog({
  open,
  onOpenChange,
  gameTitle,
  history,
  totalScore,
  bestScore,
  maxStreak,
  poolLabel,
  onRestart,
}: GameSummaryDialogProps) {
  const [copied, setCopied] = useState(false);

  const solvedRounds = history.filter((r) => r.outcome === "won");
  const accuracy =
    history.length > 0 ? Math.round((solvedRounds.length / history.length) * 100) : 0;
  const avgAttempts =
    solvedRounds.length > 0
      ? (
          solvedRounds.reduce((sum, r) => sum + r.attemptsUsed, 0) / solvedRounds.length
        ).toFixed(1)
      : "—";
  const maxPossible = TOTAL_ROUNDS * SCORE_BY_ATTEMPT[0];

  async function handleCopySummary() {
    const lineSummary = history
      .map((r) =>
        r.outcome === "won"
          ? `[+${r.points}]`
          : r.outcome === "skipped"
            ? "[PAS]"
            : "[ X ]",
      )
      .join(" ");

    const text = [
      `Arma · ${gameTitle} (${poolLabel})`,
      `Skor: ${formatNumberTR(totalScore)} / ${formatNumberTR(maxPossible)} puan`,
      `Doğru: ${solvedRounds.length}/${history.length} (%${accuracy}) | En iyi seri: ${maxStreak}`,
      lineSummary,
    ].join("\n");

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard restrictions
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <div className="flex items-center gap-2 text-primary">
            <Trophy className="h-4 w-4" aria-hidden="true" />
            <span className="text-xs font-semibold">
              {gameTitle} · {poolLabel}
            </span>
          </div>
          <DialogTitle className="text-3xl tracking-tight">
            {formatNumberTR(totalScore)} puan
          </DialogTitle>
          <DialogDescription>
            {TOTAL_ROUNDS} turu tamamladın. En yüksek skorun{" "}
            <strong className="font-mono-num text-foreground">
              {formatNumberTR(bestScore)} puan
            </strong>
            .
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-3 gap-3">
          <div className="rounded-2xl bg-surface-well p-3.5">
            <p className="text-xs text-muted-foreground">İsabet oranı</p>
            <p className="mt-1 font-mono-num text-2xl font-bold text-foreground">
              %{accuracy}
            </p>
            <p className="text-xs text-muted-foreground">
              {solvedRounds.length} / {history.length} doğru
            </p>
          </div>
          <div className="rounded-2xl bg-surface-well p-3.5">
            <p className="text-xs text-muted-foreground">Ortalama hak</p>
            <p className="mt-1 font-mono-num text-2xl font-bold text-foreground">
              {avgAttempts}
            </p>
            <p className="text-xs text-muted-foreground">doğru turlarda</p>
          </div>
          <div className="rounded-2xl bg-surface-well p-3.5">
            <p className="text-xs text-muted-foreground">En uzun seri</p>
            <p className="mt-1 font-mono-num text-2xl font-bold text-primary">
              {maxStreak}
            </p>
            <p className="text-xs text-muted-foreground">üst üste doğru</p>
          </div>
        </div>

        <div className="max-h-64 overflow-y-auto rounded-2xl border border-border divide-y divide-border/70">
          {history.map((item) => (
            <div
              key={`${item.roundIndex}-${item.itemId}`}
              className="flex items-center justify-between gap-3 px-4 py-2.5 text-sm"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-5 font-mono-num text-xs text-muted-foreground">
                  {item.roundIndex + 1}.
                </span>
                {item.isPortrait ? (
                  <PlayerAvatar name={item.title} photoPath={item.imagePath} size="sm" />
                ) : item.imagePath ? (
                  <img
                    src={item.imagePath}
                    alt=""
                    width={28}
                    height={28}
                    className="h-7 w-7 shrink-0 object-contain"
                  />
                ) : null}
                <CountryFlag code={item.countryCode} className="h-3.5 w-5" />
                <div className="min-w-0">
                  <p className="truncate font-semibold text-foreground">{item.title}</p>
                  <p className="truncate text-xs text-muted-foreground">
                    {item.subtitle}
                  </p>
                </div>
              </div>

              {item.outcome === "won" ? (
                <Badge variant="exact" className="font-mono-num shrink-0">
                  +{item.points} p ({item.attemptsUsed}. hak)
                </Badge>
              ) : item.outcome === "skipped" ? (
                <Badge variant="secondary" className="shrink-0">
                  Pas
                </Badge>
              ) : (
                <Badge variant="miss" className="shrink-0">
                  0 puan
                </Badge>
              )}
            </div>
          ))}
        </div>

        <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-end gap-2.5 pt-1">
          <Button type="button" variant="secondary" onClick={handleCopySummary}>
            {copied ? (
              <>
                <Check className="h-4 w-4 text-status-exact" aria-hidden="true" />
                <span>Skor Kopyalandı</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                <span>Skoru Kopyala</span>
              </>
            )}
          </Button>
          <Button type="button" onClick={onRestart}>
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Yeni Oyun Başlat</span>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
