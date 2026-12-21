import { motion, useReducedMotion } from 'framer-motion';
import { COMPANIES } from '../data/jobs';

/** An infinitely scrolling strip of hiring teams. */
export function CompanyMarquee() {
  const reduced = useReducedMotion();
  const row = [...COMPANIES, ...COMPANIES, ...COMPANIES];

  return (
    <div className="marquee" aria-label="Hiring teams">
      <motion.div
        className="marquee-track"
        animate={reduced ? undefined : { x: ['0%', '-33.333%'] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
      >
        {row.map((company, index) => (
          <div className="company-pill" key={`${company.name}-${index}`}>
            <i style={{ background: `${company.accent}22`, color: company.accent }}>
              {company.logo}
            </i>
            {company.name}
            <span className="tag">{company.openRoles} open</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
