import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from 'react';
import { JOBS } from '../data/jobs';
import { EMPTY_FILTERS, type Application, type Filters, type Job } from '../types';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { countActiveFilters, filterJobs } from '../lib/filterJobs';

export type Tab = 'browse' | 'saved' | 'applications';

export interface Toast {
  id: number;
  message: string;
  tone: 'success' | 'info';
}

interface JobContextValue {
  jobs: Job[];
  loading: boolean;
  filters: Filters;
  setFilters: Dispatch<SetStateAction<Filters>>;
  resetFilters: () => void;
  filteredJobs: Job[];
  activeFilterCount: number;
  savedIds: string[];
  savedJobs: Job[];
  toggleSaved: (job: Job) => void;
  isSaved: (id: string) => boolean;
  applications: Application[];
  submitApplication: (
    job: Job,
    form: Pick<
      Application,
      'name' | 'email' | 'phone' | 'experienceYears' | 'portfolio' | 'coverLetter'
    >,
  ) => void;
  hasApplied: (jobId: string) => boolean;
  openJob: Job | null;
  setOpenJobId: (id: string | null) => void;
  applyJob: Job | null;
  setApplyJobId: (id: string | null) => void;
  tab: Tab;
  setTab: (tab: Tab) => void;
  toasts: Toast[];
  pushToast: (message: string, tone?: Toast['tone']) => void;
  dismissToast: (id: number) => void;
}

const JobContext = createContext<JobContextValue | null>(null);

let toastSeq = 0;

export function JobProvider({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState<Filters>(EMPTY_FILTERS);
  const [savedIds, setSavedIds] = useLocalStorage<string[]>('nexthire:saved', []);
  const [applications, setApplications] = useLocalStorage<Application[]>('nexthire:applications', []);
  const [openJobId, setOpenJobId] = useState<string | null>(null);
  const [applyJobId, setApplyJobId] = useState<string | null>(null);
  const [tab, setTab] = useState<Tab>('browse');
  const [toasts, setToasts] = useState<Toast[]>([]);

  // Simulate the first fetch so the skeleton state is visible.
  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 900);
    return () => window.clearTimeout(timer);
  }, []);

  const pushToast = useCallback((message: string, tone: Toast['tone'] = 'success') => {
    const id = ++toastSeq;
    setToasts((current) => [...current, { id, message, tone }]);
    window.setTimeout(() => {
      setToasts((current) => current.filter((t) => t.id !== id));
    }, 3200);
  }, []);

  const dismissToast = useCallback((id: number) => {
    setToasts((current) => current.filter((t) => t.id !== id));
  }, []);

  const resetFilters = useCallback(() => setFilters(EMPTY_FILTERS), []);

  const isSaved = useCallback((id: string) => savedIds.includes(id), [savedIds]);

  const toggleSaved = useCallback(
    (job: Job) => {
      const already = savedIds.includes(job.id);
      setSavedIds(already ? savedIds.filter((id) => id !== job.id) : [job.id, ...savedIds]);
      pushToast(
        already ? `Removed ${job.title} from saved` : `Saved ${job.title}`,
        already ? 'info' : 'success',
      );
    },
    [savedIds, pushToast, setSavedIds],
  );

  const hasApplied = useCallback(
    (jobId: string) => applications.some((a) => a.jobId === jobId),
    [applications],
  );

  const submitApplication = useCallback<JobContextValue['submitApplication']>(
    (job, form) => {
      const application: Application = {
        id: `app-${Date.now()}`,
        jobId: job.id,
        jobTitle: job.title,
        company: job.company,
        logo: job.logo,
        accent: job.accent,
        appliedAt: new Date().toISOString(),
        status: 'Submitted',
        ...form,
      };
      setApplications((current) => [application, ...current]);
      pushToast(`Application sent to ${job.company}`);
    },
    [pushToast, setApplications],
  );

  const filteredJobs = useMemo(() => filterJobs(JOBS, filters), [filters]);
  const activeFilterCount = countActiveFilters(filters);

  const savedJobs = useMemo(
    () => savedIds.map((id) => JOBS.find((job) => job.id === id)).filter((job): job is Job => Boolean(job)),
    [savedIds],
  );

  const openJob = useMemo(() => JOBS.find((job) => job.id === openJobId) ?? null, [openJobId]);
  const applyJob = useMemo(() => JOBS.find((job) => job.id === applyJobId) ?? null, [applyJobId]);

  const value: JobContextValue = {
    jobs: JOBS,
    loading,
    filters,
    setFilters,
    resetFilters,
    filteredJobs,
    activeFilterCount,
    savedIds,
    savedJobs,
    toggleSaved,
    isSaved,
    applications,
    submitApplication,
    hasApplied,
    openJob,
    setOpenJobId,
    applyJob,
    setApplyJobId,
    tab,
    setTab,
    toasts,
    pushToast,
    dismissToast,
  };

  return <JobContext.Provider value={value}>{children}</JobContext.Provider>;
}

export function useJobs() {
  const context = useContext(JobContext);
  if (!context) throw new Error('useJobs must be used inside <JobProvider>');
  return context;
}
