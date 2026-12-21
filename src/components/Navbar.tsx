import { motion } from 'framer-motion';
import { useJobs, type Tab } from '../context/JobContext';
import { useScrolled } from '../hooks/useScrolled';
import { useTheme } from '../hooks/useTheme';
import { ThemeToggle } from './ThemeToggle';

const TABS: { id: Tab; label: string }[] = [
  { id: 'browse', label: 'Browse' },
  { id: 'saved', label: 'Saved' },
  { id: 'applications', label: 'Applications' },
];

export function Navbar() {
  const { tab, setTab, savedIds, applications } = useJobs();
  const scrolled = useScrolled(10);
  const { theme, toggle } = useTheme();

  const counts: Record<Tab, number> = {
    browse: 0,
    saved: savedIds.length,
    applications: applications.length,
  };

  return (
    <header className="nav" data-scrolled={scrolled}>
      <div className="shell nav-inner">
        <motion.a
          href="#top"
          className="brand"
          initial={{ opacity: 0, x: -14 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="brand-mark">H</span>
          Nexthire
        </motion.a>

        <nav className="nav-tabs" aria-label="Sections">
          {TABS.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              className="nav-tab"
              data-active={tab === id}
              onClick={() => setTab(id)}
              aria-current={tab === id ? 'page' : undefined}
            >
              {tab === id && (
                <motion.span
                  layoutId="nav-pill"
                  className="nav-tab-bg"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                />
              )}
              {label}
              {counts[id] > 0 && (
                <motion.span
                  className="nav-count"
                  key={counts[id]}
                  initial={{ scale: 0.4, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 520, damping: 22 }}
                >
                  {counts[id]}
                </motion.span>
              )}
            </button>
          ))}
        </nav>

        <ThemeToggle theme={theme} onToggle={toggle} />
      </div>
    </header>
  );
}
