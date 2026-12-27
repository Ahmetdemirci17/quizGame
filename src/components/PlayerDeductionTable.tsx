import { ArrowDown, ArrowUp, Check } from "lucide-react";
import type { PlayerGuessEvaluation } from "@/lib/playerGame";
import { MAX_ATTEMPTS, type MatchStatus, type NumericDirection } from "@/lib/geo";
import { CountryFlag } from "@/components/CountryFlag";
import { PlayerAvatar } from "@/components/PlayerAvatar";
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

interface PlayerDeductionTableProps {
  guesses: readonly PlayerGuessEvaluation[];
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

export function PlayerDeductionTable({
  guesses,
  hintsUsed,
}: PlayerDeductionTableProps) {
  const remainingSlots = Math.max(0, MAX_ATTEMPTS - guesses.length - hintsUsed);

  return (
    <Card className="flex flex-1 flex-col justify-between overflow-hidden">
      <div>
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

        {/* Desktop Table */}
        <div className="hidden md:block overflow-x-auto px-2 py-1">
          <Table>
            <caption className="sr-only">
              Yapılan futbolcu tahminleri ve ülke, mevki, yaş, boy, lig ve kulüp ipuçları
            </caption>
            <TableHeader>
              <TableRow className="border-b border-border/70 hover:bg-transparent">
                <TableHead className="min-w-[144px] font-medium">Futbolcu</TableHead>
                <TableHead className="w-[100px] font-medium">Ülke</TableHead>
                <TableHead className="w-[82px] text-center font-medium">Mevki</TableHead>
                <TableHead className="w-[62px] text-center font-medium">Yaş</TableHead>
                <TableHead className="w-[74px] text-center font-medium">Boy</TableHead>
                <TableHead className="w-[104px] font-medium">Lig</TableHead>
                <TableHead className="w-[114px] font-medium">Kulüp</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {guesses.map((ev) => (
                <TableRow
                  key={ev.guess.id}
                  className={cn(
                    "animate-row-enter border-border/50",
                    ev.isCorrect && "bg-status-exact-bg/35",
                  )}
                >
                  <TableCell className="py-3 pr-1.5">
                    <div className="flex items-center gap-2">
                      <PlayerAvatar
                        name={ev.guess.name}
                        photoPath={ev.guess.photoPath}
                        size="md"
                      />
                      <p className="truncate text-sm font-semibold text-foreground leading-tight">
                        {ev.guess.name}
                      </p>
                    </div>
                  </TableCell>

                  <TableCell className="py-3 px-1">
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <div
                          className={cn(
                            "flex h-9 items-center gap-1.5 rounded-xl border px-2 text-xs font-medium",
                            pillStatusClasses(ev.countryStatus),
                          )}
                        >
                          <CountryFlag code={ev.guess.countryCode} className="h-3.5 w-5 shrink-0" />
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

                  <TableCell className="py-3 px-1">
                    <div
                      className={cn(
                        "flex h-9 items-center justify-center rounded-xl border px-2 text-xs font-semibold whitespace-nowrap",
                        pillStatusClasses(ev.positionStatus),
                      )}
                    >
                      {ev.guess.position}
                    </div>
                  </TableCell>

                  <TableCell className="py-3 px-1">
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <div
                          className={cn(
                            "flex h-9 items-center justify-center gap-0.5 rounded-xl border px-1.5 font-mono-num text-xs font-semibold whitespace-nowrap",
                            pillStatusClasses(ev.ageStatus),
                          )}
                        >
                          <span>{ev.age}</span>
                          <DirectionArrowIcon dir={ev.ageDir} />
                        </div>
                      </TooltipTrigger>
                      <TooltipContent>
                        {ev.ageDir === "exact"
                          ? "Aynı yaş"
                          : ev.ageDir === "higher"
                            ? `Aranan futbolcu ${ev.age} yaşından büyük`
                            : `Aranan futbolcu ${ev.age} yaşından genç`}
                      </TooltipContent>
                    </Tooltip>
                  </TableCell>

                  <TableCell className="py-3 px-1">
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <div
                          className={cn(
                            "flex h-9 items-center justify-center gap-0.5 rounded-xl border px-1.5 font-mono-num text-xs font-semibold whitespace-nowrap",
                            pillStatusClasses(ev.heightStatus),
                          )}
                        >
                          <span>{ev.guess.heightCm}</span>
                          <DirectionArrowIcon dir={ev.heightDir} />
                        </div>
                      </TooltipTrigger>
                      <TooltipContent>
                        {ev.heightDir === "exact"
                          ? `Boy eşleşti (${ev.guess.heightCm} cm)`
                          : ev.heightDir === "higher"
                            ? `Aranan futbolcu ${ev.guess.heightCm} cm'den uzun`
                            : `Aranan futbolcu ${ev.guess.heightCm} cm'den kısa`}
                      </TooltipContent>
                    </Tooltip>
                  </TableCell>

                  <TableCell className="py-3 px-1">
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <div
                          className={cn(
                            "flex h-9 items-center rounded-xl border px-2 text-xs font-medium",
                            pillStatusClasses(ev.leagueStatus),
                          )}
                        >
                          <span className="truncate">{ev.guess.league}</span>
                        </div>
                      </TooltipTrigger>
                      <TooltipContent>
                        {ev.leagueStatus === "exact"
                          ? ev.guess.isRetired
                            ? "İkisi de emekli efsane"
                            : `Aynı lig (${ev.guess.league})`
                          : ev.guess.isRetired
                            ? "Tahmin edilen futbolcu emekli"
                            : `Farklı lig (${ev.guess.league})`}
                      </TooltipContent>
                    </Tooltip>
                  </TableCell>

                  <TableCell className="py-3 pl-1">
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <div
                          className={cn(
                            "flex h-9 items-center rounded-xl border px-2 text-xs font-medium",
                            pillStatusClasses(ev.clubStatus),
                          )}
                        >
                          <span className="truncate">{ev.guess.club}</span>
                        </div>
                      </TooltipTrigger>
                      <TooltipContent>
                        {ev.clubStatus === "exact"
                          ? ev.guess.isRetired
                            ? "İkisi de emekli efsane"
                            : "Aynı kulüp"
                          : ev.guess.isRetired
                            ? "Emekli futbolcu"
                            : `Farklı kulüp (${ev.guess.club})`}
                      </TooltipContent>
                    </Tooltip>
                  </TableCell>
                </TableRow>
              ))}

              {Array.from({ length: remainingSlots }, (_, idx) => {
                const slot = guesses.length + idx + 1;
                return (
                  <TableRow key={`pslot-${slot}`} className="border-0 hover:bg-transparent">
                    <TableCell colSpan={7} className="py-1.5">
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

        {/* Mobile Card List */}
        <div className="divide-y divide-border/70 md:hidden">
          {guesses.length === 0 ? (
            <div className="px-5 py-8 text-center text-xs text-muted-foreground">
              İlk tahmininizi yaptığınızda ülke, mevki, yaş, boy, lig ve kulüp ipuçları burada görünür.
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
                    <PlayerAvatar
                      name={ev.guess.name}
                      photoPath={ev.guess.photoPath}
                      size="md"
                      className="h-8 w-8"
                    />
                    <span className="truncate text-sm font-semibold text-foreground">
                      {ev.guess.name}
                    </span>
                  </div>
                  <span
                    className={cn(
                      "shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-medium",
                      pillStatusClasses(ev.clubStatus),
                    )}
                  >
                    {ev.guess.club}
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
                  <div
                    className={cn(
                      "flex items-center justify-between rounded-xl border px-3 py-1.5 font-semibold",
                      pillStatusClasses(ev.positionStatus),
                    )}
                  >
                    <span className="text-[11px] opacity-75">Mevki</span>
                    <span>{ev.guess.position}</span>
                  </div>
                  <div
                    className={cn(
                      "flex items-center justify-between rounded-xl border px-3 py-1.5 font-mono-num font-semibold",
                      pillStatusClasses(ev.ageStatus),
                    )}
                  >
                    <span className="font-sans text-[11px] opacity-75">Yaş</span>
                    <span className="inline-flex items-center gap-1">
                      {ev.age}
                      <DirectionArrowIcon dir={ev.ageDir} />
                    </span>
                  </div>
                  <div
                    className={cn(
                      "flex items-center justify-between rounded-xl border px-3 py-1.5 font-mono-num font-semibold",
                      pillStatusClasses(ev.heightStatus),
                    )}
                  >
                    <span className="font-sans text-[11px] opacity-75">Boy</span>
                    <span className="inline-flex items-center gap-1">
                      {ev.guess.heightCm} cm
                      <DirectionArrowIcon dir={ev.heightDir} />
                    </span>
                  </div>
                  <div
                    className={cn(
                      "col-span-2 flex items-center justify-between rounded-xl border px-3 py-1.5 font-medium",
                      pillStatusClasses(ev.leagueStatus),
                    )}
                  >
                    <span className="text-[11px] opacity-75">Lig</span>
                    <span className="truncate">{ev.guess.league}</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="border-t border-border/70 px-5 py-3 text-xs text-muted-foreground">
        ↑ / ↓ aranan futbolcunun yaşı veya boyu daha yüksek / düşük · Doğru lig ve kulüp yeşil vurgulanır
      </div>
    </Card>
  );
}
