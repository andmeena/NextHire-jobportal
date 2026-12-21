import { AnimatePresence, motion } from 'framer-motion';
import { useJobs } from '../context/JobContext';

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function ApplicationsPanel() {
  const { applications, setTab, setOpenJobId } = useJobs();

  return (
    <div>
      <div className="section-head">
        <div>
          <p className="eyebrow">Pipeline</p>
          <h2>Your applications</h2>
          <p>
            {applications.length === 0
              ? 'Nothing submitted yet. Applications you send will be tracked here.'
              : `${applications.length} application${applications.length > 1 ? 's' : ''} submitted. Stored in this browser.`}
          </p>
        </div>
        {applications.length > 0 && (
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => setTab('browse')}>
            Apply to more
          </button>
        )}
      </div>

      {applications.length === 0 ? (
        <motion.div
          className="empty"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <motion.span
            className="empty-emoji"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 2.2, repeat: Infinity }}
          >
            📮
          </motion.span>
          <h3>No applications yet</h3>
          <p>Pick a role, fill in three short steps, and track the outcome from here.</p>
          <button type="button" className="btn btn-primary btn-sm" onClick={() => setTab('browse')}>
            Start applying
          </button>
        </motion.div>
      ) : (
        <motion.div style={{ display: 'grid', gap: '0.75rem' }} layout>
          <AnimatePresence mode="popLayout">
            {applications.map((application, index) => (
              <motion.button
                type="button"
                key={application.id}
                className="app-row"
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.38, delay: Math.min(index * 0.05, 0.3) }}
                whileHover={{ x: 4 }}
                onClick={() => setOpenJobId(application.jobId)}
                style={{ textAlign: 'left', width: '100%' }}
              >
                <span
                  className="logo"
                  style={{
                    background: `${application.accent}22`,
                    color: application.accent,
                    width: 42,
                    height: 42,
                    fontSize: '1.15rem',
                  }}
                  aria-hidden="true"
                >
                  {application.logo}
                </span>
                <div className="app-row-main">
                  <h4>{application.jobTitle}</h4>
                  <p>
                    {application.company} · applied {formatDate(application.appliedAt)}
                  </p>
                </div>
                <span className="status-pill" data-status={application.status}>
                  {application.status}
                </span>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
