import { AnimatePresence, motion } from 'framer-motion';
import { useJobs } from '../context/JobContext';
import { JOB_TYPES, LEVELS, WORK_MODES, type Filters } from '../types';
import { LOCATIONS } from '../data/jobs';
import { SlidersIcon } from './Icons';

type ArrayFilterKey = 'types' | 'modes' | 'levels';

export function FilterPanel() {
  const { filters, setFilters, resetFilters, activeFilterCount, filteredJobs } = useJobs();

  function toggleValue(key: ArrayFilterKey, value: string) {
    setFilters((current) => {
      const list = current[key] as string[];
      const next = list.includes(value)
        ? list.filter((item) => item !== value)
        : [...list, value];
      return { ...current, [key]: next } as Filters;
    });
  }

  return (
    <aside className="card filters" aria-label="Filters">
      <div className="filters-head">
        <h3>
          <SlidersIcon size={16} />
          Filters
          <AnimatePresence>
            {activeFilterCount > 0 && (
              <motion.span
                className="nav-count"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 500, damping: 24 }}
              >
                {activeFilterCount}
              </motion.span>
            )}
          </AnimatePresence>
        </h3>
        <AnimatePresence>
          {activeFilterCount > 0 && (
            <motion.button
              type="button"
              className="btn btn-quiet btn-sm"
              onClick={resetFilters}
              initial={{ opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 8 }}
            >
              Clear
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      <div className="filter-group">
        <h4>Location</h4>
        <select
          className="select"
          value={filters.location}
          onChange={(event) =>
            setFilters((current) => ({ ...current, location: event.target.value }))
          }
        >
          {LOCATIONS.map((location) => (
            <option key={location} value={location}>
              {location}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <h4>Employment type</h4>
        <div className="filter-chips">
          {JOB_TYPES.map((type) => (
            <motion.button
              key={type}
              type="button"
              className="chip"
              data-active={filters.types.includes(type)}
              onClick={() => toggleValue('types', type)}
              whileTap={{ scale: 0.94 }}
            >
              {type}
            </motion.button>
          ))}
        </div>
      </div>

      <div className="filter-group">
        <h4>Work mode</h4>
        <div className="filter-chips">
          {WORK_MODES.map((mode) => (
            <motion.button
              key={mode}
              type="button"
              className="chip"
              data-active={filters.modes.includes(mode)}
              onClick={() => toggleValue('modes', mode)}
              whileTap={{ scale: 0.94 }}
            >
              {mode}
            </motion.button>
          ))}
        </div>
      </div>

      <div className="filter-group">
        <h4>Experience</h4>
        <div className="filter-chips">
          {LEVELS.map((level) => (
            <motion.button
              key={level}
              type="button"
              className="chip"
              data-active={filters.levels.includes(level)}
              onClick={() => toggleValue('levels', level)}
              whileTap={{ scale: 0.94 }}
            >
              {level}
            </motion.button>
          ))}
        </div>
      </div>

      <div className="filter-group">
        <h4>Minimum pay</h4>
        <input
          type="range"
          className="range"
          min={0}
          max={60}
          step={2}
          value={filters.minSalary}
          onChange={(event) =>
            setFilters((current) => ({ ...current, minSalary: Number(event.target.value) }))
          }
          aria-label="Minimum salary in lakhs per annum"
        />
        <div className="range-value">
          <span>{filters.minSalary === 0 ? 'Any' : `₹${filters.minSalary}L+`}</span>
          <span>₹60L</span>
        </div>
      </div>

      <div className="filter-group">
        <h4>Matching now</h4>
        <motion.p
          key={filteredJobs.length}
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ fontSize: '0.86rem', color: 'var(--text-dim)' }}
        >
          <strong style={{ color: 'var(--text)' }}>{filteredJobs.length}</strong>{' '}
          {filteredJobs.length === 1 ? 'role matches' : 'roles match'} your filters
        </motion.p>
      </div>
    </aside>
  );
}
