import { createContext, useContext, useReducer, type ReactNode, type Dispatch } from 'react';
import type { PuzzleState } from '../logic/levelEngine';
import { getTimerForLevel } from '../logic/timerConfig';

const STORAGE_KEY = 'signal-shift-progress';

function loadProgress(): number {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = parseInt(saved, 10);
      if (!isNaN(parsed) && parsed >= 1) return parsed;
    }
  } catch { /* localStorage unavailable — fail silently */ }
  return 1;
}

function saveProgress(level: number): void {
  try {
    localStorage.setItem(STORAGE_KEY, String(level));
  } catch { /* fail silently */ }
}

export type Screen = 'start' | 'levelSelect' | 'gameplay';

const emptyPuzzle: PuzzleState = {
  connections: [],
  sequence: [],
  currentLayer: 1,
  isComplete: false,
};

export interface GameState {
  currentScreen: Screen;
  currentLevel: number;
  unlockedLevel: number;
  puzzle: PuzzleState;
  showHint: boolean;
  error: string | null;
  // Timer
  timerSeconds: number;
  timerRunning: boolean;
  timerExpired: boolean;
}

export type GameAction =
  // Navigation
  | { type: 'START_GAME' }
  | { type: 'GO_TO_START' }
  | { type: 'GO_TO_LEVEL_SELECT' }
  | { type: 'LOAD_LEVEL'; levelId: number; puzzle: PuzzleState }
  | { type: 'NEXT_LEVEL'; levelId: number; puzzle: PuzzleState }
  // Puzzle
  | { type: 'COMPLETE_CONNECTION'; puzzle: PuzzleState }
  | { type: 'SWITCH_LAYER'; puzzle: PuzzleState }
  | { type: 'LEVEL_COMPLETE' }
  | { type: 'RESET_LEVEL'; puzzle: PuzzleState }
  // Overlays
  | { type: 'SHOW_HINT' }
  | { type: 'HIDE_HINT' }
  | { type: 'SHOW_ERROR'; message: string }
  | { type: 'HIDE_ERROR' }
  // Timer
  | { type: 'START_TIMER' }
  | { type: 'TICK_TIMER' }
  | { type: 'PAUSE_TIMER' }
  | { type: 'EXPIRE_TIMER' };

const savedLevel = loadProgress();

const initialState: GameState = {
  currentScreen: 'start',
  currentLevel: 1,
  unlockedLevel: savedLevel,
  puzzle: { ...emptyPuzzle },
  showHint: false,
  error: null,
  timerSeconds: 300,
  timerRunning: false,
  timerExpired: false,
};

function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'START_GAME':
      return { ...state, currentScreen: 'levelSelect' };

    case 'GO_TO_START':
      return { ...state, currentScreen: 'start', timerRunning: false };

    case 'GO_TO_LEVEL_SELECT':
      return { ...state, currentScreen: 'levelSelect', showHint: false, error: null, timerRunning: false };

    case 'LOAD_LEVEL':
    case 'NEXT_LEVEL':
      return {
        ...state,
        currentLevel: action.levelId,
        currentScreen: 'gameplay',
        puzzle: action.puzzle,
        showHint: false,
        error: null,
        timerSeconds: getTimerForLevel(action.levelId),
        timerRunning: true,
        timerExpired: false,
      };

    case 'COMPLETE_CONNECTION':
      return { ...state, puzzle: action.puzzle };

    case 'SWITCH_LAYER':
      return { ...state, puzzle: action.puzzle };

    case 'LEVEL_COMPLETE': {
      const newUnlocked = Math.max(state.unlockedLevel, state.currentLevel + 1);
      saveProgress(newUnlocked);
      return {
        ...state,
        unlockedLevel: newUnlocked,
        timerRunning: false,
      };
    }

    case 'RESET_LEVEL':
      return {
        ...state,
        puzzle: action.puzzle,
        showHint: false,
        error: null,
        timerSeconds: getTimerForLevel(state.currentLevel),
        timerRunning: true,
        timerExpired: false,
      };

    // Timer
    case 'START_TIMER':
      return { ...state, timerRunning: true };

    case 'TICK_TIMER':
      if (!state.timerRunning || state.timerSeconds <= 0) return state;
      return { ...state, timerSeconds: state.timerSeconds - 1 };

    case 'PAUSE_TIMER':
      return { ...state, timerRunning: false };

    case 'EXPIRE_TIMER':
      return { ...state, timerRunning: false, timerExpired: true };

    case 'SHOW_HINT':
      return { ...state, showHint: true };

    case 'HIDE_HINT':
      return { ...state, showHint: false };

    case 'SHOW_ERROR':
      return { ...state, error: action.message };

    case 'HIDE_ERROR':
      return { ...state, error: null };

    default:
      return state;
  }
}

const GameContext = createContext<GameState>(initialState);
const GameDispatchContext = createContext<Dispatch<GameAction>>(() => {});

export function GameProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(gameReducer, initialState);
  return (
    <GameContext.Provider value={state}>
      <GameDispatchContext.Provider value={dispatch}>
        {children}
      </GameDispatchContext.Provider>
    </GameContext.Provider>
  );
}

export function useGameState() {
  return useContext(GameContext);
}

export function useGameDispatch() {
  return useContext(GameDispatchContext);
}
