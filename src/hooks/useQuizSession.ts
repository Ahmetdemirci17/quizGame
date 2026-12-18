import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { shuffleClubs } from "@/lib/geo";
import {
  advanceQuizRound,
  applyQuizGuess,
  applyQuizHint,
  applyQuizSkip,
  createQuizSession,
  getSessionMetrics,
  type GameMode,
  type HistoryBuilder,
  type QuizSessionState,
} from "@/lib/quizSession";
import { playSound } from "@/lib/sound";

interface UseQuizSessionOptions<TItem, TEval> {
  initialDeck: readonly TItem[];
  initialMode: GameMode;
  soundEnabled: boolean;
  bestScore: number;
  bestStreak: number;
  getId: (item: TItem) => string;
  getEvalId: (ev: TEval) => string;
  evaluate: (guess: TItem, target: TItem) => TEval;
  isCorrectEval: (ev: TEval) => boolean;
  buildHistory: HistoryBuilder<TItem>;
  onScoreChange?: (score: number) => void;
  onBestScoreUpdate?: (score: number) => void;
  onBestStreakUpdate?: (streak: number) => void;
  onAnnounce?: (message: string) => void;
}

/**
 * React adapter over the pure `quizSession` engine supporting classic 10-round and endless sessions.
 */
export function useQuizSession<TItem, TEval>({
  initialDeck,
  initialMode,
  soundEnabled,
  bestScore,
  bestStreak,
  getId,
  getEvalId,
  evaluate,
  isCorrectEval,
  buildHistory,
  onScoreChange,
  onBestScoreUpdate,
  onBestStreakUpdate,
  onAnnounce,
}: UseQuizSessionOptions<TItem, TEval>) {
  const [session, setSession] = useState<QuizSessionState<TItem, TEval>>(() =>
    createQuizSession(initialDeck, initialMode),
  );
  const [summaryOpen, setSummaryOpen] = useState(false);

  // Ref keeps imperative handlers synced with the latest session & callbacks without stale closures
  const sessionRef = useRef(session);
  sessionRef.current = session;

  const optsRef = useRef({
    soundEnabled,
    bestScore,
    bestStreak,
    getId,
    getEvalId,
    evaluate,
    isCorrectEval,
    buildHistory,
    onScoreChange,
    onBestScoreUpdate,
    onBestStreakUpdate,
    onAnnounce,
  });
  optsRef.current = {
    soundEnabled,
    bestScore,
    bestStreak,
    getId,
    getEvalId,
    evaluate,
    isCorrectEval,
    buildHistory,
    onScoreChange,
    onBestScoreUpdate,
    onBestStreakUpdate,
    onAnnounce,
  };

  const metrics = useMemo(() => getSessionMetrics(session), [session]);

  const guessedIds = useMemo(() => {
    const ids = new Set<string>();
    for (const ev of session.guesses) {
      ids.add(optsRef.current.getEvalId(ev));
    }
    return ids;
  }, [session.guesses]);

  useEffect(() => {
    onScoreChange?.(session.totalScore);
  }, [session.totalScore, onScoreChange]);

  const startFresh = useCallback((nextDeck: readonly TItem[], nextMode: GameMode, announceMsg?: string) => {
    const fresh = createQuizSession<TItem, TEval>(nextDeck, nextMode);
    sessionRef.current = fresh;
    setSession(fresh);
    setSummaryOpen(false);
    if (announceMsg) {
      optsRef.current.onAnnounce?.(announceMsg);
    }
  }, []);

  const submitGuess = useCallback(
    (guessItem: TItem, formatClueAnnouncement?: (guess: TItem, ev: TEval, remaining: number) => string) => {
      const o = optsRef.current;
      const prev = sessionRef.current;
      const res = applyQuizGuess(
        prev,
        guessItem,
        o.getId,
        o.getEvalId,
        o.evaluate,
        o.isCorrectEval,
        o.buildHistory,
      );
      if (!res.accepted || !res.evaluation) return null;

      sessionRef.current = res.state;
      setSession(res.state);

      const target = getSessionMetrics(prev).target;
      if (res.outcome === "won") {
        playSound("win", o.soundEnabled);
        if (res.state.totalScore > o.bestScore) o.onBestScoreUpdate?.(res.state.totalScore);
        if (res.state.streak > o.bestStreak) o.onBestStreakUpdate?.(res.state.streak);
        if (target) {
          o.onAnnounce?.(`Doğru tahmin! ${o.buildHistory(target, prev.roundIndex, "won", 0, res.earned).title}. ${res.earned} puan kazandın.`);
        }
      } else if (res.outcome === "lost") {
        playSound("fail", o.soundEnabled);
        if (target) {
          o.onAnnounce?.(`Tahmin hakkı doldu. Doğru cevap ${o.buildHistory(target, prev.roundIndex, "lost", 0, 0).title}.`);
        }
      } else {
        playSound("guess", o.soundEnabled);
        const rem = getSessionMetrics(res.state).remainingAttempts;
        if (formatClueAnnouncement) {
          o.onAnnounce?.(formatClueAnnouncement(guessItem, res.evaluation, rem));
        }
      }
      return res;
    },
    [],
  );

  const revealHint = useCallback((announceMsg?: string) => {
    const o = optsRef.current;
    const { state: next, applied } = applyQuizHint(sessionRef.current);
    if (!applied) return;
    sessionRef.current = next;
    setSession(next);
    playSound("hint", o.soundEnabled);
    if (announceMsg) {
      o.onAnnounce?.(announceMsg);
    }
  }, []);

  const skipRound = useCallback(() => {
    const o = optsRef.current;
    const prev = sessionRef.current;
    const target = getSessionMetrics(prev).target;
    const { state: next, applied } = applyQuizSkip(prev, o.buildHistory);
    if (!applied) return;
    sessionRef.current = next;
    setSession(next);
    playSound("fail", o.soundEnabled);
    if (target) {
      o.onAnnounce?.(`Tur pas geçildi. Doğru cevap ${o.buildHistory(target, prev.roundIndex, "skipped", 0, 0).title}.`);
    }
  }, []);

  const nextRound = useCallback((announceMsg?: string) => {
    const { state: next, finishedClassic } = advanceQuizRound(sessionRef.current, (items) =>
      shuffleClubs(items),
    );
    if (finishedClassic) {
      setSummaryOpen(true);
      return;
    }
    sessionRef.current = next;
    setSession(next);
    if (announceMsg) {
      optsRef.current.onAnnounce?.(announceMsg);
    }
  }, []);

  return {
    session,
    metrics,
    guessedIds,
    summaryOpen,
    setSummaryOpen,
    startFresh,
    submitGuess,
    revealHint,
    skipRound,
    nextRound,
  };
}
