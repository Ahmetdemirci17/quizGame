import { useEffect, useRef, useState } from "react";
import { CircleDot, Eye, Grid2x2, SkipForward } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getPotentialPoints, MAX_ATTEMPTS } from "@/lib/geo";
import { cn } from "@/lib/utils";

import type { RoundStatus } from "@/lib/quizSession";

export type RevealMode = "pixel" | "zoom";
export type { RoundStatus };

// 5-stage difficulty curves (true area-averaged mosaic matching futbolquiz palette feel)
const LOGO_PIXEL_LEVELS = [5, 8, 12, 17, 24] as const;
const PORTRAIT_PIXEL_LEVELS = [6, 9, 13, 19, 28] as const;
// Concentric circle ring ratios (center core -> expanding rings outward -> full reveal)
const RING_RADIUS_RATIOS = [0.22, 0.38, 0.54, 0.71, 0.86] as const;

interface TightBounds {
  sx: number;
  sy: number;
  sw: number;
  sh: number;
}

function detectTightBounds(img: HTMLImageElement, mediaType: "logo" | "portrait"): TightBounds {
  const w = img.naturalWidth;
  const h = img.naturalHeight;

  if (mediaType === "portrait") {
    // Center-top square crop focused on head & shoulders
    const side = Math.min(w, h);
    const sx = Math.round((w - side) / 2);
    const sy = Math.round(Math.min((h - side) * 0.18, h - side));
    return { sx: Math.max(0, sx), sy: Math.max(0, sy), sw: side, sh: side };
  }

  const probeSize = 200;
  const probe = document.createElement("canvas");
  probe.width = probeSize;
  probe.height = probeSize;
  const pctx = probe.getContext("2d", { willReadFrequently: true });
  if (!pctx) return { sx: 0, sy: 0, sw: w, sh: h };

  pctx.clearRect(0, 0, probeSize, probeSize);
  pctx.drawImage(img, 0, 0, probeSize, probeSize);
  const { data } = pctx.getImageData(0, 0, probeSize, probeSize);

  let minX = probeSize;
  let minY = probeSize;
  let maxX = -1;
  let maxY = -1;

  for (let y = 0; y < probeSize; y++) {
    for (let x = 0; x < probeSize; x++) {
      if (data[(y * probeSize + x) * 4 + 3] > 20) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }

  if (maxX < minX || maxY < minY) {
    return { sx: 0, sy: 0, sw: w, sh: h };
  }

  const scaleX = w / probeSize;
  const scaleY = h / probeSize;
  return {
    sx: Math.floor(minX * scaleX),
    sy: Math.floor(minY * scaleY),
    sw: Math.max(1, Math.ceil((maxX - minX + 1) * scaleX)),
    sh: Math.max(1, Math.ceil((maxY - minY + 1) * scaleY)),
  };
}

interface OpticalCrestVaultProps {
  mediaKey: string;
  imagePath: string;
  zoomImagePath?: string;
  revealedLabel: string;
  mediaType?: "logo" | "portrait";
  revealMode: RevealMode;
  onRevealModeChange: (mode: RevealMode) => void;
  isDarkTheme: boolean;
  attemptsUsed: number;
  focusLevel: number; // 1..5
  roundStatus: RoundStatus;
  roundNumber: number;
  totalRounds: number | null;
  pointsAwarded: number;
  canRevealHint: boolean;
  nextPointsIfHint: number;
  onRevealHint: () => void;
  onSkipRound: () => void;
}

const MODE_OPTIONS: ReadonlyArray<{
  key: RevealMode;
  label: string;
  icon: typeof Grid2x2;
}> = [
  { key: "pixel", label: "Piksel", icon: Grid2x2 },
  { key: "zoom", label: "Zoom-Out", icon: CircleDot },
];

export function OpticalCrestVault({
  mediaKey,
  imagePath,
  zoomImagePath,
  revealedLabel,
  mediaType = "logo",
  revealMode,
  onRevealModeChange,
  isDarkTheme,
  attemptsUsed,
  focusLevel,
  roundStatus,
  roundNumber,
  totalRounds,
  pointsAwarded,
  canRevealHint,
  nextPointsIfHint,
  onRevealHint,
  onSkipRound,
}: OpticalCrestVaultProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [imgLoaded, setImgLoaded] = useState(false);
  const imageRef = useRef<HTMLImageElement | null>(null);
  const boundsRef = useRef<TightBounds | null>(null);
  const prevZoomStateRef = useRef<{ key: string; radius: number } | null>(null);

  const isRevealed = roundStatus !== "playing";
  const effectiveImagePath =
    !isRevealed && revealMode === "zoom" && zoomImagePath ? zoomImagePath : imagePath;
  const clampedFocus = Math.min(Math.max(focusLevel, 1), MAX_ATTEMPTS);
  const remaining = Math.max(0, MAX_ATTEMPTS - attemptsUsed);
  const currentPotential = getPotentialPoints(attemptsUsed);
  const nextPotential = getPotentialPoints(attemptsUsed + 1);

  useEffect(() => {
    setImgLoaded(false);
    boundsRef.current = null;
    let cancelled = false;
    const img = new Image();
    img.decoding = "async";
    img.onload = () => {
      if (cancelled) return;
      imageRef.current = img;
      boundsRef.current = detectTightBounds(img, mediaType);
      setImgLoaded(true);
    };
    img.onerror = () => {
      if (cancelled) return;
      imageRef.current = null;
      boundsRef.current = null;
      setImgLoaded(false);
    };
    img.src = effectiveImagePath;
    return () => {
      cancelled = true;
    };
  }, [effectiveImagePath, mediaType]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const img = imageRef.current;
    const bounds = boundsRef.current;
    if (!canvas || !img || !bounds || !imgLoaded) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const size = 340;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, size, size);

    const drawSharpContained = (targetCtx: CanvasRenderingContext2D, pad: number) => {
      const maxDraw = size - pad * 2;
      const scale = Math.min(maxDraw / bounds.sw, maxDraw / bounds.sh);
      const drawW = bounds.sw * scale;
      const drawH = bounds.sh * scale;
      const dx = (size - drawW) / 2;
      const dy = (size - drawH) / 2;
      targetCtx.imageSmoothingEnabled = true;
      targetCtx.imageSmoothingQuality = "high";
      targetCtx.drawImage(
        img,
        bounds.sx,
        bounds.sy,
        bounds.sw,
        bounds.sh,
        dx,
        dy,
        drawW,
        drawH,
      );
    };

    const unifiedPad = mediaType === "portrait" ? 14 : 26;

    if (isRevealed) {
      if (mediaType === "portrait") {
        const span = size - unifiedPad * 2;
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(unifiedPad, unifiedPad, span, span, 18);
        ctx.clip();
        drawSharpContained(ctx, unifiedPad);
        ctx.restore();
      } else {
        drawSharpContained(ctx, unifiedPad);
      }
      return;
    }

    // ---- MODE 1: TRUE BOX-FILTER AREA-AVERAGED PIXELATION ----
    if (revealMode === "pixel") {
      const levels = mediaType === "portrait" ? PORTRAIT_PIXEL_LEVELS : LOGO_PIXEL_LEVELS;
      const gridRes = levels[clampedFocus - 1];

      // 1. Render crisp subject onto a normalized 240x240 buffer for exact box-filter averaging
      const srcSize = 240;
      const srcCanvas = document.createElement("canvas");
      srcCanvas.width = srcSize;
      srcCanvas.height = srcSize;
      const sctx = srcCanvas.getContext("2d", { willReadFrequently: true });
      if (!sctx) return;

      sctx.imageSmoothingEnabled = true;
      sctx.imageSmoothingQuality = "high";
      sctx.clearRect(0, 0, srcSize, srcSize);

      const srcScale = Math.min(srcSize / bounds.sw, srcSize / bounds.sh);
      const swDraw = bounds.sw * srcScale;
      const shDraw = bounds.sh * srcScale;
      const sxDraw = (srcSize - swDraw) / 2;
      const syDraw = (srcSize - shDraw) / 2;
      sctx.drawImage(
        img,
        bounds.sx,
        bounds.sy,
        bounds.sw,
        bounds.sh,
        sxDraw,
        syDraw,
        swDraw,
        shDraw,
      );

      const srcPixels = sctx.getImageData(0, 0, srcSize, srcSize).data;
      const span = size - unifiedPad * 2;

      ctx.save();
      if (mediaType === "portrait") {
        ctx.beginPath();
        ctx.roundRect(unifiedPad, unifiedPad, span, span, 18);
        ctx.clip();
      }

      // 2. Average every source pixel inside each mosaic tile (eliminates single-pass aliasing)
      for (let gy = 0; gy < gridRes; gy++) {
        const y0 = Math.floor((gy * srcSize) / gridRes);
        const y1 = Math.max(y0 + 1, Math.floor(((gy + 1) * srcSize) / gridRes));
        const ry0 = Math.floor(unifiedPad + (gy * span) / gridRes);
        const ry1 = Math.floor(unifiedPad + ((gy + 1) * span) / gridRes);

        for (let gx = 0; gx < gridRes; gx++) {
          const x0 = Math.floor((gx * srcSize) / gridRes);
          const x1 = Math.max(x0 + 1, Math.floor(((gx + 1) * srcSize) / gridRes));

          let sumR = 0;
          let sumG = 0;
          let sumB = 0;
          let sumA = 0;
          let count = 0;

          for (let py = y0; py < y1; py++) {
            const rowOffset = py * srcSize * 4;
            for (let px = x0; px < x1; px++) {
              const idx = rowOffset + px * 4;
              const a = srcPixels[idx + 3] / 255;
              sumR += srcPixels[idx] * a;
              sumG += srcPixels[idx + 1] * a;
              sumB += srcPixels[idx + 2] * a;
              sumA += a;
              count++;
            }
          }

          if (count === 0) continue;
          const coverage = sumA / count;

          if (mediaType === "logo") {
            // Drop barely-grazed empty corners; blend partial edges smoothly into stage surface
            if (coverage < 0.08 || sumA <= 0) continue;
            const r = Math.round(sumR / sumA);
            const g = Math.round(sumG / sumA);
            const b = Math.round(sumB / sumA);
            const alpha = Math.min(1, Math.pow(coverage, 0.78));
            ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
          } else {
            const denom = sumA > 0 ? sumA : count;
            const r = Math.round(sumR / denom);
            const g = Math.round(sumG / denom);
            const b = Math.round(sumB / denom);
            ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
          }

          const rx0 = Math.floor(unifiedPad + (gx * span) / gridRes);
          const rx1 = Math.floor(unifiedPad + ((gx + 1) * span) / gridRes);
          ctx.fillRect(rx0, ry0, rx1 - rx0, ry1 - ry0);
        }
      }

      ctx.restore();
      return;
    }

    // ---- MODE 2: CONCENTRIC RING ZOOM-OUT ----
    // Starts with only the core center open inside a circle and expands ring-by-ring outward.
    const cx = size / 2;
    const cy = mediaType === "portrait" ? size * 0.48 : size / 2;
    const outerRadius = 156;
    const pad = mediaType === "portrait" ? 14 : 26;
    const targetRadius = outerRadius * RING_RADIUS_RATIOS[clampedFocus - 1];
    const allBoundaries = [...RING_RADIUS_RATIOS, 1] as const;

    const renderRingFrame = (activeRadius: number) => {
      ctx.clearRect(0, 0, size, size);

      // 1. Draw concentric outer unopened rings from outermost inward
      for (let i = allBoundaries.length - 1; i >= 0; i--) {
        const ringR = outerRadius * allBoundaries[i];
        if (ringR <= activeRadius + 0.5) continue;

        ctx.beginPath();
        ctx.arc(cx, cy, ringR, 0, Math.PI * 2);

        // Subtle stepped concentric porcelain (light) or graphite (dark) rings
        const step = allBoundaries.length - 1 - i; // 0 = outermost, increases inward
        if (isDarkTheme) {
          const lum = 28 + step * 5;
          ctx.fillStyle = `rgb(${lum}, ${lum}, ${lum + 3})`;
        } else {
          const lum = 236 - step * 3;
          ctx.fillStyle = `rgb(${lum}, ${lum + 1}, ${lum + 4})`;
        }
        ctx.fill();

        // Crisp concentric hairline guide for each waiting ring
        ctx.strokeStyle = isDarkTheme
          ? "rgba(255, 255, 255, 0.09)"
          : "rgba(29, 29, 31, 0.085)";
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // 2. Clip to the currently open inner circle and draw crisp logo/portrait center
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, activeRadius, 0, Math.PI * 2);
      ctx.clip();

      ctx.fillStyle = isDarkTheme
        ? "rgba(22, 22, 26, 0.96)"
        : "rgba(255, 255, 255, 0.92)";
      ctx.fillRect(0, 0, size, size);

      drawSharpContained(ctx, pad);
      ctx.restore();

      // 3. Crisp Apple Blue active aperture rim around the revealed circle
      ctx.beginPath();
      ctx.arc(cx, cy, activeRadius, 0, Math.PI * 2);
      ctx.strokeStyle = isDarkTheme
        ? "rgba(10, 132, 255, 0.72)"
        : "rgba(0, 113, 227, 0.58)";
      ctx.lineWidth = 2;
      ctx.stroke();
    };

    const stateKey = `${mediaKey}:${mediaType}`;
    const prev = prevZoomStateRef.current;
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (
      prev &&
      prev.key === stateKey &&
      Math.abs(prev.radius - targetRadius) > 1 &&
      !prefersReducedMotion
    ) {
      const startRadius = prev.radius;
      const durationMs = 300;
      const startTime = performance.now();
      let rafId = 0;

      const tick = (now: number) => {
        const t = Math.min(1, (now - startTime) / durationMs);
        const eased = 1 - Math.pow(1 - t, 3);
        const currentR = startRadius + (targetRadius - startRadius) * eased;
        renderRingFrame(currentR);
        if (t < 1) {
          rafId = requestAnimationFrame(tick);
        } else {
          prevZoomStateRef.current = { key: stateKey, radius: targetRadius };
        }
      };

      rafId = requestAnimationFrame(tick);
      return () => cancelAnimationFrame(rafId);
    }

    renderRingFrame(targetRadius);
    prevZoomStateRef.current = { key: stateKey, radius: targetRadius };
  }, [
    imgLoaded,
    mediaKey,
    effectiveImagePath,
    isRevealed,
    revealMode,
    clampedFocus,
    mediaType,
    isDarkTheme,
  ]);

  return (
    <Card className="flex h-full flex-col justify-between p-6 sm:p-7">
      {/* Serene Apple Score & Attempts Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-muted-foreground">
            {!isRevealed
              ? "Şimdi bilirsen"
              : roundStatus === "won"
                ? "Kazanılan puan"
                : roundStatus === "skipped"
                  ? "Tur pas geçildi"
                  : "Tahmin hakkı doldu"}
          </p>
          <div className="mt-1 flex items-baseline gap-1.5">
            <span
              className={cn(
                "font-display font-mono-num text-[44px] font-bold leading-none tracking-[-0.03em]",
                roundStatus === "won"
                  ? "text-status-exact"
                  : roundStatus === "lost" || roundStatus === "skipped"
                    ? "text-muted-foreground"
                    : "text-foreground",
              )}
            >
              {!isRevealed
                ? currentPotential
                : roundStatus === "won"
                  ? `+${pointsAwarded}`
                  : "0"}
            </span>
            <span className="text-sm font-medium text-muted-foreground">puan</span>
          </div>
          <p className="mt-1.5 text-xs text-muted-foreground">
            {!isRevealed
              ? nextPotential > 0
                ? `Sonraki tahminde ${nextPotential} puan`
                : "Son tahmin hakkı"
              : `${attemptsUsed} / ${MAX_ATTEMPTS} hak kullanıldı`}
          </p>
        </div>

        {/* Attempt Dots & Round Badge */}
        <div className="flex flex-col items-end gap-2">
          <span className="rounded-full bg-surface-well px-3 py-1 font-mono-num text-xs font-medium text-muted-foreground">
            {totalRounds ? `Tur ${roundNumber} / ${totalRounds}` : `Tur #${roundNumber}`}
          </span>
          <div
            className="flex items-center gap-1.5 pt-0.5"
            aria-label={`Kalan hak ${remaining} / ${MAX_ATTEMPTS}`}
          >
            {Array.from({ length: MAX_ATTEMPTS }, (_, idx) => {
              const spent = idx < attemptsUsed;
              const isWinDot = roundStatus === "won" && idx === attemptsUsed - 1;
              return (
                <span
                  key={idx}
                  className={cn(
                    "h-2.5 w-2.5 rounded-full transition-colors duration-200",
                    isWinDot
                      ? "bg-status-exact"
                      : spent
                        ? "bg-status-fail/70"
                        : "bg-primary",
                  )}
                />
              );
            })}
            <span className="ml-1 font-mono-num text-xs font-semibold text-foreground">
              {remaining}/{MAX_ATTEMPTS}
            </span>
          </div>
        </div>
      </div>

      {/* Compact In-Panel Reveal Mode Switcher (Piksel | Zoom-Out) */}
      <div className="mt-4 flex justify-center">
        <div
          role="group"
          aria-label="Görsel gizleme modu"
          className="inline-flex items-center rounded-full bg-surface-well p-1"
        >
          {MODE_OPTIONS.map(({ key, label, icon: Icon }) => {
            const active = revealMode === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => onRevealModeChange(key)}
                aria-pressed={active}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-medium transition-all duration-200 cursor-pointer",
                  active
                    ? "bg-card text-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                <Icon className="h-3 w-3" aria-hidden="true" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Serene Frosted Studio Squircle Pedestal */}
      <div className="my-5 flex flex-1 items-center justify-center">
        <div
          className={cn(
            "relative flex aspect-square w-full max-w-[272px] items-center justify-center overflow-hidden rounded-[28px] bg-surface-well/90 transition-all duration-300",
            roundStatus === "won" && "ring-2 ring-status-exact/40",
            roundStatus === "lost" && "ring-2 ring-status-fail/35",
          )}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-4 rounded-[22px] bg-[radial-gradient(circle,rgba(255,255,255,0.65)_0%,transparent_72%)] dark:bg-[radial-gradient(circle,rgba(255,255,255,0.10)_0%,transparent_72%)]"
          />

          <canvas
            ref={canvasRef}
            role="img"
            aria-label={
              isRevealed
                ? revealedLabel
                : `Gizlenmiş görsel (${revealMode}), görünürlük ${clampedFocus} / ${MAX_ATTEMPTS}`
            }
            style={{
              imageRendering: !isRevealed && revealMode === "pixel" ? "pixelated" : "auto",
            }}
            className={cn(
              "relative z-10 h-[236px] w-[236px] sm:h-[248px] sm:w-[248px] select-none rounded-[20px]",
              !imgLoaded && "opacity-0",
              imgLoaded && "opacity-100 transition-opacity duration-200",
              isRevealed && "animate-crest-celebrate",
            )}
          />

          {!imgLoaded && (
            <div
              aria-hidden="true"
              className="absolute h-24 w-24 rounded-full bg-muted animate-pulse"
            />
          )}
        </div>
      </div>

      {/* Smooth Visibility Progress & Gentle Pill Controls */}
      <div className="space-y-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-muted-foreground">Görünürlük</span>
            <span className="font-mono-num font-semibold text-foreground">
              {isRevealed ? "Tam netlik" : `${clampedFocus} / ${MAX_ATTEMPTS}`}
            </span>
          </div>
          <div
            className="grid grid-cols-5 gap-1.5"
            role="progressbar"
            aria-label="Görünürlük seviyesi"
            aria-valuenow={isRevealed ? MAX_ATTEMPTS : clampedFocus}
            aria-valuemin={1}
            aria-valuemax={MAX_ATTEMPTS}
          >
            {Array.from({ length: MAX_ATTEMPTS }, (_, idx) => {
              const filled = isRevealed || idx < clampedFocus;
              return (
                <div
                  key={idx}
                  className={cn(
                    "h-1.5 rounded-full transition-colors duration-200",
                    filled
                      ? roundStatus === "won"
                        ? "bg-status-exact"
                        : roundStatus === "lost"
                          ? "bg-status-fail"
                          : "bg-primary"
                      : "bg-secondary",
                  )}
                />
              );
            })}
          </div>
        </div>

        {!isRevealed && (
          <div className="grid grid-cols-2 gap-2.5">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={onRevealHint}
              disabled={!canRevealHint}
              className="h-10 text-xs font-medium"
            >
              <Eye className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              <span>{canRevealHint ? `Netleştir (${nextPointsIfHint} p)` : "Son netlik"}</span>
            </Button>

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={onSkipRound}
              className="h-10 text-xs font-medium text-muted-foreground hover:text-foreground"
            >
              <SkipForward className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Pas Geç</span>
            </Button>
          </div>
        )}
      </div>
    </Card>
  );
}
