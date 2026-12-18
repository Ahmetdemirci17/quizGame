import type { Club } from "@/data/clubs";
import { searchClubs } from "@/lib/geo";
import { CountryFlag } from "@/components/CountryFlag";
import { SearchCombobox } from "@/components/SearchCombobox";

interface ClubComboboxProps {
  clubs: readonly Club[];
  guessedIds: ReadonlySet<string>;
  disabled: boolean;
  onSubmitClub: (club: Club) => void;
}

export function ClubCombobox({
  clubs,
  guessedIds,
  disabled,
  onSubmitClub,
}: ClubComboboxProps) {
  return (
    <SearchCombobox
      items={clubs}
      guessedIds={guessedIds}
      disabled={disabled}
      label="Kulüp ara ve tahmin et"
      listboxLabel="Kulüp önerileri"
      placeholder="Kulüp ara (ör. Galatasaray, Real Madrid, Arsenal)..."
      emptyLabel="ile eşleşen kulüp bulunamadı."
      getId={(club) => club.id}
      search={searchClubs}
      onSubmitItem={onSubmitClub}
      renderLeading={(club) => <CountryFlag code={club.countryCode} className="h-4 w-6" />}
      getTitle={(club) => club.name}
      getSubtitle={(club) => `${club.city}, ${club.country}`}
      getTrailingBadge={(club) => club.league}
    />
  );
}
