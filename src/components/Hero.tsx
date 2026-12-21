import { useEffect, useState } from 'react';
import { AnimatePresence, motion, type Variants } from 'framer-motion';
import { JOBS } from '../data/jobs';
import { useCountUp } from '../hooks/useCountUp';
import { SearchBar } from './SearchBar';
import { SparkleIcon } from './Icons';

const ROLES = ['frontend engineers', 'product designers', 'data analysts', 'platform engineers'];

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};

const line: Variants = {
  hidden: { opacity: 0, y: 22, filter: 'blur(6px)' },
  show: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

function Stat({ value, suffix, label }: { value: number; suffix?: string; label: string }) {
  const count = useCountUp(value, 1600);
  return (
    <div className="stat">
      <b>
        {count.toLocaleString('en-IN')}
        {suffix}
      </b>
      <small>{label}</small>
    </div>
  );
}

export function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % ROLES.length), 2600);
    return () => window.clearInterval(timer);
  }, []);

  const companies = new Set(JOBS.map((job) => job.company)).size;

  return (
    <section className="shell hero" id="top">
      <motion.div variants={container} initial="hidden" animate="show">
        <motion.p variants={line} className="hero-badge">
          <b>NEW</b>
          <SparkleIcon size={14} />
          {JOBS.filter((job) => job.postedDaysAgo <= 3).length} roles posted this week
        </motion.p>

        <motion.h1 variants={line}>
          Find work that moves you,{' '}
          <span className="hero-rotator">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={ROLES[index]}
                className="gradient-text"
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: '-100%', opacity: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                {ROLES[index]}
              </motion.span>
            </AnimatePresence>
          </span>
        </motion.h1>

        <motion.p variants={line} className="hero-sub">
          A curated board of {JOBS.length} openings across {companies} teams. Filter by stack, mode
          and pay, then apply in three steps — no account required.
        </motion.p>
      </motion.div>

      <SearchBar />

      <motion.div
        className="hero-stats"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <Stat value={JOBS.length} label="Open roles" />
        <Stat value={companies} label="Hiring teams" />
        <Stat value={JOBS.reduce((sum, job) => sum + job.applicants, 0)} label="Applicants" />
        <Stat value={92} suffix="%" label="Reply rate" />
      </motion.div>
    </section>
  );
}
