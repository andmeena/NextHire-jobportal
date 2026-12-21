import { motion } from 'framer-motion';
import { JobProvider, useJobs } from './context/JobContext';
import { Aurora } from './components/Aurora';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FilterPanel } from './components/FilterPanel';
import { JobList } from './components/JobList';
import { SavedPanel } from './components/SavedPanel';
import { ApplicationsPanel } from './components/ApplicationsPanel';
import { JobDetailDrawer } from './components/JobDetailDrawer';
import { ApplyModal } from './components/ApplyModal';
import { CompanyMarquee } from './components/CompanyMarquee';
import { Toasts } from './components/Toasts';
import { Footer } from './components/Footer';
import { Reveal } from './components/Reveal';

function Workspace() {
  const { tab } = useJobs();

  return (
    <>
      <Navbar />

      {tab === 'browse' && <Hero />}

      {tab === 'browse' && (
        <Reveal className="shell" delay={0.1}>
          <CompanyMarquee />
        </Reveal>
      )}

      <main className="shell section">
        {/*
         * Keyed so each tab animates in, but deliberately NOT wrapped in
         * AnimatePresence: these panels contain their own AnimatePresence with
         * mode="popLayout", and a nested presence tree can leave the outgoing
         * panel waiting on children that never finish exiting — which stalls
         * the swap entirely. An entry animation alone is enough here.
         */}
        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
        >
          {tab === 'browse' && (
            <div className="jobs-layout">
              <FilterPanel />
              <JobList />
            </div>
          )}
          {tab === 'saved' && <SavedPanel />}
          {tab === 'applications' && <ApplicationsPanel />}
        </motion.div>
      </main>

      <Footer />
      <JobDetailDrawer />
      <ApplyModal />
      <Toasts />
    </>
  );
}

export default function App() {
  return (
    <JobProvider>
      <div className="app">
        <Aurora />
        <Workspace />
      </div>
    </JobProvider>
  );
}
