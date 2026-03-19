import type { LevelConnection } from '../levels/schema';

export function findConnection(
  connections: LevelConnection[],
  fromId: number,
  toId: number
): LevelConnection | undefined {
  return connections.find(c => c.from === fromId && c.to === toId);
}

export function activateConnection(
  connections: LevelConnection[],
  fromId: number,
  toId: number
): LevelConnection[] {
  return connections.map(c =>
    c.from === fromId && c.to === toId ? { ...c, active: true } : c
  );
}
