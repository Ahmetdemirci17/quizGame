# Arma — Architecture

## Overview
**Arma** is an Apple-inspired Turkish football quiz hub (`Ana Sayfa` landing page with 6 game cards: 4 complete playable games — **Arma Bilmece**, **Futbolcu Bilmece**, **Kariyer Zinciri**, and **Ortak Oyuncu** — plus 2 upcoming previews), built with React 19, TypeScript, Vite 6, Tailwind CSS v4, and shadcn/ui (Radix UI primitives).

## Directory Structure & Deep Modules
- `public/logos/*.png` — 254 verified local 500×500 transparent PNG official club crests across 19 countries (Türkiye Süper Lig, England Premier League & EFL Championship, Spain LaLiga, Italy Serie A, Germany Bundesliga, France Ligue 1, Top 5 Brazil Brasileirão, Top 5 Argentina Liga Profesional, Top 5 USA MLS, Top 5 Mexico Liga MX, Azerbaijan Premyer Liqa, Saudi Pro League, Netherlands Eredivisie, Portugal Primeira Liga, Belgium Pro League, Scotland Premiership, Top 3 Greece Super League, Ukraine, Croatia).
- `public/logos-zoom/*.png` — Verified text-free Zoom-Out crest variants displayed strictly while playing in Zoom-Out mode (`OpticalCrestVault` restores the authentic original crest upon reveal and in Piksel mode).
- `public/players/*.jpg|png` — Verified local portrait photographs of 64 world and Süper Lig footballers used by **Futbolcu Bilmece**.
- `src/data/clubs.ts`, `src/data/topClubs.ts`, `src/data/players.ts`, `src/data/careers.ts`, `src/data/careerRoster/*` — Typed datasets for 254 clubs, canonical `TOP_100_CLUB_IDS` (100 biggest world clubs), 64 portrait footballers, and 600+ curated active & retired multi-club career timelines (`CAREER_ROSTER` / `CAREER_PATHS`).
- `src/lib/quizSession.ts` & `src/hooks/useQuizSession.ts` — Shared 5-attempt game-loop state module & React adapter used across **Arma Bilmece**, **Futbolcu Bilmece**, and **Kariyer Zinciri**.
- `src/lib/geo.ts`, `src/lib/playerGame.ts`, `src/lib/careerGame.ts`, `src/lib/commonPlayerGame.ts` — Pure domain engines for club geo/attribute deduction, footballer clue evaluation, Top-100 career filtering, and the inverted senior-appearance club-player graph + Hardcore Bot engine for **Ortak Oyuncu**.
- `src/components/SearchCombobox.tsx` — Shared accessible `<search>` autocomplete seam adapted by `ClubCombobox.tsx` and `PlayerCombobox.tsx` (with spoiler-free `hideClubInfo` option).
- `src/components/PlayerAvatar.tsx` — Shared footballer avatar rendering verified portraits or deterministic Apple-styled monogram circles for portrait-less career legends.
- `src/components/HomePage.tsx` — Apple-grade landing & 6-card game hub (4 playable games + 2 upcoming `Yakında` cards).
- `src/components/OpticalCrestVault.tsx` — Shared Canvas visual puzzle stage supporting 2 instant-switchable reveal modes (`Piksel` mosaic & concentric ring `Zoom-Out`) for both club crests and footballer portraits.
- `src/components/CareerTimelineCard.tsx` & `src/components/CareerChainView.tsx` — **Kariyer Zinciri** chronological transfer chain card, pool filter pills (`Tümü`, `Aktif`, `Efsaneler`, `Süper Lig`), & game view.
- `src/components/CommonPlayerView.tsx` — **Ortak Oyuncu** Bot-matchup Hardcore single-guess streak game view.
- `src/components/PlayerQuizView.tsx` & `src/components/PlayerDeductionTable.tsx` — **Futbolcu Bilmece** view & shared 7-column footballer deduction table.
- `src/components/DeductionTable.tsx`, `RoundRail.tsx`, `CountryFlag.tsx`, `GameSummaryDialog.tsx`, `HowToPlayDialog.tsx` — Shared & club quiz UI modules.
