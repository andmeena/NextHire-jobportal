export type JobType = 'Full-time' | 'Part-time' | 'Contract' | 'Internship';
export type WorkMode = 'Remote' | 'Hybrid' | 'On-site';
export type ExperienceLevel = 'Entry' | 'Mid' | 'Senior' | 'Lead';
export type SortKey = 'relevant' | 'recent' | 'salary';

export interface Job {
  id: string;
  title: string;
  company: string;
  logo: string;
  accent: string;
  location: string;
  type: JobType;
  mode: WorkMode;
  level: ExperienceLevel;
  /** Annual compensation floor, in lakhs per annum. */
  salaryMin: number;
  /** Annual compensation ceiling, in lakhs per annum. */
  salaryMax: number;
  postedDaysAgo: number;
  applicants: number;
  teamSize: string;
  tags: string[];
  summary: string;
  responsibilities: string[];
  requirements: string[];
  perks: string[];
  featured?: boolean;
}

export interface Application {
  id: string;
  jobId: string;
  jobTitle: string;
  company: string;
  logo: string;
  accent: string;
  name: string;
  email: string;
  phone: string;
  experienceYears: string;
  portfolio: string;
  coverLetter: string;
  appliedAt: string;
  status: 'Submitted' | 'In review' | 'Interview';
}

export interface Filters {
  query: string;
  location: string;
  types: JobType[];
  modes: WorkMode[];
  levels: ExperienceLevel[];
  minSalary: number;
  sort: SortKey;
}

export const JOB_TYPES: JobType[] = ['Full-time', 'Part-time', 'Contract', 'Internship'];
export const WORK_MODES: WorkMode[] = ['Remote', 'Hybrid', 'On-site'];
export const LEVELS: ExperienceLevel[] = ['Entry', 'Mid', 'Senior', 'Lead'];

export const EMPTY_FILTERS: Filters = {
  query: '',
  location: 'Anywhere',
  types: [],
  modes: [],
  levels: [],
  minSalary: 0,
  sort: 'relevant',
};
