# Arma — Architecture

## Overview
**Arma** is an Apple-inspired Turkish football quiz hub (`Ana Sayfa` landing page with 6 game cards: 3 complete playable games — **Arma Bilmece**, **Futbolcu Bilmece**, and **Kariyer Zinciri** — plus 3 upcoming previews), built with React 19, TypeScript, Vite 6, Tailwind CSS v4, and shadcn/ui (Radix UI primitives).

## Directory Structure & Deep Modules
- `public/logos/*.png` — 254 verified local 500×500 transparent PNG official club crests across 19 countries (Türkiye Süper Lig, England Premier League & EFL Championship, Spain LaLiga, Italy Serie A, Germany Bundesliga, France Ligue 1, Top 5 Brazil Brasileirão, Top 5 Argentina Liga Profesional, Top 5 USA MLS, Top 5 Mexico Liga MX, Azerbaijan Premyer Liqa, Saudi Pro League, Netherlands Eredivisie, Portugal Primeira Liga, Belgium Pro League, Scotland Premiership, Top 3 Greece Super League, Ukraine, Croatia).
- `public/logos-zoom/*.png` — Verified text-free Zoom-Out crest variants (9 major clubs) displayed strictly while playing in Zoom-Out mode (`OpticalCrestVault` restores the authentic original crest upon reveal and in Piksel mode).
- `public/players/*.jpg|png` — Verified local portrait photographs of 64 world and Süper Lig footballers.
- `src/data/clubs.ts`, `src/data/players.ts`, `src/data/careers.ts` — Typed datasets for 254 clubs, 64 footballers, and 48 multi-club career timelines (`CAREER_PATHS`).
- `src/lib/quizSession.ts` & `src/hooks/useQuizSession.ts` — Shared 5-attempt game-loop state module & React adapter used across all 3 playable games (**Arma Bilmece**, **Futbolcu Bilmece**, **Kariyer Zinciri**).
- `src/lib/geo.ts`, `src/lib/playerGame.ts`, `src/lib/careerGame.ts` — Pure domain engines for club geo/attribute deduction, footballer clue evaluation, chronological career clue progression, scoring (`500 → 100`), and Turkish name-only search.
- `src/components/SearchCombobox.tsx` — Shared keyboard-navigable autocomplete seam adapted by `ClubCombobox.tsx` and `PlayerCombobox.tsx`.
- `src/components/HomePage.tsx` — Apple-grade landing & 6-card game hub (3 playable games + 3 upcoming `Yakında` cards).
- `src/components/OpticalCrestVault.tsx` — Shared Canvas visual puzzle stage supporting 2 instant-switchable reveal modes (`Piksel` mosaic & concentric ring `Zoom-Out`) for both club crests and footballer portraits.
- `src/components/CareerTimelineCard.tsx` & `src/components/CareerChainView.tsx` — **Kariyer Zinciri** chronological transfer chain card & game view.
- `src/components/PlayerQuizView.tsx` & `src/components/PlayerDeductionTable.tsx` — **Futbolcu Bilmece** view & shared 7-column footballer deduction table.
- `src/components/DeductionTable.tsx`, `RoundRail.tsx`, `CountryFlag.tsx`, `GameSummaryDialog.tsx`, `HowToPlayDialog.tsx` — Shared & club quiz UI modules.
