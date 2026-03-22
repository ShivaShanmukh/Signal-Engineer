import { ArrowLeft, Lock, Check } from 'lucide-react';
import { motion } from 'motion/react';
import { useGameState, useGameDispatch } from '../state/gameStore';
import { ALL_LEVELS, TOTAL_LEVELS } from '../levels';
import { initPuzzle } from '../logic/levelEngine';

const TYPE_LABEL: Record<string, string> = {
  connect: 'Connect',
  route: 'Route',
  sequence: 'Sequence',
  layer: 'Layer',
  combined: 'Combined',
};

const CHAPTER_LABELS: { range: [number, number]; name: string }[] = [
  { range: [1, 4], name: 'Connect' },
  { range: [5, 8], name: 'Route' },
  { range: [9, 12], name: 'Sequence' },
  { range: [13, 16], name: 'Layer Shift' },
  { range: [17, 20], name: 'Combined' },
];

export function LevelSelectScreen() {
  const { unlockedLevel } = useGameState();
  const dispatch = useGameDispatch();

  const completedCount = unlockedLevel - 1;

  return (
    <div
      className="relative overflow-hidden flex flex-col"
      style={{
        height: '100dvh',
        backgroundColor: 'var(--game-bg)',
        fontFamily: 'Inter, system-ui, sans-serif',
        paddingTop: 'env(safe-area-inset-top)',
        paddingBottom: 'env(safe-area-inset-bottom)',
        paddingLeft: 'env(safe-area-inset-left)',
        paddingRight: 'env(safe-area-inset-right)',
      }}
    >
      <header className="relative z-20 px-4 sm:px-6 py-4 sm:py-5 flex items-center justify-between">
        <button
          onClick={() => dispatch({ type: 'GO_TO_START' })}
          className="p-2.5 rounded-lg"
          style={{ color: 'var(--game-text-muted)', minWidth: '44px', minHeight: '44px' }}
          aria-label="Go back"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        <h1 style={{ color: 'var(--game-text)', fontSize: '1.25rem', fontWeight: 600 }}>
          Select Level
        </h1>

        <div
          className="px-3 sm:px-4 py-2 rounded-lg"
          style={{ backgroundColor: 'var(--game-surface)', border: '1px solid var(--game-border)' }}
        >
          <span style={{ color: 'var(--game-primary)', fontSize: '0.875rem', fontWeight: 600 }}>
            {completedCount}/{TOTAL_LEVELS}
          </span>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto px-4 sm:px-6 pb-16">
        <div className="max-w-xl mx-auto">
          {CHAPTER_LABELS.map((chapter, ci) => {
            const chapterLevels = ALL_LEVELS.filter(
              l => l.id >= chapter.range[0] && l.id <= chapter.range[1]
            );

            return (
              <div key={chapter.name} className="mb-6 sm:mb-8">
                {/* Chapter heading */}
                <motion.div
                  className="mb-3 sm:mb-4 flex items-center gap-3"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: ci * 0.1 }}
                >
                  <span
                    style={{
                      color: 'var(--game-primary)',
                      fontSize: '0.6875rem',
                      fontWeight: 600,
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                    }}
                  >
                    {chapter.name}
                  </span>
                  <div className="flex-1 h-px" style={{ backgroundColor: 'var(--game-border)' }} />
                </motion.div>

                {/* Level buttons grid */}
                <div className="grid grid-cols-4 sm:grid-cols-4 gap-3 sm:gap-5">
                  {chapterLevels.map((level, index) => {
                    const globalIndex = level.id - 1;
                    const isUnlocked = globalIndex < unlockedLevel;
                    const isCompleted = globalIndex < unlockedLevel - 1;
                    const isCurrent = globalIndex === unlockedLevel - 1;

                    return (
                      <motion.div
                        key={level.id}
                        className="flex flex-col items-center gap-1.5 sm:gap-2"
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.3, delay: (ci * 4 + index) * 0.04 }}
                      >
                        <button
                          onClick={() => isUnlocked && dispatch({ type: 'LOAD_LEVEL', levelId: level.id, puzzle: initPuzzle(level) })}
                          disabled={!isUnlocked}
                          className="relative flex items-center justify-center"
                          style={{
                            width: isCurrent ? '60px' : '52px',
                            height: isCurrent ? '60px' : '52px',
                            borderRadius: '50%',
                            backgroundColor: !isUnlocked
                              ? 'var(--game-surface)'
                              : isCompleted
                                ? 'var(--game-success)'
                                : 'var(--game-primary)',
                            border: isCurrent
                              ? '3px solid var(--game-primary)'
                              : !isUnlocked
                                ? '2px solid var(--game-border)'
                                : '2px solid rgba(77, 166, 255, 0.3)',
                            boxShadow: isCurrent
                              ? '0 0 30px rgba(77, 166, 255, 0.6)'
                              : isUnlocked
                                ? '0 0 15px rgba(77, 166, 255, 0.2)'
                                : 'none',
                            opacity: isUnlocked ? 1 : 0.3,
                            cursor: isUnlocked ? 'pointer' : 'not-allowed',
                            minWidth: '44px',
                            minHeight: '44px',
                          }}
                          aria-label={`Level ${level.id}: ${level.title}${!isUnlocked ? ' (locked)' : ''}${isCompleted ? ' (completed)' : ''}`}
                        >
                          {!isUnlocked ? (
                            <Lock className="w-4 h-4 sm:w-5 sm:h-5" style={{ color: 'var(--game-text-muted)' }} />
                          ) : isCompleted ? (
                            <Check className="w-6 h-6 sm:w-7 sm:h-7" style={{ color: 'var(--game-bg)' }} strokeWidth={3} />
                          ) : (
                            <span style={{ color: 'var(--game-bg)', fontSize: isCurrent ? '1.25rem' : '1rem', fontWeight: 700 }}>
                              {level.id}
                            </span>
                          )}

                          {isCurrent && (
                            <motion.div
                              className="absolute inset-0 rounded-full"
                              style={{ border: '2px solid var(--game-primary)' }}
                              animate={{ scale: [1, 1.25, 1], opacity: [0.5, 0, 0.5] }}
                              transition={{ duration: 2, repeat: Infinity }}
                            />
                          )}
                        </button>

                        <span
                          style={{
                            color: isUnlocked ? '#e2e8f0' : 'var(--game-text-dim)',
                            fontSize: '0.625rem',
                            fontWeight: 500,
                            textAlign: 'center',
                            lineHeight: '1.3',
                          }}
                        >
                          {level.title}
                        </span>

                        <span
                          style={{
                            color: isUnlocked ? 'var(--game-primary)' : 'var(--game-text-ghost)',
                            fontSize: '0.5625rem',
                            fontWeight: 500,
                            textTransform: 'uppercase',
                            letterSpacing: '0.04em',
                          }}
                        >
                          {TYPE_LABEL[level.type] ?? level.type}
                        </span>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </main>

      <motion.div
        className="pb-6 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <p style={{ color: 'var(--game-text-ghost)', fontSize: '0.8125rem' }}>
          Tap an unlocked level to begin
        </p>
      </motion.div>
    </div>
  );
}
