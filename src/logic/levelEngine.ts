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

  // Also try reverse for non-directional connections
  const reverseConn = !conn ? findConnection(state.connections, toId, fromId) : null;

  if (!conn && !reverseConn) {
    return { valid: false, puzzle: state };
  }

  // If we found a reverse connection, check if it's directional
  if (!conn && reverseConn) {
    if (reverseConn.directional) {
      return { valid: false, error: 'Signals only flow in one direction — follow the arrows', puzzle: state };
    }
    // For non-directional, treat reverse as forward
    return attemptMove(level, state, toId, fromId);
  }

  // At this point conn is defined
  const activeConn = conn!;

  // Layer check
  if (activeConn.layer != null && activeConn.layer !== state.currentLayer) {
    return { valid: false, puzzle: state };
  }

  // Directional check — can't go backwards
  if (activeConn.directional) {
    // Connection is from→to only; we already validated direction above
  }

  // Blocked path check
  if ((level.type === 'route' || level.type === 'combined') && activeConn.blocked) {
    return { valid: false, error: 'That path is blocked — try another route', puzzle: state };
  }

  // Fake connection — allow activation but it won't count for completion
  // (fake connections still activate visually for player feedback)

  // Sequence check
  if (level.type === 'sequence' || (level.type === 'combined' && level.rules.sequenceOrder)) {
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
  const needsSequence = level.type === 'sequence' || (level.type === 'combined' && level.rules.sequenceOrder);
  const newSequence = needsSequence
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
