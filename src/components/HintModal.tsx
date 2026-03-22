import { motion, AnimatePresence } from 'motion/react';
import { Lightbulb } from 'lucide-react';

interface HintModalProps {
  show: boolean;
  hintText: string;
  onDismiss: () => void;
}

export function HintModal({ show, hintText, onDismiss }: HintModalProps) {
  return (
    <AnimatePresence>
      {show && (
        <>
          <motion.div
            className="fixed inset-0 z-50"
            style={{ backgroundColor: 'rgba(11, 15, 26, 0.85)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={onDismiss}
          />
          <motion.div
            className="fixed z-50 px-6"
            style={{ top: '50%', left: '50%', transform: 'translate(-50%, -50%)', maxWidth: '360px', width: '100%' }}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
          >
            <div
              className="px-6 py-6 rounded-2xl text-center"
              style={{ backgroundColor: 'var(--game-surface-elevated)', border: '1px solid rgba(77, 166, 255, 0.3)' }}
            >
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-3"
                style={{ backgroundColor: 'rgba(251, 191, 54, 0.15)' }}
              >
                <Lightbulb className="w-5 h-5" style={{ color: '#FBB036' }} />
              </div>

              <h3
                className="mb-3"
                style={{ color: 'var(--game-text)', fontSize: '1rem', fontWeight: 600 }}
              >
                Hint
              </h3>

              <p
                className="mb-5"
                style={{ color: '#cbd5e1', fontSize: '0.9375rem', lineHeight: '1.6' }}
              >
                {hintText}
              </p>

              <button
                onClick={onDismiss}
                className="w-full px-4 py-2.5 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: 'rgba(77, 166, 255, 0.2)', color: 'var(--game-primary)', fontSize: '0.875rem', fontWeight: 600, minHeight: '48px' }}
                autoFocus
              >
                Got it
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
