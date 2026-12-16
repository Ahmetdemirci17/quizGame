// Subtle synthesized UI audio using Web Audio API (no external audio files needed)
let audioCtx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (Ctx) {
      audioCtx = new Ctx();
    }
  }
  if (audioCtx && audioCtx.state === "suspended") {
    void audioCtx.resume();
  }
  return audioCtx;
}

function playTone(
  freq: number,
  duration: number,
  type: OscillatorType = "sine",
  gainPeak = 0.06,
  delay = 0,
) {
  const ctx = getCtx();
  if (!ctx) return;

  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playSound(kind: "guess" | "hint" | "win" | "fail", enabled: boolean) {
  if (!enabled) return;
  try {
    if (kind === "guess") {
      playTone(340, 0.09, "triangle", 0.05, 0);
      playTone(280, 0.11, "triangle", 0.04, 0.07);
    } else if (kind === "hint") {
      playTone(460, 0.1, "sine", 0.045, 0);
    } else if (kind === "win") {
      playTone(523.25, 0.16, "triangle", 0.065, 0);
      playTone(659.25, 0.16, "triangle", 0.065, 0.09);
      playTone(783.99, 0.28, "triangle", 0.07, 0.18);
    } else if (kind === "fail") {
      playTone(260, 0.18, "sawtooth", 0.035, 0);
      playTone(196, 0.28, "sawtooth", 0.035, 0.14);
    }
  } catch {
    // Audio playback is optional enhancement
  }
}
