import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useJobs } from '../context/JobContext';
import { useEscapeKey } from '../hooks/useEscapeKey';
import { useLockBodyScroll } from '../hooks/useLockBodyScroll';
import { ArrowLeftIcon, ArrowRightIcon, CloseIcon } from './Icons';
import {
  EMPTY_APPLICATION,
  validateStep,
  type ApplicationErrors,
  type ApplicationForm,
} from '../lib/validateApplication';

const STEPS = ['About you', 'Experience', 'Review'];

export function ApplyModal() {
  const { applyJob, setApplyJobId, submitApplication, setOpenJobId } = useJobs();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<ApplicationForm>(EMPTY_APPLICATION);
  const [errors, setErrors] = useState<ApplicationErrors>({});
  const [direction, setDirection] = useState(1);
  const [done, setDone] = useState(false);

  const close = useCallback(() => setApplyJobId(null), [setApplyJobId]);
  useEscapeKey(Boolean(applyJob), close);
  useLockBodyScroll(Boolean(applyJob));

  // Reset the wizard each time it opens for a different role.
  useEffect(() => {
    if (applyJob) {
      setStep(0);
      setErrors({});
      setDone(false);
      setDirection(1);
    }
  }, [applyJob]);

  const update = (key: keyof ApplicationForm, value: string) => {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  };

  const next = () => {
    const found = validateStep(step, form);
    if (Object.keys(found).length) {
      setErrors(found);
      return;
    }
    setDirection(1);
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
  };

  const back = () => {
    setDirection(-1);
    setStep((s) => Math.max(s - 1, 0));
  };

  const submit = () => {
    if (!applyJob) return;
    submitApplication(applyJob, form);
    setDone(true);
    window.setTimeout(() => {
      setApplyJobId(null);
      setOpenJobId(null);
      setForm(EMPTY_APPLICATION);
    }, 2000);
  };

  return (
    <AnimatePresence>
      {applyJob && (
        <>
          <motion.div
            className="scrim"
            style={{ zIndex: 75 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          />

          <div className="modal">
            <motion.div
              className="modal-panel"
              role="dialog"
              aria-modal="true"
              aria-label={`Apply to ${applyJob.title}`}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            >
              {done ? (
                <div className="success">
                  <motion.div
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                  >
                    <svg width="76" height="76" viewBox="0 0 76 76" aria-hidden="true">
                      <circle
                        className="draw-ring"
                        cx="38"
                        cy="38"
                        r="33"
                        fill="none"
                        stroke="#34d399"
                        strokeWidth="3"
                      />
                      <path
                        className="draw-tick"
                        d="M24 39.5 34 49l18-20"
                        fill="none"
                        stroke="#34d399"
                        strokeWidth="4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </motion.div>
                  <h3>Application sent</h3>
                  <p>
                    {applyJob.company} has your details for the {applyJob.title} role. You will hear
                    back within a week.
                  </p>
                </div>
              ) : (
                <>
                  <div className="modal-head">
                    <div
                      style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}
                    >
                      <div style={{ flex: 1 }}>
                        <h3>Apply · {applyJob.title}</h3>
                        <p>
                          {applyJob.company} · {applyJob.location} · ₹{applyJob.salaryMin}–
                          {applyJob.salaryMax}L
                        </p>
                      </div>
                      <button
                        type="button"
                        className="icon-btn"
                        onClick={close}
                        aria-label="Close"
                      >
                        <CloseIcon size={16} />
                      </button>
                    </div>

                    <div className="steps">
                      {STEPS.map((label, i) => (
                        <div key={label} style={{ display: 'contents' }}>
                          <span
                            className="step-dot"
                            data-state={i === step ? 'active' : i < step ? 'done' : 'todo'}
                          >
                            <b>{i < step ? '✓' : i + 1}</b>
                            {label}
                          </span>
                          {i < STEPS.length - 1 && (
                            <span className="step-line">
                              <motion.i
                                initial={false}
                                animate={{ scaleX: i < step ? 1 : 0 }}
                                style={{ originX: 0 }}
                                transition={{ duration: 0.35, ease: 'easeOut' }}
                              />
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="modal-body">
                    <AnimatePresence mode="wait" initial={false} custom={direction}>
                      <motion.div
                        key={step}
                        custom={direction}
                        initial={{ opacity: 0, x: direction * 40 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: direction * -40 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="form-grid"
                      >
                        {step === 0 && (
                          <>
                            <div className="field">
                              <label htmlFor="name">Full name</label>
                              <input
                                id="name"
                                className="input"
                                value={form.name}
                                placeholder="Maghil R"
                                onChange={(e) => update('name', e.target.value)}
                              />
                              {errors.name && <span className="field-error">{errors.name}</span>}
                            </div>
                            <div className="form-row">
                              <div className="field">
                                <label htmlFor="email">Email</label>
                                <input
                                  id="email"
                                  className="input"
                                  type="email"
                                  value={form.email}
                                  placeholder="you@example.com"
                                  onChange={(e) => update('email', e.target.value)}
                                />
                                {errors.email && (
                                  <span className="field-error">{errors.email}</span>
                                )}
                              </div>
                              <div className="field">
                                <label htmlFor="phone">Phone</label>
                                <input
                                  id="phone"
                                  className="input"
                                  value={form.phone}
                                  placeholder="98765 43210"
                                  onChange={(e) => update('phone', e.target.value)}
                                />
                                {errors.phone && (
                                  <span className="field-error">{errors.phone}</span>
                                )}
                              </div>
                            </div>
                          </>
                        )}

                        {step === 1 && (
                          <>
                            <div className="form-row">
                              <div className="field">
                                <label htmlFor="years">Years of experience</label>
                                <select
                                  id="years"
                                  className="select"
                                  value={form.experienceYears}
                                  onChange={(e) => update('experienceYears', e.target.value)}
                                >
                                  <option value="0-1">Less than 1 year</option>
                                  <option value="1-3">1–3 years</option>
                                  <option value="3-5">3–5 years</option>
                                  <option value="5-8">5–8 years</option>
                                  <option value="8+">8+ years</option>
                                </select>
                              </div>
                              <div className="field">
                                <label htmlFor="portfolio">Portfolio or GitHub</label>
                                <input
                                  id="portfolio"
                                  className="input"
                                  value={form.portfolio}
                                  placeholder="https://github.com/…"
                                  onChange={(e) => update('portfolio', e.target.value)}
                                />
                                {errors.portfolio && (
                                  <span className="field-error">{errors.portfolio}</span>
                                )}
                              </div>
                            </div>
                            <div className="field">
                              <label htmlFor="cover">Why this role?</label>
                              <textarea
                                id="cover"
                                className="textarea"
                                value={form.coverLetter}
                                placeholder={`A few lines on why ${applyJob.company} and what you would bring to the team.`}
                                onChange={(e) => update('coverLetter', e.target.value)}
                              />
                              <div
                                style={{
                                  display: 'flex',
                                  justifyContent: 'space-between',
                                  fontSize: '0.74rem',
                                  color: 'var(--text-faint)',
                                }}
                              >
                                <span>{errors.coverLetter ?? 'Keep it specific and short.'}</span>
                                <span>{form.coverLetter.trim().length} chars</span>
                              </div>
                            </div>
                          </>
                        )}

                        {step === 2 && (
                          <div className="review-list">
                            <div className="review-row">
                              <span>Role</span>
                              <b>
                                {applyJob.title} · {applyJob.company}
                              </b>
                            </div>
                            <div className="review-row">
                              <span>Name</span>
                              <b>{form.name}</b>
                            </div>
                            <div className="review-row">
                              <span>Email</span>
                              <b>{form.email}</b>
                            </div>
                            <div className="review-row">
                              <span>Phone</span>
                              <b>{form.phone}</b>
                            </div>
                            <div className="review-row">
                              <span>Experience</span>
                              <b>{form.experienceYears} years</b>
                            </div>
                            <div className="review-row">
                              <span>Portfolio</span>
                              <b>{form.portfolio || '—'}</b>
                            </div>
                            <div className="review-row">
                              <span>Note</span>
                              <b style={{ maxWidth: '60%' }}>{form.coverLetter}</b>
                            </div>
                          </div>
                        )}
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  <div className="modal-foot">
                    <button
                      type="button"
                      className="btn btn-quiet"
                      onClick={back}
                      disabled={step === 0}
                    >
                      <ArrowLeftIcon size={15} /> Back
                    </button>

                    {step < STEPS.length - 1 ? (
                      <motion.button
                        type="button"
                        className="btn btn-primary"
                        onClick={next}
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.97 }}
                      >
                        Continue <ArrowRightIcon size={15} />
                      </motion.button>
                    ) : (
                      <motion.button
                        type="button"
                        className="btn btn-primary"
                        onClick={submit}
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.97 }}
                      >
                        Submit application
                      </motion.button>
                    )}
                  </div>
                </>
              )}
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
