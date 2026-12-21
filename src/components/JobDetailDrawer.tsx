import { AnimatePresence, motion } from 'framer-motion';
import { useCallback } from 'react';
import { useJobs } from '../context/JobContext';
import { useEscapeKey } from '../hooks/useEscapeKey';
import { useLockBodyScroll } from '../hooks/useLockBodyScroll';
import { CheckCircleIcon, CheckIcon, CloseIcon, HeartIcon } from './Icons';

const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } };
const item = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45 } },
};

export function JobDetailDrawer() {
  const { openJob, setOpenJobId, isSaved, toggleSaved, setApplyJobId, hasApplied } = useJobs();

  const close = useCallback(() => setOpenJobId(null), [setOpenJobId]);
  useEscapeKey(Boolean(openJob), close);
  useLockBodyScroll(Boolean(openJob));

  const saved = openJob ? isSaved(openJob.id) : false;
  const applied = openJob ? hasApplied(openJob.id) : false;

  return (
    <AnimatePresence>
      {openJob && (
        <>
          <motion.div
            className="scrim"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={close}
          />

          <motion.aside
            className="drawer"
            role="dialog"
            aria-modal="true"
            aria-label={`${openJob.title} at ${openJob.company}`}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 36 }}
          >
            <div className="drawer-head">
              <div style={{ display: 'flex', gap: '0.9rem', alignItems: 'flex-start' }}>
                <span
                  className="logo"
                  style={{ background: `${openJob.accent}22`, color: openJob.accent }}
                  aria-hidden="true"
                >
                  {openJob.logo}
                </span>
                <div style={{ flex: 1 }}>
                  <h2 style={{ fontSize: '1.3rem' }}>{openJob.title}</h2>
                  <p className="job-company">
                    {openJob.company} · {openJob.location}
                  </p>
                </div>
                <button type="button" className="icon-btn" onClick={close} aria-label="Close">
                  <CloseIcon size={16} />
                </button>
              </div>

              <div className="job-tags" style={{ marginTop: '0.9rem' }}>
                {openJob.tags.map((tag) => (
                  <span className="tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <motion.div className="drawer-body" variants={stagger} initial="hidden" animate="show">
              <motion.div className="detail-grid" variants={item}>
                <div className="detail-tile">
                  <small>Compensation</small>
                  <b>
                    ₹{openJob.salaryMin}–{openJob.salaryMax}L
                  </b>
                </div>
                <div className="detail-tile">
                  <small>Type</small>
                  <b>{openJob.type}</b>
                </div>
                <div className="detail-tile">
                  <small>Mode</small>
                  <b>{openJob.mode}</b>
                </div>
                <div className="detail-tile">
                  <small>Level</small>
                  <b>{openJob.level}</b>
                </div>
              </motion.div>

              <motion.div className="detail-block" variants={item}>
                <h4>About the role</h4>
                <p style={{ color: 'var(--text-dim)' }}>{openJob.summary}</p>
              </motion.div>

              <motion.div className="detail-block" variants={item}>
                <h4>What you will do</h4>
                <ul className="detail-list">
                  {openJob.responsibilities.map((line) => (
                    <li key={line}>
                      <CheckIcon size={14} />
                      {line}
                    </li>
                  ))}
                </ul>
              </motion.div>

              <motion.div className="detail-block" variants={item}>
                <h4>What they are looking for</h4>
                <ul className="detail-list">
                  {openJob.requirements.map((line) => (
                    <li key={line}>
                      <CheckIcon size={14} />
                      {line}
                    </li>
                  ))}
                </ul>
              </motion.div>

              <motion.div className="detail-block" variants={item}>
                <h4>Perks</h4>
                <div className="job-tags">
                  {openJob.perks.map((perk) => (
                    <span className="tag" key={perk}>
                      {perk}
                    </span>
                  ))}
                </div>
              </motion.div>
            </motion.div>

            <div className="drawer-foot">
              <motion.button
                type="button"
                className="btn btn-primary"
                style={{ flex: 1 }}
                disabled={applied}
                onClick={() => setApplyJobId(openJob.id)}
                whileHover={applied ? undefined : { y: -2 }}
                whileTap={applied ? undefined : { scale: 0.98 }}
              >
                {applied ? (
                  <>
                    <CheckCircleIcon size={16} /> Application sent
                  </>
                ) : (
                  'Apply now'
                )}
              </motion.button>

              <motion.button
                type="button"
                className="btn btn-ghost"
                onClick={() => toggleSaved(openJob)}
                whileTap={{ scale: 0.96 }}
                aria-pressed={saved}
              >
                <HeartIcon size={16} filled={saved} />
                {saved ? 'Saved' : 'Save'}
              </motion.button>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
