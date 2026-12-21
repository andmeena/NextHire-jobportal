import { AnimatePresence, motion } from 'framer-motion';
import { useJobs } from '../context/JobContext';
import { JobCard } from './JobCard';

export function SavedPanel() {
  const { savedJobs, setTab } = useJobs();

  return (
    <div>
      <div className="section-head">
        <div>
          <p className="eyebrow">Shortlist</p>
          <h2>Saved roles</h2>
          <p>
            {savedJobs.length === 0
              ? 'Nothing saved yet — tap the heart on any role to keep it here.'
              : `${savedJobs.length} role${savedJobs.length > 1 ? 's' : ''} kept for later. Stored in this browser.`}
          </p>
        </div>
        {savedJobs.length > 0 && (
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => setTab('browse')}>
            Browse more roles
          </button>
        )}
      </div>

      {savedJobs.length === 0 ? (
        <motion.div
          className="empty"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <motion.span
            className="empty-emoji"
            animate={{ scale: [1, 1.12, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            🤍
          </motion.span>
          <h3>Your shortlist is empty</h3>
          <p>Save a few roles and compare them side by side before you apply.</p>
          <button type="button" className="btn btn-primary btn-sm" onClick={() => setTab('browse')}>
            Find roles
          </button>
        </motion.div>
      ) : (
        <motion.div className="job-grid" layout>
          <AnimatePresence mode="popLayout">
            {savedJobs.map((job, index) => (
              <JobCard key={job.id} job={job} index={index} />
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
