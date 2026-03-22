import { motion, AnimatePresence } from 'motion/react';
import { AlertCircle, X } from 'lucide-react';

interface ErrorToastProps {
  show: boolean;
  message: string;
  onDismiss: () => void;
}

export function ErrorToast({ show, message, onDismiss }: ErrorToastProps) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed top-6 left-1/2 z-40 px-4"
          style={{ transform: 'translateX(-50%)', maxWidth: '400px', width: '100%' }}
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -100, opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div
            className="px-4 py-3 rounded-xl flex items-center gap-3"
            style={{
              backgroundColor: 'var(--game-surface-elevated)',
              border: '1px solid rgba(251, 191, 36, 0.3)',
              boxShadow: '0 4px 16px rgba(0, 0, 0, 0.3)',
            }}
          >
            <AlertCircle className="w-5 h-5 flex-shrink-0" style={{ color: '#FBB036' }} />
            <p className="flex-1" style={{ color: 'var(--game-text)', fontSize: '0.875rem' }}>
              {message}
            </p>
            <button onClick={onDismiss} className="p-2.5 flex-shrink-0 flex items-center justify-center" style={{ color: 'var(--game-text-muted)', minWidth: '44px', minHeight: '44px' }} aria-label="Dismiss">
              <X className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
