import { Zap } from 'lucide-react';
import { motion } from 'motion/react';
import { useGameState, useGameDispatch } from '../state/gameStore';

export function StartScreen() {
  const { unlockedLevel } = useGameState();
  const dispatch = useGameDispatch();
  const hasSavedGame = unlockedLevel > 1;

  return (
    <div
      className="relative overflow-hidden flex items-center justify-center px-4"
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
      <div className="absolute inset-0 opacity-20">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(77, 166, 255, 0.08) 1px, transparent 1px),
              linear-gradient(90deg, rgba(77, 166, 255, 0.08) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="relative z-10 text-center px-4 sm:px-6 max-w-2xl w-full">
        <motion.div
          className="mb-6 sm:mb-8 flex justify-center"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <div
            className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl flex items-center justify-center"
            style={{
              backgroundColor: 'var(--game-primary)',
              boxShadow: '0 0 60px rgba(77, 166, 255, 0.4)',
              border: '2px solid rgba(77, 166, 255, 0.3)',
            }}
          >
            <Zap className="w-10 h-10 sm:w-12 sm:h-12" style={{ color: 'var(--game-bg)' }} strokeWidth={2.5} />
          </div>
        </motion.div>

        <motion.h1
          className="mb-3"
          style={{
            color: 'var(--game-text)',
            fontSize: 'clamp(2.25rem, 8vw, 3.5rem)',
            fontWeight: 700,
            letterSpacing: '-0.02em',
            textShadow: '0 0 40px rgba(77, 166, 255, 0.3)',
          }}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Signal Shift
        </motion.h1>

        <motion.p
          className="mb-10 sm:mb-12"
          style={{ color: 'var(--game-text-muted)', fontSize: 'clamp(0.9375rem, 3vw, 1.125rem)', lineHeight: '1.6' }}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          Restore the broken signal network
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <button
            onClick={() => dispatch({ type: 'START_GAME' })}
            className="px-10 py-4 rounded-2xl w-full sm:w-auto sm:min-w-[220px]"
            style={{
              backgroundColor: 'var(--game-primary)',
              color: 'var(--game-bg)',
              fontSize: '1.125rem',
              fontWeight: 600,
              boxShadow: '0 0 40px rgba(77, 166, 255, 0.4)',
              border: '2px solid rgba(77, 166, 255, 0.3)',
              minHeight: '52px',
            }}
          >
            {hasSavedGame ? 'Continue' : 'Start'}
          </button>
        </motion.div>

        <motion.p
          className="mt-12 sm:mt-16"
          style={{ color: 'var(--game-text-ghost)', fontSize: '0.75rem', letterSpacing: '0.05em', textTransform: 'uppercase' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          Prototype
        </motion.p>
      </div>
    </div>
  );
}
