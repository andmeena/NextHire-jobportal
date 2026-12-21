export interface ApplicationForm {
  name: string;
  email: string;
  phone: string;
  experienceYears: string;
  portfolio: string;
  coverLetter: string;
}

export type ApplicationErrors = Partial<Record<keyof ApplicationForm, string>>;

export const EMPTY_APPLICATION: ApplicationForm = {
  name: '',
  email: '',
  phone: '',
  experienceYears: '1-3',
  portfolio: '',
  coverLetter: '',
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const URL = /^https?:\/\/\S+\.\S+/;

/** Validates one step of the apply wizard. Pure, so it is unit-testable. */
export function validateStep(step: number, form: ApplicationForm): ApplicationErrors {
  const errors: ApplicationErrors = {};

  if (step === 0) {
    if (form.name.trim().length < 2) errors.name = 'Please enter your full name.';
    if (!EMAIL.test(form.email.trim())) errors.email = 'Please enter a valid email address.';
    if (form.phone.replace(/\D/g, '').length < 10)
      errors.phone = 'Please enter a 10-digit phone number.';
  }

  if (step === 1) {
    if (form.coverLetter.trim().length < 40)
      errors.coverLetter = 'A short note of at least 40 characters helps your application.';
    if (form.portfolio.trim() && !URL.test(form.portfolio.trim()))
      errors.portfolio = 'Include the full URL, starting with https://';
  }

  return errors;
}
