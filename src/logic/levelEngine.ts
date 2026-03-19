import type { LevelData, LevelConnection, LevelNode } from '../levels/schema';
import { findConnection, activateConnection } from './pathValidation';
import { validateSequenceStep } from './sequenceValidation';
import { checkCompletion } from './winConditions';

export interface PuzzleState {
  connections: LevelConnection[];
  sequence: number[];
  currentLayer: 1 | 2;
  isComplete: boolean;
}

export interface MoveResult {
  valid: boolean;
  error?: string;
  puzzle: PuzzleState;
}

export function initPuzzle(level: LevelData): PuzzleState {
  return {
    connections: level.connections.map(c => ({ ...c })),
    sequence: [],
    currentLayer: 1,
    isComplete: false,
  };
}

export function attemptMove(
  level: LevelData,
  state: PuzzleState,
  fromId: number,
  toId: number
): MoveResult {
  const conn = findConnection(state.connections, fromId, toId);
  if (!conn) {
    return { valid: false, puzzle: state };
  }

  if (conn.layer != null && conn.layer !== state.currentLayer) {
    return { valid: false, puzzle: state };
  }

  if (level.type === 'route' && conn.blocked) {
    return { valid: false, error: 'That path is blocked — try another route', puzzle: state };
  }

  if (level.type === 'sequence') {
    const seqResult = validateSequenceStep(level.rules, state.sequence, toId);
    if (!seqResult.valid) {
      return {
        valid: false,
        error: seqResult.error,
        puzzle: {
          ...state,
          connections: level.connections.map(c => ({ ...c })),
          sequence: [],
        },
      };
    }
  }

  const newConnections = activateConnection(state.connections, fromId, toId);
  const newSequence = level.type === 'sequence'
    ? [...state.sequence, toId]
    : state.sequence;

  const updated: PuzzleState = {
    ...state,
    connections: newConnections,
    sequence: newSequence,
  };

  return {
    valid: true,
    puzzle: {
      ...updated,
      isComplete: checkCompletion(level, updated.connections, updated.sequence),
    },
  };
}

export function canDragFrom(
  level: LevelData,
  connections: LevelConnection[],
  node: LevelNode
): boolean {
  if (node.type === 'start') return true;
  if (level.type === 'connect') return true;
  return connections.some(c => c.to === node.id && c.active);
}
