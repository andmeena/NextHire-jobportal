import { AnimatePresence, motion } from 'framer-motion';
import { useJobs } from '../context/JobContext';

export function Toasts() {
  const { toasts, dismissToast } = useJobs();

  return (
    <div className="toast-stack" role="status" aria-live="polite">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.button
            type="button"
            key={toast.id}
            className="toast"
            data-tone={toast.tone}
            layout
            initial={{ opacity: 0, y: 24, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
            onClick={() => dismissToast(toast.id)}
          >
            <span className="toast-dot" />
            {toast.message}
          </motion.button>
        ))}
      </AnimatePresence>
    </div>
  );
}
