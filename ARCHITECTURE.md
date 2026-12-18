# Arma — Architecture

## Overview
**Arma** is an Apple-inspired Turkish football quiz hub (`Ana Sayfa` landing page with 6 game cards + 2 complete playable games: **Arma Bilmece** and **Futbolcu Bilmece**), built with React 19, TypeScript, Vite 6, Tailwind CSS v4, and shadcn/ui (Radix UI primitives).

## Directory Structure
- `public/logos/*.png` — 245 verified local 500×500 transparent PNG official club crests across 19 countries (Türkiye Süper Lig, England Premier League, Spain LaLiga, Italy Serie A, Germany Bundesliga, France Ligue 1, Top 5 Brazil Brasileirão, Top 5 Argentina Liga Profesional, Top 5 USA MLS, Top 5 Mexico Liga MX, Azerbaijan Premyer Liqa, Saudi Pro League, Netherlands Eredivisie, Portugal Primeira Liga, Belgium Pro League, Scotland Premiership, Greece Super League, Ukraine, Croatia).
- `public/logos-zoom/*.png` — Verified text-free Zoom-Out crest variants (9 major clubs) displayed strictly while playing in Zoom-Out mode (`OpticalCrestVault` restores the authentic original crest upon reveal and in Piksel mode).
- `public/players/*.jpg|png` — Verified local portrait photographs of 64 world and Süper Lig footballers.
- `src/data/clubs.ts` & `src/data/players.ts` — Typed datasets with verified local asset paths, Turkish names, aliases, and accurate sports metadata.
- `src/lib/geo.ts` & `src/lib/playerGame.ts` — Pure game engines for club geo/attribute deduction and player attribute deduction, scoring (`500 → 100`), and Turkish search normalization.
- `src/components/HomePage.tsx` — Apple-grade landing & 6-card game hub (2 playable games + 4 upcoming `Yakında` game cards).
- `src/components/OpticalCrestVault.tsx` — Shared Canvas visual puzzle stage supporting 2 instant-switchable reveal modes (`Piksel` mosaic & concentric ring `Zoom-Out`) for both club crests and footballer portraits.
- `src/components/PlayerQuizView.tsx`, `PlayerCombobox.tsx`, `PlayerDeductionTable.tsx` — Full Futbolcu Bilmece game mode.
- `src/components/ClubCombobox.tsx`, `DeductionTable.tsx`, `RoundRail.tsx`, `CountryFlag.tsx`, `GameSummaryDialog.tsx`, `HowToPlayDialog.tsx` — Shared & club quiz UI modules.
