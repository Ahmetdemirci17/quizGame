import { useEffect, useId, useMemo, useRef, useState, type ReactNode } from "react";
import { ArrowRight, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface SearchComboboxProps<T> {
  items: readonly T[];
  guessedIds: ReadonlySet<string>;
  disabled: boolean;
  label: string;
  listboxLabel: string;
  placeholder: string;
  emptyLabel: string;
  submitLabel?: string;
  getId: (item: T) => string;
  search: (items: readonly T[], query: string, excluded: ReadonlySet<string>, limit?: number) => T[];
  onSubmitItem: (item: T) => void;
  renderLeading?: (item: T, isHighlighted: boolean) => ReactNode;
  getTitle: (item: T) => string;
  getSubtitle: (item: T) => string;
  getTrailingBadge: (item: T) => string;
}

/**
 * Shared accessible combobox with `/` keyboard shortcut, arrow navigation, and click-outside handling.
 */
export function SearchCombobox<T>({
  items,
  guessedIds,
  disabled,
  label,
  listboxLabel,
  placeholder,
  emptyLabel,
  submitLabel = "Tahmin Et",
  getId,
  search,
  onSubmitItem,
  renderLeading,
  getTitle,
  getSubtitle,
  getTrailingBadge,
}: SearchComboboxProps<T>) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<T | null>(null);
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const inputId = useId();
  const listboxId = useId();

  const suggestions = useMemo(
    () => search(items, query, guessedIds, 8),
    [items, query, guessedIds, search],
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

  function commitSelection(item: T) {
    if (disabled) return;
    onSubmitItem(item);
    setQuery("");
    setSelected(null);
    setOpen(false);
    inputRef.current?.focus();
  }

  function handleFormSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (disabled) return;
    if (selected && !guessedIds.has(getId(selected))) {
      commitSelection(selected);
      return;
    }
    if (suggestions.length > 0) {
      const candidate = suggestions[activeIndex] ?? suggestions[0];
      if (candidate) commitSelection(candidate);
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (disabled || e.nativeEvent.isComposing) return;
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
      ? `${listboxId}-opt-${getId(suggestions[activeIndex])}`
      : undefined;

  return (
    <search ref={containerRef} className="relative block">
      <label htmlFor={inputId} className="sr-only">
        {label}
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
            name="search-guess"
            type="text"
            role="combobox"
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            enterKeyHint="search"
            disabled={disabled}
            value={query}
            aria-expanded={open && !disabled}
            aria-controls={listboxId}
            aria-autocomplete="list"
            aria-activedescendant={activeOptionId}
            placeholder={placeholder}
            onFocus={() => {
              if (!disabled) setOpen(true);
            }}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelected(null);
              setOpen(true);
            }}
            onKeyDown={handleKeyDown}
            className="h-12 w-full rounded-full bg-surface-well pl-11 pr-11 text-base sm:text-sm text-foreground placeholder:text-muted-foreground/80 transition-all focus:bg-card focus:ring-2 focus:ring-primary/35 disabled:cursor-not-allowed disabled:opacity-50"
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
          <span>{submitLabel}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Button>
      </form>

      {open && !disabled && (
        <div
          id={listboxId}
          role="listbox"
          aria-label={listboxLabel}
          className="absolute right-0 left-0 z-40 mt-2 max-h-72 overflow-y-auto rounded-2xl border border-border bg-popover/98 p-1.5 shadow-2xl backdrop-blur-xl"
        >
          {suggestions.length === 0 ? (
            <p className="px-4 py-5 text-center text-xs text-muted-foreground">
              &ldquo;{query}&rdquo; {emptyLabel}
            </p>
          ) : (
            suggestions.map((item, idx) => {
              const id = getId(item);
              const isHighlighted = idx === activeIndex;
              return (
                <button
                  key={id}
                  id={`${listboxId}-opt-${id}`}
                  type="button"
                  role="option"
                  aria-selected={isHighlighted}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onMouseDown={(e) => {
                    e.preventDefault();
                    commitSelection(item);
                  }}
                  className={cn(
                    "flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors cursor-pointer",
                    isHighlighted
                      ? "bg-primary text-primary-foreground"
                      : "text-popover-foreground hover:bg-surface-well",
                  )}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {renderLeading?.(item, isHighlighted)}
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold">{getTitle(item)}</p>
                      <p
                        className={cn(
                          "truncate text-xs",
                          isHighlighted ? "text-primary-foreground/80" : "text-muted-foreground",
                        )}
                      >
                        {getSubtitle(item)}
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
                    {getTrailingBadge(item)}
                  </span>
                </button>
              );
            })
          )}
        </div>
      )}
    </search>
  );
}
