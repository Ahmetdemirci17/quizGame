import { searchPlayers, type PlayerLike } from "@/lib/playerGame";
import { CountryFlag } from "@/components/CountryFlag";
import { SearchCombobox } from "@/components/SearchCombobox";

interface PlayerComboboxProps<T extends PlayerLike> {
  players: readonly T[];
  guessedIds: ReadonlySet<string>;
  disabled: boolean;
  onSubmitPlayer: (player: T) => void;
  /** Hides current club & league in dropdown items so Ortak Oyuncu never leaks club clues. */
  hideClubInfo?: boolean;
  placeholder?: string;
  submitLabel?: string;
  label?: string;
}

export function PlayerCombobox<T extends PlayerLike>({
  players,
  guessedIds,
  disabled,
  onSubmitPlayer,
  hideClubInfo = false,
  placeholder = "Futbolcu ara (ör. Messi, Zidane, Arda Güler, Drogba)...",
  submitLabel = "Tahmin Et",
  label = "Futbolcu ara ve tahmin et",
}: PlayerComboboxProps<T>) {
  return (
    <SearchCombobox
      items={players}
      guessedIds={guessedIds}
      disabled={disabled}
      label={label}
      listboxLabel="Futbolcu önerileri"
      placeholder={placeholder}
      emptyLabel="ile eşleşen futbolcu bulunamadı."
      submitLabel={submitLabel}
      getId={(player) => player.id}
      search={searchPlayers}
      onSubmitItem={onSubmitPlayer}
      renderLeading={(player) => <CountryFlag code={player.countryCode} className="h-4 w-6" />}
      getTitle={(player) => player.name}
      getSubtitle={(player) =>
        hideClubInfo
          ? `${player.country} · ${player.position}`
          : player.isRetired
            ? `Emekli · ${player.position}`
            : `${player.club} · ${player.position}`
      }
      getTrailingBadge={(player) =>
        hideClubInfo
          ? player.isRetired
            ? "Efsane"
            : "Aktif"
          : player.isRetired
            ? "Efsane"
            : player.league
      }
    />
  );
}
