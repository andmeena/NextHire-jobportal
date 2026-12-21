import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useJobs } from '../context/JobContext';
import { JobCard } from './JobCard';
import { SkeletonList } from './SkeletonList';
import type { SortKey } from '../types';

const PAGE_SIZE = 6;

const SORTS: { id: SortKey; label: string }[] = [
  { id: 'relevant', label: 'Relevant' },
  { id: 'recent', label: 'Newest' },
  { id: 'salary', label: 'Top pay' },
];

export function JobList() {
  const { filteredJobs, loading, filters, setFilters, resetFilters, activeFilterCount } = useJobs();
  const [visible, setVisible] = useState(PAGE_SIZE);

  // A new filter set means a new result list — start again from the top.
  useEffect(() => {
    setVisible(PAGE_SIZE);
  }, [filters]);

  if (loading) return <SkeletonList />;

  const shown = filteredJobs.slice(0, visible);
  const remaining = filteredJobs.length - shown.length;

  return (
    <div id="results">
      <div className="results-bar">
        <p>
          <strong>{filteredJobs.length}</strong> {filteredJobs.length === 1 ? 'role' : 'roles'}
          {activeFilterCount > 0 ? ' matching your filters' : ' open right now'}
        </p>

        <div className="sort-group" role="group" aria-label="Sort results">
          {SORTS.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              className="sort-btn"
              data-active={filters.sort === id}
              onClick={() => setFilters((current) => ({ ...current, sort: id }))}
            >
              {filters.sort === id && (
                <motion.span
                  layoutId="sort-pill"
                  className="nav-tab-bg"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                />
              )}
              {label}
            </button>
          ))}
        </div>
      </div>

      {filteredJobs.length === 0 ? (
        <motion.div
          className="empty"
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
        >
          <motion.span
            className="empty-emoji"
            animate={{ rotate: [0, -8, 8, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, repeatDelay: 1.2 }}
          >
            🔍
          </motion.span>
          <h3>Nothing matches yet</h3>
          <p>Try widening the pay range, or clearing a filter or two.</p>
          <button type="button" className="btn btn-ghost btn-sm" onClick={resetFilters}>
            Clear all filters
          </button>
        </motion.div>
      ) : (
        <motion.div className="job-grid" layout>
          <AnimatePresence mode="popLayout">
            {shown.map((job, index) => (
              <JobCard key={job.id} job={job} index={index} />
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      {remaining > 0 && (
        <motion.div
          layout
          style={{ display: 'grid', placeItems: 'center', marginTop: '1.5rem' }}
        >
          <motion.button
            type="button"
            className="btn btn-ghost"
            onClick={() => setVisible((v) => v + PAGE_SIZE)}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            Load {Math.min(remaining, PAGE_SIZE)} more
          </motion.button>
        </motion.div>
      )}
    </div>
  );
}
