import type { CountryCode } from "../data/clubs.ts";
import { getPotentialPoints, MAX_ATTEMPTS, TOTAL_ROUNDS } from "./geo.ts";

export type GameMode = "classic" | "endless";
export type RoundStatus = "playing" | "won" | "lost" | "skipped";

export interface CompletedRoundSummary {
  roundIndex: number;
  itemId: string;
  title: string;
  subtitle: string;
  imagePath?: string;
  isPortrait?: boolean;
  countryCode: CountryCode;
  outcome: "won" | "lost" | "skipped";
  attemptsUsed: number;
  points: number;
}

export interface QuizSessionState<TItem, TEval> {
  deck: readonly TItem[];
  mode: GameMode;
  roundIndex: number;
  guesses: readonly TEval[];
  hintsUsed: number;
  roundStatus: RoundStatus;
  roundPoints: number;
  totalScore: number;
  streak: number;
  sessionMaxStreak: number;
  history: readonly CompletedRoundSummary[];
}

export interface QuizSessionMetrics<TItem> {
  target: TItem | undefined;
  attemptsUsed: number;
  focusLevel: number;
  remainingAttempts: number;
  canRevealHint: boolean;
  isRevealed: boolean;
  isFinalClassicRound: boolean;
  potentialPoints: number;
  nextPotentialPoints: number;
}

export interface GuessTransition<TItem, TEval> {
  state: QuizSessionState<TItem, TEval>;
  accepted: boolean;
  outcome: "playing" | "won" | "lost";
  earned: number;
  evaluation: TEval | null;
}

export type HistoryBuilder<TItem> = (
  target: TItem,
  roundIndex: number,
  outcome: "won" | "lost" | "skipped",
  attemptsUsed: number,
  points: number,
) => CompletedRoundSummary;

/**
 * Creates the initial state for a classic (10-round) or endless quiz session.
 */
export function createQuizSession<TItem, TEval>(
  deck: readonly TItem[],
  mode: GameMode,
): QuizSessionState<TItem, TEval> {
  return {
    deck,
    mode,
    roundIndex: 0,
    guesses: [],
    hintsUsed: 0,
    roundStatus: "playing",
    roundPoints: 0,
    totalScore: 0,
    streak: 0,
    sessionMaxStreak: 0,
    history: [],
  };
}

/**
 * Derives display metrics and attempt bounds for the current round.
 */
export function getSessionMetrics<TItem, TEval>(
  state: QuizSessionState<TItem, TEval>,
): QuizSessionMetrics<TItem> {
  const target =
    state.deck.length > 0 ? state.deck[state.roundIndex % state.deck.length] : undefined;
  const attemptsUsed = state.guesses.length + state.hintsUsed;
  const focusLevel = Math.min(MAX_ATTEMPTS, attemptsUsed + 1);
  const remainingAttempts = Math.max(0, MAX_ATTEMPTS - attemptsUsed);
  const isRevealed = state.roundStatus !== "playing";

  return {
    target,
    attemptsUsed,
    focusLevel,
    remainingAttempts,
    canRevealHint: !isRevealed && focusLevel < MAX_ATTEMPTS,
    isRevealed,
    isFinalClassicRound: state.mode === "classic" && state.roundIndex >= TOTAL_ROUNDS - 1,
    potentialPoints: getPotentialPoints(attemptsUsed),
    nextPotentialPoints: getPotentialPoints(attemptsUsed + 1),
  };
}

/**
 * Applies a guess to the current round, updating score, streak, and history on completion.
 */
export function applyQuizGuess<TItem, TEval>(
  state: QuizSessionState<TItem, TEval>,
  guessItem: TItem,
  getId: (item: TItem) => string,
  getEvalId: (ev: TEval) => string,
  evaluate: (guess: TItem, target: TItem) => TEval,
  isCorrectEval: (ev: TEval) => boolean,
  buildHistory: HistoryBuilder<TItem>,
): GuessTransition<TItem, TEval> {
  const metrics = getSessionMetrics(state);
  if (state.roundStatus !== "playing" || !metrics.target) {
    return { state, accepted: false, outcome: "playing", earned: 0, evaluation: null };
  }

  const guessId = getId(guessItem);
  if (state.guesses.some((ev) => getEvalId(ev) === guessId)) {
    return { state, accepted: false, outcome: "playing", earned: 0, evaluation: null };
  }

  const evaluation = evaluate(guessItem, metrics.target);
  const nextGuesses = [...state.guesses, evaluation];
  const nextAttemptsUsed = nextGuesses.length + state.hintsUsed;

  if (isCorrectEval(evaluation)) {
    const earned = metrics.potentialPoints;
    const nextTotal = state.totalScore + earned;
    const nextStreak = state.streak + 1;
    const summary = buildHistory(metrics.target, state.roundIndex, "won", nextAttemptsUsed, earned);

    return {
      state: {
        ...state,
        guesses: nextGuesses,
        roundStatus: "won",
        roundPoints: earned,
        totalScore: nextTotal,
        streak: nextStreak,
        sessionMaxStreak: Math.max(state.sessionMaxStreak, nextStreak),
        history: [...state.history, summary],
      },
      accepted: true,
      outcome: "won",
      earned,
      evaluation,
    };
  }

  if (nextAttemptsUsed >= MAX_ATTEMPTS) {
    const summary = buildHistory(metrics.target, state.roundIndex, "lost", nextAttemptsUsed, 0);
    return {
      state: {
        ...state,
        guesses: nextGuesses,
        roundStatus: "lost",
        roundPoints: 0,
        streak: 0,
        history: [...state.history, summary],
      },
      accepted: true,
      outcome: "lost",
      earned: 0,
      evaluation,
    };
  }

  return {
    state: {
      ...state,
      guesses: nextGuesses,
    },
    accepted: true,
    outcome: "playing",
    earned: 0,
    evaluation,
  };
}

/**
 * Consumes one attempt to advance the visual/clue focus level.
 */
export function applyQuizHint<TItem, TEval>(
  state: QuizSessionState<TItem, TEval>,
): { state: QuizSessionState<TItem, TEval>; applied: boolean } {
  const { canRevealHint } = getSessionMetrics(state);
  if (!canRevealHint) {
    return { state, applied: false };
  }
  return {
    state: {
      ...state,
      hintsUsed: state.hintsUsed + 1,
    },
    applied: true,
  };
}

/**
 * Skips the current round cleanly, resetting streak and recording a skipped summary.
 */
export function applyQuizSkip<TItem, TEval>(
  state: QuizSessionState<TItem, TEval>,
  buildHistory: HistoryBuilder<TItem>,
): { state: QuizSessionState<TItem, TEval>; applied: boolean } {
  const metrics = getSessionMetrics(state);
  if (state.roundStatus !== "playing" || !metrics.target) {
    return { state, applied: false };
  }

  const summary = buildHistory(metrics.target, state.roundIndex, "skipped", metrics.attemptsUsed, 0);
  return {
    state: {
      ...state,
      roundStatus: "skipped",
      roundPoints: 0,
      streak: 0,
      history: [...state.history, summary],
    },
    applied: true,
  };
}

/**
 * Advances to the next round only after the current round is resolved (click-to-continue invariant).
 */
export function advanceQuizRound<TItem, TEval>(
  state: QuizSessionState<TItem, TEval>,
  reshuffleDeck?: (items: readonly TItem[]) => readonly TItem[],
): { state: QuizSessionState<TItem, TEval>; finishedClassic: boolean } {
  if (state.roundStatus === "playing") {
    return { state, finishedClassic: false };
  }

  if (state.mode === "classic" && state.roundIndex >= TOTAL_ROUNDS - 1) {
    return { state, finishedClassic: true };
  }

  const nextIndex = state.roundIndex + 1;
  const wrapped = state.deck.length > 0 && nextIndex % state.deck.length === 0;
  const nextDeck = wrapped && reshuffleDeck ? reshuffleDeck(state.deck) : state.deck;

  return {
    state: {
      ...state,
      deck: nextDeck,
      roundIndex: nextIndex,
      guesses: [],
      hintsUsed: 0,
      roundStatus: "playing",
      roundPoints: 0,
    },
    finishedClassic: false,
  };
}
