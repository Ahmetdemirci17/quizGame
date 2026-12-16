import { Check, Flame, SkipForward, X } from "lucide-react";
import type { CountryCode } from "@/data/clubs";
import { TOTAL_ROUNDS } from "@/lib/geo";
import { cn } from "@/lib/utils";

export interface CompletedRound {
  roundIndex: number;
  itemId: string;
  title: string;
  subtitle: string;
  imagePath: string;
  isPortrait?: boolean;
  countryCode: CountryCode;
  outcome: "won" | "lost" | "skipped";
  attemptsUsed: number;
  points: number;
}

interface RoundRailProps {
  mode: "classic" | "endless";
  currentRoundIndex: number;
  history: readonly CompletedRound[];
  streak: number;
}

export function RoundRail({
  mode,
  currentRoundIndex,
  history,
  streak,
}: RoundRailProps) {
  if (mode === "endless") {
    const solvedCount = history.filter((r) => r.outcome === "won").length;
    return (
      <div className="apple-card flex flex-wrap items-center justify-between gap-3 px-5 py-3">
        <div className="flex items-center gap-3 text-sm">
          <span className="font-semibold text-primary">
            Sınırsız Mod · Tur {currentRoundIndex + 1}
          </span>
          <span className="text-muted-foreground">
            Doğru bilinen:{" "}
            <strong className="font-mono-num text-foreground">
              {solvedCount} / {history.length}
            </strong>
          </span>
        </div>

        <div className="flex items-center gap-1.5 rounded-full bg-surface-well px-3 py-1 text-xs font-medium text-muted-foreground">
          <Flame
            className={cn(
              "h-3.5 w-3.5",
              streak > 0 ? "text-primary" : "text-muted-foreground/50",
            )}
            aria-hidden="true"
          />
          <span>Seri</span>
          <span className="font-mono-num font-semibold text-foreground">{streak}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="apple-card flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 py-3">
      <ol
        aria-label="Tur ilerleme durumu"
        className="grid flex-1 grid-cols-5 sm:grid-cols-10 gap-2"
      >
        {Array.from({ length: TOTAL_ROUNDS }, (_, idx) => {
          const past = history[idx];
          const isCurrent = idx === currentRoundIndex && !past;

          let style = "bg-surface-well text-muted-foreground";
          let statusLabel = `${idx + 1}. tur bekleniyor`;

          if (past?.outcome === "won") {
            style = "bg-status-exact-bg text-status-exact border border-status-exact-border";
            statusLabel = `${idx + 1}. tur doğru (${past.points} puan)`;
          } else if (past?.outcome === "lost") {
            style = "bg-status-fail-bg text-status-fail border border-status-fail-border";
            statusLabel = `${idx + 1}. tur bilemedin`;
          } else if (past?.outcome === "skipped") {
            style = "bg-surface-well text-muted-foreground/70";
            statusLabel = `${idx + 1}. tur pas geçildi`;
          } else if (isCurrent) {
            style = "bg-primary text-primary-foreground shadow-xs";
            statusLabel = `${idx + 1}. tur aktif`;
          }

          return (
            <li
              key={idx}
              aria-label={statusLabel}
              aria-current={isCurrent ? "step" : undefined}
              className={cn(
                "flex h-8 items-center justify-center gap-1 rounded-full font-mono-num text-xs font-semibold transition-all duration-200",
                style,
              )}
            >
              {past?.outcome === "won" ? (
                <>
                  <Check className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
                  <span className="hidden xl:inline text-[11px]">{past.points}</span>
                </>
              ) : past?.outcome === "lost" ? (
                <X className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
              ) : past?.outcome === "skipped" ? (
                <SkipForward className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <span>{idx + 1}</span>
              )}
            </li>
          );
        })}
      </ol>

      <div className="flex items-center justify-end gap-1.5 rounded-full bg-surface-well px-3.5 py-1.5 text-xs font-medium text-muted-foreground shrink-0">
        <Flame
          className={cn(
            "h-3.5 w-3.5",
            streak > 0 ? "text-primary" : "text-muted-foreground/50",
          )}
          aria-hidden="true"
        />
        <span>Seri</span>
        <span className="font-mono-num font-semibold text-foreground">{streak}</span>
      </div>
    </div>
  );
}
