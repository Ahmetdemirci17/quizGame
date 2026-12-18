import type { Player } from "@/data/players";
import { searchPlayers } from "@/lib/playerGame";
import { CountryFlag } from "@/components/CountryFlag";
import { SearchCombobox } from "@/components/SearchCombobox";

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
  return (
    <SearchCombobox
      items={players}
      guessedIds={guessedIds}
      disabled={disabled}
      label="Futbolcu ara ve tahmin et"
      listboxLabel="Futbolcu önerileri"
      placeholder="Futbolcu ara (ör. Messi, Arda Güler, Osimhen)..."
      emptyLabel="ile eşleşen futbolcu bulunamadı."
      getId={(player) => player.id}
      search={searchPlayers}
      onSubmitItem={onSubmitPlayer}
      renderLeading={(player) => <CountryFlag code={player.countryCode} className="h-4 w-6" />}
      getTitle={(player) => player.name}
      getSubtitle={(player) => `${player.club} · ${player.position}`}
      getTrailingBadge={(player) => player.league}
    />
  );
}
