import type { LevelData, LevelConnection } from '../levels/schema';

export function checkCompletion(
  level: LevelData,
  connections: LevelConnection[],
  sequence: number[]
): boolean {
  const required = level.rules.requiredConnections ?? [];

  switch (level.type) {
    case 'connect':
    case 'layer':
      return required.every(req =>
        connections.some(c => c.from === req.from && c.to === req.to && c.active)
      );

    case 'route': {
      const active = connections.filter(c => c.active);
      const noneBlocked = active.every(c => !c.blocked);
      const allRequired = required.every(req =>
        connections.some(c => c.from === req.from && c.to === req.to && c.active)
      );
      return noneBlocked && allRequired;
    }

    case 'sequence': {
      const order = level.rules.sequenceOrder;
      if (!order) return false;
      return (
        sequence.length === order.length &&
        sequence.every((id, i) => id === order[i])
      );
    }

    default:
      return false;
  }
}
