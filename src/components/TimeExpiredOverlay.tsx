import { motion } from 'motion/react';
import { Clock, RotateCcw } from 'lucide-react';

interface TimeExpiredOverlayProps {
  levelTitle: string;
  onRetry: () => void;
}

export function TimeExpiredOverlay({ levelTitle, onRetry }: TimeExpiredOverlayProps) {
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
              backgroundColor: 'rgba(251, 191, 54, 0.2)',
              border: '2px solid rgba(251, 191, 54, 0.4)',
              boxShadow: '0 0 40px rgba(251, 191, 54, 0.2)',
            }}
          >
            <Clock className="w-8 h-8" style={{ color: '#FBB036' }} strokeWidth={2.5} />
          </div>
        </motion.div>

        <motion.h1
          className="mb-2"
          style={{ color: 'var(--game-text)', fontSize: '1.5rem', fontWeight: 600 }}
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.3 }}
        >
          Time's Up
        </motion.h1>

        <motion.p
          className="mb-2"
          style={{ color: 'var(--game-text-muted)', fontSize: '0.9375rem' }}
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.4 }}
        >
          {levelTitle}
        </motion.p>

        <motion.p
          className="mb-8"
          style={{ color: 'var(--game-text-dim)', fontSize: '0.8125rem' }}
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.45 }}
        >
          No worries — take another go!
        </motion.p>

        <motion.div
          className="flex flex-col items-center gap-4"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.6 }}
        >
          <button
            onClick={onRetry}
            className="px-8 py-4 rounded-2xl flex items-center gap-3 min-w-[200px] justify-center"
            style={{
              backgroundColor: '#FBB036',
              color: 'var(--game-bg)',
              fontSize: '1.125rem',
              fontWeight: 600,
              boxShadow: '0 0 40px rgba(251, 191, 54, 0.3)',
              minHeight: '48px',
            }}
          >
            <RotateCcw className="w-5 h-5" />
            <span>Try Again</span>
          </button>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
