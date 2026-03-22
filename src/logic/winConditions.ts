import type { LevelData, LevelConnection } from '../levels/schema';

export function checkCompletion(
  level: LevelData,
  connections: LevelConnection[],
  sequence: number[]
): boolean {
  const required = level.rules.requiredConnections ?? [];

  // Filter out fake connections for checking
  const realConnections = connections.filter(c => !c.fake);

  switch (level.type) {
    case 'connect':
    case 'layer':
      return required.every(req =>
        realConnections.some(c => c.from === req.from && c.to === req.to && c.active)
      );

    case 'route': {
      const active = realConnections.filter(c => c.active);
      const noneBlocked = active.every(c => !c.blocked);
      const allRequired = required.every(req =>
        realConnections.some(c => c.from === req.from && c.to === req.to && c.active)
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

    case 'combined': {
      // Combined checks: required connections + optional sequence
      const allRequired = required.every(req =>
        realConnections.some(c => c.from === req.from && c.to === req.to && c.active)
      );
      if (!allRequired) return false;

      // If sequence is specified, also check it
      const order = level.rules.sequenceOrder;
      if (order) {
        return (
          sequence.length === order.length &&
          sequence.every((id, i) => id === order[i])
        );
      }

      return true;
    }

    default:
      return false;
  }
}
