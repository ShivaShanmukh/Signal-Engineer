import type { LevelRules } from '../levels/schema';

export function validateSequenceStep(
  rules: LevelRules,
  currentSequence: number[],
  toId: number
): { valid: boolean; error?: string } {
  const order = rules.sequenceOrder;
  if (!order) return { valid: true };

  const nextExpected = order[currentSequence.length];
  if (toId !== nextExpected) {
    return { valid: false, error: 'Not quite — follow the numbered order' };
  }
  return { valid: true };
}
