import { useEffect, useRef, type Dispatch } from 'react';
import type { GameAction } from '../state/gameStore';

/**
 * Countdown timer hook.
 * Dispatches TICK_TIMER every second while timerRunning is true.
 * Dispatches EXPIRE_TIMER when timerSeconds reaches 0.
 */
export function useTimer(
  dispatch: Dispatch<GameAction>,
  timerRunning: boolean,
  timerSeconds: number,
) {
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (timerRunning && timerSeconds > 0) {
      intervalRef.current = setInterval(() => {
        dispatch({ type: 'TICK_TIMER' });
      }, 1000);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [timerRunning, dispatch]);

  // Check for expiry
  useEffect(() => {
    if (timerRunning && timerSeconds <= 0) {
      dispatch({ type: 'EXPIRE_TIMER' });
    }
  }, [timerSeconds, timerRunning, dispatch]);
}
