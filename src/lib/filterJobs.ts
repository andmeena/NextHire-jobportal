import type { Filters, Job } from '../types';

/** Does this job satisfy every active filter? */
export function matchesFilters(job: Job, filters: Filters): boolean {
  const query = filters.query.trim().toLowerCase();

  if (query) {
    const haystack = [job.title, job.company, job.summary, ...job.tags].join(' ').toLowerCase();
    if (!haystack.includes(query)) return false;
  }
  if (filters.location !== 'Anywhere' && job.location !== filters.location) return false;
  if (filters.types.length && !filters.types.includes(job.type)) return false;
  if (filters.modes.length && !filters.modes.includes(job.mode)) return false;
  if (filters.levels.length && !filters.levels.includes(job.level)) return false;
  if (job.salaryMax < filters.minSalary) return false;

  return true;
}

/** Filter then sort — pure, so it can be tested without rendering. */
export function filterJobs(jobs: Job[], filters: Filters): Job[] {
  const matched = jobs.filter((job) => matchesFilters(job, filters));

  switch (filters.sort) {
    case 'recent':
      return matched.sort((a, b) => a.postedDaysAgo - b.postedDaysAgo);
    case 'salary':
      return matched.sort((a, b) => b.salaryMax - a.salaryMax);
    default:
      return matched.sort(
        (a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)),
      );
  }
}

/** How many filters the user has actively set — drives the "Clear" affordance. */
export function countActiveFilters(filters: Filters): number {
  return (
    filters.types.length +
    filters.modes.length +
    filters.levels.length +
    (filters.location !== 'Anywhere' ? 1 : 0) +
    (filters.minSalary > 0 ? 1 : 0) +
    (filters.query.trim() ? 1 : 0)
  );
}
