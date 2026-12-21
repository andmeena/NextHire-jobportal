import { forwardRef } from 'react';
import { motion } from 'framer-motion';
import type { Job } from '../types';
import { useJobs } from '../context/JobContext';
import {
  BriefcaseIcon,
  CheckCircleIcon,
  ClockIcon,
  HeartIcon,
  PinIcon,
  UsersIcon,
} from './Icons';

function postedLabel(days: number) {
  if (days === 0) return 'Today';
  if (days === 1) return 'Yesterday';
  if (days < 7) return `${days} days ago`;
  const weeks = Math.floor(days / 7);
  return `${weeks} week${weeks > 1 ? 's' : ''} ago`;
}

interface JobCardProps {
  job: Job;
  index?: number;
}

/**
 * Forwards its ref so AnimatePresence `mode="popLayout"` can measure the card
 * on exit — without it React warns and the exit animation jumps.
 */
export const JobCard = forwardRef<HTMLElement, JobCardProps>(function JobCard(
  { job, index = 0 },
  ref,
) {
  const { isSaved, toggleSaved, setOpenJobId, hasApplied } = useJobs();
  const saved = isSaved(job.id);
  const applied = hasApplied(job.id);

  return (
    <motion.article
      ref={ref}
      className="job-card"
      data-featured={Boolean(job.featured)}
      layout
      initial={{ opacity: 0, y: 18, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.18 } }}
      transition={{
        duration: 0.42,
        delay: Math.min(index * 0.04, 0.3),
        ease: [0.22, 1, 0.36, 1],
        layout: { type: 'spring', stiffness: 380, damping: 34 },
      }}
      whileHover={{ y: -4 }}
      onClick={() => setOpenJobId(job.id)}
      role="button"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          setOpenJobId(job.id);
        }
      }}
      aria-label={`${job.title} at ${job.company}`}
    >
      <div className="job-card-top">
        <span
          className="logo"
          style={{ background: `${job.accent}22`, color: job.accent }}
          aria-hidden="true"
        >
          {job.logo}
        </span>

        <div className="job-head">
          <h3>
            {job.title}
            {job.featured && <span className="featured-pill">Featured</span>}
          </h3>
          <p className="job-company">
            {job.company} · {job.teamSize}
          </p>
        </div>

        <motion.button
          type="button"
          className="save-btn"
          data-saved={saved}
          onClick={(event) => {
            event.stopPropagation();
            toggleSaved(job);
          }}
          whileTap={{ scale: 0.8 }}
          animate={saved ? { scale: [1, 1.28, 1] } : { scale: 1 }}
          transition={{ duration: 0.34 }}
          aria-pressed={saved}
          aria-label={saved ? `Remove ${job.title} from saved` : `Save ${job.title}`}
        >
          <HeartIcon size={17} filled={saved} />
        </motion.button>
      </div>

      <div className="job-meta">
        <span>
          <PinIcon size={14} /> {job.location}
        </span>
        <span>
          <BriefcaseIcon size={14} /> {job.type} · {job.mode}
        </span>
        <span>
          <UsersIcon size={14} /> {job.applicants} applicants
        </span>
        <span>
          <ClockIcon size={14} /> {postedLabel(job.postedDaysAgo)}
        </span>
      </div>

      <div className="job-card-foot">
        <div className="job-tags">
          {job.tags.slice(0, 4).map((tag) => (
            <span className="tag" key={tag}>
              {tag}
            </span>
          ))}
        </div>

        {applied ? (
          <span className="applied-flag">
            <CheckCircleIcon size={15} /> Applied
          </span>
        ) : (
          <p className="salary">
            ₹{job.salaryMin}–{job.salaryMax}L <small>/ year</small>
          </p>
        )}
      </div>
    </motion.article>
  );
});
