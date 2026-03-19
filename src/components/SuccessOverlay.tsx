import { motion } from 'motion/react';
import { Check, RotateCcw, ArrowRight, Trophy } from 'lucide-react';

interface SuccessOverlayProps {
  levelTitle: string;
  currentLevel: number;
  totalLevels: number;
  isLastLevel: boolean;
  onNextLevel: () => void;
  onReplay: () => void;
}

export function SuccessOverlay({ levelTitle, currentLevel, totalLevels, isLastLevel, onNextLevel, onReplay }: SuccessOverlayProps) {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{
        backgroundColor: 'rgba(11, 15, 26, 0.95)',
        backdropFilter: 'blur(12px)',
        fontFamily: 'Inter, system-ui, sans-serif',
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <motion.div
        className="text-center px-8"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.15 }}
      >
        <motion.div
          className="mb-6 flex justify-center"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 180, damping: 14, delay: 0.15 }}
        >
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center"
            style={{
              backgroundColor: 'var(--game-success)',
              boxShadow: '0 0 40px rgba(74, 222, 128, 0.4)',
            }}
          >
            {isLastLevel
              ? <Trophy className="w-8 h-8" style={{ color: 'var(--game-bg)' }} strokeWidth={2.5} />
              : <Check className="w-8 h-8" style={{ color: 'var(--game-bg)' }} strokeWidth={2.5} />
            }
          </div>
        </motion.div>

        <motion.h1
          className="mb-2"
          style={{ color: 'var(--game-text)', fontSize: '1.5rem', fontWeight: 600 }}
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.3 }}
        >
          {isLastLevel ? 'All Systems Restored' : 'Signal Restored'}
        </motion.h1>

        <motion.p
          className="mb-6"
          style={{ color: 'var(--game-text-muted)', fontSize: '0.9375rem' }}
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.4 }}
        >
          {levelTitle}
        </motion.p>

        <motion.div
          className="flex items-center justify-center gap-2 mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.5 }}
        >
          {Array.from({ length: totalLevels }, (_, i) => (
            <div
              key={i}
              className="rounded-full"
              style={{
                width: '8px',
                height: '8px',
                backgroundColor: i < currentLevel ? 'var(--game-success)' : 'rgba(148, 163, 184, 0.25)',
                boxShadow: i < currentLevel ? '0 0 6px rgba(74, 222, 128, 0.5)' : 'none',
              }}
            />
          ))}
        </motion.div>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.6 }}
        >
          <button
            onClick={onNextLevel}
            className="px-8 py-4 rounded-2xl flex items-center gap-3 min-w-[200px] justify-center"
            style={{
              backgroundColor: 'var(--game-success)',
              color: 'var(--game-bg)',
              fontSize: '1.125rem',
              fontWeight: 600,
              boxShadow: '0 0 40px rgba(74, 222, 128, 0.4)',
            }}
          >
            <span>{isLastLevel ? 'Finish' : 'Next Level'}</span>
            <ArrowRight className="w-5 h-5" />
          </button>

          <button
            onClick={onReplay}
            className="px-8 py-4 rounded-2xl flex items-center gap-3 min-w-[200px] justify-center"
            style={{
              backgroundColor: 'var(--game-surface)',
              color: 'var(--game-text-muted)',
              fontSize: '1.125rem',
              fontWeight: 600,
              border: '2px solid var(--game-border)',
            }}
          >
            <RotateCcw className="w-5 h-5" />
            <span>Replay</span>
          </button>
        </motion.div>

        <motion.p
          className="mt-8"
          style={{ color: 'var(--game-text-muted)', fontSize: '0.875rem' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          transition={{ duration: 0.4, delay: 0.8 }}
        >
          Press Enter to continue
        </motion.p>
      </motion.div>
    </motion.div>
  );
}
