# Arma — Futbol Bilgi Oyunları

Single-player visual deduction football quiz platform built with React 19, TypeScript, Vite, Tailwind CSS v4, and shadcn/ui.

## Games

1. **Arma Bilmece** *(Playable)* — Identify **323 top-flight club crests** across 20 countries (Süper Lig, Premier League, LaLiga, Serie A, Bundesliga, Ligue 1, Eredivisie, Primeira Liga, Pro League, Premiership, Super League, Brasileirão, Liga Profesional, MLS, Liga MX, Saudi Pro League, Premyer Liqa, and more).
   - 5 attempts per round with descending scoring (`500 → 400 → 300 → 200 → 100`) in **10-Round** or **Endless** mode.
   - Deduction telemetry per guess: **Country**, **Founding Year** (`↑/↓`), **Stadium Capacity** (`↑/↓`), **Compass Bearing**, and **Haversine Distance (km)**.
2. **Futbolcu Bilmece** *(Playable)* — Identify **64 world & Süper Lig star footballers** from their portraits using the same 5-attempt scoring and **Country, Position, Age, Height, League, and Club** clues.
3. **Upcoming Modes** — *Stadyum Bilmece*, *Transfer Zinciri*, *Forma Bilmece*, and *Bilgi Düellosu* preview cards on the landing hub.

## Visual Reveal Modes

Switchable directly inside the puzzle panel:
- **Piksel** — True box-filter area-averaged mosaic progression (`5×5 → 8×8 → 12×12 → 17×17 → 24×24` for logos; `6×6 → 9×9 → 13×13 → 19×19 → 28×28` for portraits).
- **Zoom-Out** — Concentric circular ring iris opening outward from the center core (`22% → 38% → 54% → 71% → 86% → 100%`).

## Getting Started

```bash
npm install
npm run dev
```

## Scripts

```bash
npm test        # Unit tests + local asset integrity verification (323 crests, 64 portraits)
npm run typecheck
npm run build
```

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite 6, Tailwind CSS v4, Radix UI / shadcn/ui, Lucide icons
- **Rendering:** HTML5 `<canvas>` progressive pixelation & concentric ring aperture
- **Testing:** Node native TypeScript test runner (`node --experimental-strip-types --test`)
