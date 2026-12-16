import { useEffect, useId, useMemo, useRef, useState } from "react";
import { ArrowRight, Search } from "lucide-react";
import type { Player } from "@/data/players";
import { searchPlayers } from "@/lib/playerGame";
import { CountryFlag } from "@/components/CountryFlag";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface PlayerComboboxProps {
  players: readonly Player[];
  guessedIds: ReadonlySet<string>;
  disabled: boolean;
  onSubmitPlayer: (player: Player) => void;
}

export function PlayerCombobox({
  players,
  guessedIds,
  disabled,
  onSubmitPlayer,
}: PlayerComboboxProps) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Player | null>(null);
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const inputId = useId();
  const listboxId = useId();

  const suggestions = useMemo(
    () => searchPlayers(players, query, guessedIds, 8),
    [players, query, guessedIds],
  );

  useEffect(() => {
    setActiveIndex(0);
  }, [suggestions.length, query]);

  useEffect(() => {
    if (disabled) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key !== "/") return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }
      e.preventDefault();
      inputRef.current?.focus();
      setOpen(true);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [disabled]);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  function commitSelection(player: Player) {
    if (disabled) return;
    onSubmitPlayer(player);
    setQuery("");
    setSelected(null);
    setOpen(false);
    inputRef.current?.focus();
  }

  function handleFormSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (disabled) return;
    if (selected && !guessedIds.has(selected.id)) {
      commitSelection(selected);
      return;
    }
    if (suggestions.length > 0) {
      const candidate = suggestions[activeIndex] ?? suggestions[0];
      if (candidate) commitSelection(candidate);
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (disabled) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpen(true);
      setActiveIndex((prev) =>
        suggestions.length === 0 ? 0 : (prev + 1) % suggestions.length,
      );
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setOpen(true);
      setActiveIndex((prev) =>
        suggestions.length === 0
          ? 0
          : (prev - 1 + suggestions.length) % suggestions.length,
      );
    } else if (e.key === "Escape") {
      setOpen(false);
    } else if (e.key === "Enter" && open && suggestions.length > 0) {
      e.preventDefault();
      const target = suggestions[activeIndex] ?? suggestions[0];
      if (target) commitSelection(target);
    }
  }

  const activeOptionId =
    open && suggestions[activeIndex]
      ? `${listboxId}-opt-${suggestions[activeIndex].id}`
      : undefined;

  return (
    <div ref={containerRef} className="relative">
      <label htmlFor={inputId} className="sr-only">
        Futbolcu ara ve tahmin et
      </label>

      <form onSubmit={handleFormSubmit} className="flex flex-col sm:flex-row gap-2.5">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            id={inputId}
            type="text"
            role="combobox"
            autoComplete="off"
            spellCheck={false}
            disabled={disabled}
            value={query}
            aria-expanded={open && !disabled}
            aria-controls={listboxId}
            aria-autocomplete="list"
            aria-activedescendant={activeOptionId}
            placeholder="Futbolcu ara (ör. Messi, Arda Güler, Osimhen)..."
            onFocus={() => {
              if (!disabled) setOpen(true);
            }}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelected(null);
              setOpen(true);
            }}
            onKeyDown={handleKeyDown}
            className="h-12 w-full rounded-full bg-surface-well pl-11 pr-11 text-sm text-foreground placeholder:text-muted-foreground/80 transition-all focus:bg-card focus:ring-2 focus:ring-primary/35 disabled:cursor-not-allowed disabled:opacity-50"
          />
          {!disabled && !query && (
            <kbd
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 right-4 hidden -translate-y-1/2 rounded-full bg-card px-2 py-0.5 font-mono-num text-[11px] font-medium text-muted-foreground shadow-xs sm:inline-block"
            >
              /
            </kbd>
          )}
        </div>

        <Button
          type="submit"
          size="lg"
          disabled={disabled || (suggestions.length === 0 && !selected)}
          className="h-12 px-6 shrink-0"
        >
          <span>Tahmin Et</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Button>
      </form>

      {open && !disabled && (
        <div
          id={listboxId}
          role="listbox"
          aria-label="Futbolcu önerileri"
          className="absolute right-0 left-0 z-40 mt-2 max-h-72 overflow-y-auto rounded-2xl border border-border bg-popover/98 p-1.5 shadow-2xl backdrop-blur-xl"
        >
          {suggestions.length === 0 ? (
            <p className="px-4 py-5 text-center text-xs text-muted-foreground">
              &ldquo;{query}&rdquo; ile eşleşen futbolcu bulunamadı.
            </p>
          ) : (
            suggestions.map((player, idx) => {
              const isHighlighted = idx === activeIndex;
              return (
                <button
                  key={player.id}
                  id={`${listboxId}-opt-${player.id}`}
                  type="button"
                  role="option"
                  aria-selected={isHighlighted}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onMouseDown={(e) => {
                    e.preventDefault();
                    commitSelection(player);
                  }}
                  className={cn(
                    "flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors cursor-pointer",
                    isHighlighted
                      ? "bg-primary text-primary-foreground"
                      : "text-popover-foreground hover:bg-surface-well",
                  )}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <CountryFlag code={player.countryCode} className="h-4 w-6" />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold">{player.name}</p>
                      <p
                        className={cn(
                          "truncate text-xs",
                          isHighlighted ? "text-primary-foreground/80" : "text-muted-foreground",
                        )}
                      >
                        {player.club} · {player.position}
                      </p>
                    </div>
                  </div>
                  <span
                    className={cn(
                      "shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-medium",
                      isHighlighted
                        ? "bg-white/20 text-white"
                        : "bg-surface-well text-muted-foreground",
                    )}
                  >
                    {player.league}
                  </span>
                </button>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}
