import { motion } from 'framer-motion';
import { LOCATIONS, POPULAR_SEARCHES } from '../data/jobs';
import { useJobs } from '../context/JobContext';
import { PinIcon, SearchIcon } from './Icons';

export function SearchBar() {
  const { filters, setFilters, setTab } = useJobs();

  const focusResults = () => {
    setTab('browse');
    document.getElementById('results')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <motion.form
        className="searchbar"
        initial={{ opacity: 0, y: 26, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        onSubmit={(event) => {
          event.preventDefault();
          focusResults();
        }}
      >
        <label className="search-field">
          <SearchIcon size={18} />
          <input
            type="search"
            placeholder="Role, company or skill"
            value={filters.query}
            onChange={(event) =>
              setFilters((current) => ({ ...current, query: event.target.value }))
            }
            aria-label="Search roles, companies and skills"
          />
        </label>

        <div className="search-divider" />

        <label className="search-field">
          <PinIcon size={18} />
          <select
            value={filters.location}
            onChange={(event) =>
              setFilters((current) => ({ ...current, location: event.target.value }))
            }
            aria-label="Location"
          >
            {LOCATIONS.map((location) => (
              <option key={location} value={location}>
                {location}
              </option>
            ))}
          </select>
        </label>

        <motion.button
          type="submit"
          className="btn btn-primary"
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.97 }}
        >
          Search jobs
        </motion.button>
      </motion.form>

      <motion.div
        className="suggest-row"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.5 }}
      >
        <span>Popular:</span>
        {POPULAR_SEARCHES.map((term) => (
          <button
            key={term}
            type="button"
            className="chip"
            data-active={filters.query.toLowerCase() === term.toLowerCase()}
            onClick={() => {
              setFilters((current) => ({
                ...current,
                query: current.query.toLowerCase() === term.toLowerCase() ? '' : term,
              }));
              focusResults();
            }}
          >
            {term}
          </button>
        ))}
      </motion.div>
    </>
  );
}
