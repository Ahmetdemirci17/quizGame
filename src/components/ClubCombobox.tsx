import type { Club } from "@/data/clubs";
import { searchClubs } from "@/lib/geo";
import { CountryFlag } from "@/components/CountryFlag";
import { SearchCombobox } from "@/components/SearchCombobox";

interface ClubComboboxProps {
  clubs: readonly Club[];
  guessedIds: ReadonlySet<string>;
  disabled: boolean;
  onSubmitClub: (club: Club) => void;
  /** Shows official club crests in the dropdown (keep false in Arma Bilmece logo puzzle). */
  showCrest?: boolean;
  placeholder?: string;
  submitLabel?: string;
  label?: string;
}

export function ClubCombobox({
  clubs,
  guessedIds,
  disabled,
  onSubmitClub,
  showCrest = false,
  placeholder = "Kulüp ara (ör. Galatasaray, Real Madrid, Arsenal)...",
  submitLabel = "Tahmin Et",
  label = "Kulüp ara ve tahmin et",
}: ClubComboboxProps) {
  return (
    <SearchCombobox
      items={clubs}
      guessedIds={guessedIds}
      disabled={disabled}
      label={label}
      listboxLabel="Kulüp önerileri"
      placeholder={placeholder}
      emptyLabel="ile eşleşen kulüp bulunamadı."
      submitLabel={submitLabel}
      getId={(club) => club.id}
      search={searchClubs}
      onSubmitItem={onSubmitClub}
      renderLeading={(club) =>
        showCrest ? (
          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-card p-1 shadow-xs">
            <img
              src={club.logoPath}
              alt=""
              width={20}
              height={20}
              className="h-5 w-5 object-contain"
            />
          </div>
        ) : (
          <CountryFlag code={club.countryCode} className="h-4 w-6" />
        )
      }
      getTitle={(club) => club.name}
      getSubtitle={(club) => `${club.city}, ${club.country}`}
      getTrailingBadge={(club) => club.league}
    />
  );
}
