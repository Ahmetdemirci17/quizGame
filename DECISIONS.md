# Technical Decisions

## 1. Global Top-Flight Club Coverage & Local Verified Logos (245 Clubs)
- **Decision:** Maintain a focused 245-club pool across 19 countries (full European top divisions, Süper Lig, Saudi Pro League, Azerbaijan Premyer Liqa, plus strictly the Top 5 biggest clubs each from Brazil, Argentina, Mexico, and USA/MLS), storing every verified 500×500 transparent PNG locally in `public/logos/`.
- **Rationale:** Balances complete European/Turkish coverage with the most iconic Americas clubs while guaranteeing 100% offline/local image reliability, zero CORS canvas errors, and deterministic PNG integrity verification in `npm test`.

## 2. Apple-Inspired Calm Visual Language (Porcelain Light + Space Graphite Dark)
- **Decision:** Replace sharp `0px` angular/brutalist styling with continuous organic curves (`rounded-3xl` floating cards, `rounded-full` pill buttons/tabs, translucent frosted glass header, `#F5F5F7` / `#FFFFFF` / `#1D1D1F` / `#0071E3` Apple Daylight default with `#0C0C0E` / `#161618` / `#0A84FF` Apple Dark toggle, sentence-case typography, and soft Apple HIG semantic colors).
- **Rationale:** Directly honors user preference for a serene, eye-friendly, Apple.com-grade professional interface with balanced two-column desktop layout and zero visual harshness.

## 3. Two In-Panel Reveal Modes & Explicit Click-to-Continue Reveal
- **Decision:** Render crests and player portraits onto HTML5 `<canvas>` (`OpticalCrestVault`) with a compact in-panel switcher offering two distinct reveal mechanics: **Piksel** (true box-filter area-averaged mosaic `5×5 → 8×8 → 12×12 → 17×17 → 24×24` for logos; `6×6 → 9×9 → 13×13 → 19×19 → 28×28` for portraits, with smooth alpha-coverage edge blending and zero size jumping) and **Zoom-Out** (concentric circular iris opening outward from the center core ring-by-ring across radii `22% → 38% → 54% → 71% → 86% → 100%`). Removed the `Buzlu Karo` frosted-tile mode per user feedback. Keep the revealed logo/portrait and summary card visible until the user explicitly clicks `Sonraki Logo` / `Sonraki Futbolcu`.
- **Rationale:** Concentric circular rings provide a clean, unmistakable center-out progressive reveal that fits the Apple visual aesthetic far better than square frosted tiles, while preventing casual DOM inspection or accidental auto-advance.

## 4. Six-Card Landing Hub, Futbolcu Bilmece & Zoom-Out Text-Free Variants
- **Decision:** Introduce an Apple-styled landing hub (`HomePage`) with 6 structured game cards: 2 fully playable games (`Arma Bilmece` with 245 clubs and `Futbolcu Bilmece` with 64 verified local footballer portraits and Country/Position/Age/Height/League/Club clues) plus 4 `Yakında gelecek` preview cards (`Stadyum Bilmece`, `Transfer Zinciri`, `Forma Bilmece`, `Bilgi Düellosu`). Add optional `zoomLogoPath` (`public/logos-zoom/*.png`) for text-free Zoom-Out variants on 9 major crests (`arsenal`, `basaksehir`, `bayern-munich`, `fenerbahce`, `goztepe`, `manchester-city`, `manchester-united`, `newcastle`, `psg`), used strictly during Zoom-Out gameplay while keeping Piksel mode and revealed crests authentic.
- **Rationale:** Turns the single quiz into a cohesive multi-game football deduction platform while avoiding direct club-name spoilers on high-visibility Zoom-Out crests.
