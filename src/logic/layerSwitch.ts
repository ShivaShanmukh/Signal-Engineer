import type { LevelNode, LevelConnection } from '../levels/schema';
import type { PuzzleState } from './levelEngine';

export function getVisibleNodes(nodes: LevelNode[], layer: 1 | 2): LevelNode[] {
  return nodes.filter(n => n.layer == null || n.layer === layer);
}

export function getVisibleConnections(connections: LevelConnection[], layer: 1 | 2): LevelConnection[] {
  return connections.filter(c => c.layer == null || c.layer === layer);
}

export function switchLayer(state: PuzzleState): PuzzleState {
  return {
    ...state,
    currentLayer: state.currentLayer === 1 ? 2 : 1,
  };
}
