# Domain Glossary

Shared vocabulary across **Arma — Futbol Bilgi Oyunları** to keep interfaces, seams, and domain logic consistent.

## Core Concepts

- **QuizSession (`src/lib/quizSession.ts`, `src/hooks/useQuizSession.ts`)**: The unified single-player 5-attempt quiz state machine supporting both **Classic** (10 rounds + summary scorecard) and **Endless** modes, descending attempt scoring (`500 → 400 → 300 → 200 → 100`), streak tracking, hints, skips, and the click-to-continue reveal invariant. All playable quiz modes (`Arma Bilmece`, `Futbolcu Bilmece`, `Kariyer Zinciri`) sit behind this seam.
- **RevealMode (`Piksel` | `Zoom-Out`)**: Visual concealment strategy inside `OpticalCrestVault`:
  - **Piksel**: Box-filter area-averaged mosaic progression across 5 visibility levels.
  - **Zoom-Out**: Concentric circular aperture expanding ring-by-ring from the center core outward, optionally rendering text-free crest assets (`zoomLogoPath`) while playing.
- **CareerChain / Kariyer Zinciri (`src/data/careers.ts`, `src/lib/careerGame.ts`)**: Chronological transfer timeline of `CareerStop` entries (club name, optional verified `clubId` crest or monogram shield, year span, and `loan` flag) paired with progressive bio unlocks (`Mevki → Ülke → Yaş & Boy → Baş Harfler`).
- **SearchCombobox (`src/components/SearchCombobox.tsx`)**: Accessible name-only autocomplete seam shared by `ClubCombobox` and `PlayerCombobox` with `/` keyboard shortcut and arrow/Enter navigation, preventing country/club/league metadata leaks in search dropdowns.
- **DeductionTable (`DeductionTable.tsx`, `PlayerDeductionTable.tsx`)**: Row-by-row feedback table showing exact (`Doğru`), close (`Yakın`), and miss (`Farklı`) comparisons against the hidden club or footballer.
- **PoolFilter (`LeagueKey` | `"all"`)**: League subset selector in **Arma Bilmece** filtering the 254-club dataset across 19 countries (including Premier League + EFL Championship and Americas Top 5 clubs).
- **Top 100 Career Roster (`src/data/topClubs.ts`, `src/data/careerRoster/*`)**: Curated 600+ active and retired footballers covering all 100 biggest world clubs (`TOP_100_CLUB_IDS`) with verified `clubId` links and optional `youth` flags to distinguish academy spells from senior appearances.
- **Ortak Oyuncu (`src/lib/commonPlayerGame.ts`, `src/components/CommonPlayerView.tsx`)**: Hardcore single-guess streak game where the user chooses Club A, the Bot randomly chooses a valid partner Club B (guaranteed ≥ 1 common senior player), and the user identifies a footballer who played senior football for both clubs.

