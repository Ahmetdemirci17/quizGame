import { ArrowDown, ArrowUp, Check, Target } from "lucide-react";
import type { GuessEvaluation, MatchStatus, NumericDirection } from "@/lib/geo";
import { formatCapacityCompact, formatNumberTR, MAX_ATTEMPTS } from "@/lib/geo";
import { CountryFlag } from "@/components/CountryFlag";
import { Card } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

interface DeductionTableProps {
  guesses: readonly GuessEvaluation[];
  hintsUsed: number;
}

function pillStatusClasses(status: MatchStatus): string {
  switch (status) {
    case "exact":
      return "border-status-exact-border bg-status-exact-bg text-status-exact";
    case "close":
      return "border-status-close-border bg-status-close-bg text-status-close";
    case "miss":
      return "border-status-miss-border bg-status-miss-bg text-status-miss";
  }
}

function DirectionArrowIcon({ dir }: { dir: NumericDirection }) {
  if (dir === "exact") {
    return <Check className="h-3.5 w-3.5 shrink-0 stroke-[2.5]" aria-hidden="true" />;
  }
  if (dir === "higher") {
    return <ArrowUp className="h-3.5 w-3.5 shrink-0 stroke-[2.2]" aria-hidden="true" />;
  }
  return <ArrowDown className="h-3.5 w-3.5 shrink-0 stroke-[2.2]" aria-hidden="true" />;
}

export function DeductionTable({ guesses, hintsUsed }: DeductionTableProps) {
  const remainingSlots = Math.max(0, MAX_ATTEMPTS - guesses.length - hintsUsed);

  return (
    <Card className="flex flex-1 flex-col justify-between overflow-hidden">
      <div>
        {/* Calm Header + Legend */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-5 py-4">
          <div className="flex items-center gap-2">
            <h2 className="font-display text-base font-semibold tracking-tight text-foreground">
              Tahminler
            </h2>
            <span className="rounded-full bg-surface-well px-2.5 py-0.5 font-mono-num text-xs font-medium text-muted-foreground">
              {guesses.length} / {MAX_ATTEMPTS}
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-status-exact" aria-hidden="true" />
              Doğru
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-status-close" aria-hidden="true" />
              Yakın
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-muted-foreground/35" aria-hidden="true" />
              Farklı
            </span>
          </div>
        </div>

        {/* Desktop Serene Table */}
        <div className="hidden md:block px-2 py-1">
          <Table>
            <caption className="sr-only">
              Yapılan kulüp tahminleri ve ülke, kuruluş yılı, stadyum kapasitesi, yön ve mesafe ipuçları
            </caption>
            <TableHeader>
              <TableRow className="border-b border-border/70 hover:bg-transparent">
                <TableHead className="w-[190px] font-medium">Takım</TableHead>
                <TableHead className="w-[120px] font-medium">Ülke</TableHead>
                <TableHead className="w-[94px] text-center font-medium">Kuruluş</TableHead>
                <TableHead className="w-[100px] text-center font-medium">Kapasite</TableHead>
                <TableHead className="w-[78px] text-center font-medium">Yön</TableHead>
                <TableHead className="w-[108px] text-center font-medium">Mesafe</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {guesses.map((ev) => {
                const yearHint =
                  ev.foundedDir === "exact"
                    ? "Kuruluş yılı tam eşleşti"
                    : ev.foundedDir === "higher"
                      ? `Aranan kulüp ${ev.guess.founded} yılından sonra kuruldu`
                      : `Aranan kulüp ${ev.guess.founded} yılından önce kuruldu`;

                const capHint =
                  ev.capacityDir === "exact"
                    ? `Kapasite eşleşti (${formatNumberTR(ev.guess.capacity)})`
                    : ev.capacityDir === "higher"
                      ? `Aranan stadyum ${formatNumberTR(ev.guess.capacity)} kişiden büyük`
                      : `Aranan stadyum ${formatNumberTR(ev.guess.capacity)} kişiden küçük`;

                return (
                  <TableRow
                    key={ev.guess.id}
                    className={cn(
                      "animate-row-enter border-border/50",
                      ev.isCorrect && "bg-status-exact-bg/35",
                    )}
                  >
                    <TableCell className="py-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-surface-well p-1.5">
                          <img
                            src={ev.guess.logoPath}
                            alt=""
                            width={24}
                            height={24}
                            className="h-6 w-6 object-contain"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-foreground leading-tight">
                            {ev.guess.name}
                          </p>
                          <p className="truncate text-xs text-muted-foreground">
                            {ev.guess.city}
                          </p>
                        </div>
                      </div>
                    </TableCell>

                    <TableCell className="py-3">
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <div
                            className={cn(
                              "flex h-9 items-center gap-1.5 rounded-xl border px-2.5 text-xs font-medium",
                              pillStatusClasses(ev.countryStatus),
                            )}
                          >
                            <CountryFlag code={ev.guess.countryCode} className="h-3.5 w-5" />
                            <span className="truncate">{ev.guess.country}</span>
                          </div>
                        </TooltipTrigger>
                        <TooltipContent>
                          {ev.countryStatus === "exact"
                            ? "Aynı ülke"
                            : ev.countryStatus === "close"
                              ? "Yakın coğrafi bölge"
                              : "Farklı ülke"}
                        </TooltipContent>
                      </Tooltip>
                    </TableCell>

                    <TableCell className="py-3">
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <div
                            className={cn(
                              "flex h-9 items-center justify-center gap-1 rounded-xl border px-2 font-mono-num text-xs font-semibold",
                              pillStatusClasses(ev.foundedStatus),
                            )}
                          >
                            <span>{ev.guess.founded}</span>
                            <DirectionArrowIcon dir={ev.foundedDir} />
                          </div>
                        </TooltipTrigger>
                        <TooltipContent>{yearHint}</TooltipContent>
                      </Tooltip>
                    </TableCell>

                    <TableCell className="py-3">
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <div
                            className={cn(
                              "flex h-9 items-center justify-center gap-1 rounded-xl border px-2 font-mono-num text-xs font-semibold",
                              pillStatusClasses(ev.capacityStatus),
                            )}
                          >
                            <span>{formatCapacityCompact(ev.guess.capacity)}</span>
                            <DirectionArrowIcon dir={ev.capacityDir} />
                          </div>
                        </TooltipTrigger>
                        <TooltipContent>{capHint}</TooltipContent>
                      </Tooltip>
                    </TableCell>

                    <TableCell className="py-3">
                      {ev.isCorrect || ev.compass === null ? (
                        <div className="flex h-9 items-center justify-center rounded-xl border border-status-exact-border bg-status-exact-bg text-status-exact">
                          <Target className="h-4 w-4" aria-hidden="true" />
                        </div>
                      ) : (
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <div className="flex h-9 items-center justify-center gap-1 rounded-xl bg-surface-well px-2">
                              <svg
                                viewBox="0 0 20 20"
                                className="h-3.5 w-3.5 shrink-0 text-primary"
                                style={{ transform: `rotate(${ev.compass.degrees}deg)` }}
                                aria-hidden="true"
                              >
                                <path
                                  d="M10 2.5L14.5 15.5L10 12.8L5.5 15.5L10 2.5Z"
                                  fill="currentColor"
                                />
                              </svg>
                              <span className="font-mono-num text-xs font-semibold text-foreground">
                                {ev.compass.code}
                              </span>
                            </div>
                          </TooltipTrigger>
                          <TooltipContent>
                            Aranan kulüp {ev.compass.label} yönünde ({ev.compass.degrees}°)
                          </TooltipContent>
                        </Tooltip>
                      )}
                    </TableCell>

                    <TableCell className="py-3">
                      <div
                        className={cn(
                          "flex h-9 items-center justify-center whitespace-nowrap rounded-xl border px-2.5 font-mono-num text-xs font-semibold",
                          pillStatusClasses(ev.distanceStatus),
                        )}
                      >
                        {formatNumberTR(ev.distanceKm)} km
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}

              {/* Soft Minimal Placeholder Slots */}
              {Array.from({ length: remainingSlots }, (_, idx) => {
                const slot = guesses.length + idx + 1;
                return (
                  <TableRow key={`slot-${slot}`} className="border-0 hover:bg-transparent">
                    <TableCell colSpan={6} className="py-1.5">
                      <div className="flex h-10 items-center justify-between rounded-2xl bg-surface-well/55 px-4">
                        <span className="font-mono-num text-xs font-medium text-muted-foreground/55">
                          {slot}
                        </span>
                        <span className="text-xs text-muted-foreground/45">
                          Tahmin bekleniyor
                        </span>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>

        {/* Mobile Serene Card Rows */}
        <div className="divide-y divide-border/70 md:hidden">
          {guesses.length === 0 ? (
            <div className="px-5 py-8 text-center text-xs text-muted-foreground">
              İlk tahmininizi yaptığınızda ülke, kuruluş, kapasite, yön ve mesafe ipuçları burada görünür.
            </div>
          ) : (
            guesses.map((ev) => (
              <div
                key={ev.guess.id}
                className={cn(
                  "space-y-2.5 p-4 animate-row-enter",
                  ev.isCorrect && "bg-status-exact-bg/35",
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <img
                      src={ev.guess.logoPath}
                      alt=""
                      width={26}
                      height={26}
                      className="h-6 w-6 shrink-0 object-contain"
                    />
                    <span className="truncate text-sm font-semibold text-foreground">
                      {ev.guess.name}
                    </span>
                  </div>
                  <span
                    className={cn(
                      "shrink-0 rounded-full border px-2.5 py-0.5 font-mono-num text-xs font-semibold",
                      pillStatusClasses(ev.distanceStatus),
                    )}
                  >
                    {formatNumberTR(ev.distanceKm)} km
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div
                    className={cn(
                      "flex items-center justify-between rounded-xl border px-3 py-1.5 font-medium",
                      pillStatusClasses(ev.countryStatus),
                    )}
                  >
                    <span className="text-[11px] opacity-75">Ülke</span>
                    <span className="inline-flex items-center gap-1.5">
                      <CountryFlag code={ev.guess.countryCode} className="h-3 w-4" />
                      {ev.guess.country}
                    </span>
                  </div>

                  <div className="flex items-center justify-between rounded-xl bg-surface-well px-3 py-1.5">
                    <span className="text-[11px] text-muted-foreground">Yön</span>
                    {ev.isCorrect || ev.compass === null ? (
                      <span className="font-semibold text-status-exact">Hedef</span>
                    ) : (
                      <span className="inline-flex items-center gap-1 font-mono-num font-semibold text-foreground">
                        <svg
                          viewBox="0 0 20 20"
                          className="h-3.5 w-3.5 text-primary"
                          style={{ transform: `rotate(${ev.compass.degrees}deg)` }}
                          aria-hidden="true"
                        >
                          <path
                            d="M10 2.5L14.5 15.5L10 12.8L5.5 15.5L10 2.5Z"
                            fill="currentColor"
                          />
                        </svg>
                        {ev.compass.code}
                      </span>
                    )}
                  </div>

                  <div
                    className={cn(
                      "flex items-center justify-between rounded-xl border px-3 py-1.5 font-mono-num font-semibold",
                      pillStatusClasses(ev.foundedStatus),
                    )}
                  >
                    <span className="font-sans text-[11px] opacity-75">Kuruluş</span>
                    <span className="inline-flex items-center gap-1">
                      {ev.guess.founded}
                      <DirectionArrowIcon dir={ev.foundedDir} />
                    </span>
                  </div>

                  <div
                    className={cn(
                      "flex items-center justify-between rounded-xl border px-3 py-1.5 font-mono-num font-semibold",
                      pillStatusClasses(ev.capacityStatus),
                    )}
                  >
                    <span className="font-sans text-[11px] opacity-75">Kapasite</span>
                    <span className="inline-flex items-center gap-1">
                      {formatCapacityCompact(ev.guess.capacity)}
                      <DirectionArrowIcon dir={ev.capacityDir} />
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="border-t border-border/70 px-5 py-3 text-xs text-muted-foreground">
        ↑ / ↓ aranan kulübün kuruluş yılı veya kapasitesi daha yüksek / düşük · Yön aranan stadyumun pusula yönü
      </div>
    </Card>
  );
}
