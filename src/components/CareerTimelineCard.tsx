import { ArrowDown, SkipForward } from "lucide-react";
import type { CareerPlayer } from "@/data/careers";
import { getCareerStops, resolveCareerClubLogo } from "@/lib/careerGame";
import { getPotentialPoints, MAX_ATTEMPTS } from "@/lib/geo";
import type { RoundStatus } from "@/lib/quizSession";
import { PlayerAvatar } from "@/components/PlayerAvatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface CareerTimelineCardProps {
  player: CareerPlayer;
  attemptsUsed: number;
  roundStatus: RoundStatus;
  roundNumber: number;
  totalRounds: number | null;
  pointsAwarded: number;
  onSkipRound: () => void;
}

export function CareerTimelineCard({
  player,
  attemptsUsed,
  roundStatus,
  roundNumber,
  totalRounds,
  pointsAwarded,
  onSkipRound,
}: CareerTimelineCardProps) {
  const isRevealed = roundStatus !== "playing";
  const remaining = Math.max(0, MAX_ATTEMPTS - attemptsUsed);
  const currentPotential = getPotentialPoints(attemptsUsed);
  const nextPotential =
    attemptsUsed + 1 < MAX_ATTEMPTS ? getPotentialPoints(attemptsUsed + 1) : 0;
  const stops = getCareerStops(player.id);

  return (
    <Card className="flex h-full flex-col justify-between p-6 sm:p-7">
      {/* Apple Score & Attempts Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-muted-foreground">
            {!isRevealed
              ? "Şimdi bilirsen"
              : roundStatus === "won"
                ? "Kazanılan puan"
                : roundStatus === "skipped"
                  ? "Tur pas geçildi"
                  : "Tur tamamlandı"}
          </p>
          <div className="mt-1 flex items-baseline gap-1.5">
            <span className="font-display font-mono-num text-4xl font-bold tracking-tight text-foreground leading-none">
              {isRevealed ? pointsAwarded : currentPotential}
            </span>
            <span className="text-sm font-medium text-muted-foreground">puan</span>
          </div>
          <p className="mt-1 text-xs text-muted-foreground">
            {!isRevealed
              ? nextPotential > 0
                ? `Sonraki tahminde ${nextPotential} puan`
                : "Son tahmin hakkı"
              : `${attemptsUsed} / ${MAX_ATTEMPTS} hak kullanıldı`}
          </p>
        </div>

        <div className="flex flex-col items-end gap-2">
          <span className="rounded-full bg-surface-well px-3 py-1 font-mono-num text-xs font-semibold text-foreground">
            {totalRounds ? `Tur ${roundNumber} / ${totalRounds}` : `Tur #${roundNumber}`}
          </span>

          <div
            className="flex items-center gap-1.5"
            aria-label={`Kalan hak ${remaining} / ${MAX_ATTEMPTS}`}
          >
            {Array.from({ length: MAX_ATTEMPTS }, (_, i) => {
              const used = i < attemptsUsed;
              return (
                <span
                  key={i}
                  className={cn(
                    "h-2 w-2 rounded-full transition-colors duration-200",
                    used
                      ? roundStatus === "won" && i === attemptsUsed - 1
                        ? "bg-status-exact"
                        : "bg-status-fail/70"
                      : "bg-primary",
                  )}
                />
              );
            })}
            <span className="ml-1 font-mono-num text-xs font-semibold text-foreground">
              {remaining}/{MAX_ATTEMPTS}
            </span>
          </div>
        </div>
      </div>

      {/* Revealed Portrait / Monogram Strip */}
      {isRevealed && (
        <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl bg-surface-well p-3 animate-row-enter">
          <div className="flex items-center gap-3 min-w-0">
            <PlayerAvatar
              name={player.name}
              photoPath={player.photoPath}
              size="lg"
              className="ring-2 ring-card shadow-xs"
            />
            <div className="min-w-0">
              <p className="text-[11px] font-medium text-muted-foreground">Gizli Futbolcu</p>
              <p className="truncate font-display text-base font-bold text-foreground">
                {player.name}
              </p>
            </div>
          </div>
          {player.isRetired && (
            <Badge variant="secondary" className="shrink-0 text-[10px]">
              Efsane · Emekli
            </Badge>
          )}
        </div>
      )}

      {/* Chronological Career Chain */}
      <div className="my-5 flex-1">
        <div className="mb-2.5 flex items-center justify-between text-xs">
          <span className="font-medium text-muted-foreground">Kariyer Zinciri</span>
          <span className="font-mono-num font-semibold text-foreground">
            {stops.length} kulüp
          </span>
        </div>

        <ol className="space-y-1.5" aria-label="Kronolojik transfer zinciri">
          {stops.map((stop, idx) => {
            const logoUrl = resolveCareerClubLogo(stop.clubId);
            const isLast = idx === stops.length - 1;
            return (
              <li key={`${stop.clubName}-${stop.years}-${idx}`}>
                <div
                  className={cn(
                    "flex items-center justify-between gap-3 rounded-2xl px-3.5 py-2 transition-colors",
                    isLast && !player.isRetired
                      ? "bg-primary/8 ring-1 ring-primary/25"
                      : "bg-surface-well/90",
                  )}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {logoUrl ? (
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-card p-1 shadow-xs">
                        <img
                          src={logoUrl}
                          alt={stop.clubName}
                          width={24}
                          height={24}
                          className="h-6 w-6 object-contain"
                        />
                      </div>
                    ) : (
                      <div
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-[10px] font-bold text-white shadow-xs"
                        style={{ backgroundColor: stop.tint ?? "#4B5563" }}
                      >
                        {stop.monogram ?? stop.clubName.slice(0, 3).toUpperCase()}
                      </div>
                    )}

                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <p className="truncate text-xs sm:text-sm font-semibold text-foreground">
                          {stop.clubName}
                        </p>
                        {stop.loan && (
                          <Badge
                            variant="secondary"
                            className="px-1.5 py-0 text-[10px] font-medium"
                          >
                            Kiralık
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>

                  <span className="shrink-0 font-mono-num text-[11px] font-medium text-muted-foreground">
                    {stop.years}
                  </span>
                </div>

                {!isLast && (
                  <div className="flex justify-center py-0.5" aria-hidden="true">
                    <ArrowDown className="h-3 w-3 text-muted-foreground/45" />
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </div>

      {!isRevealed && (
        <Button
          type="button"
          variant="outline"
          onClick={onSkipRound}
          className="h-11 w-full rounded-full text-xs font-semibold"
        >
          <SkipForward className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Pas Geç</span>
        </Button>
      )}
    </Card>
  );
}
