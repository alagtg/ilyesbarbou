import type { Language } from './i18n';

export type ContactFieldName = 'name' | 'email' | 'subject' | 'message';
export type ContactRequiredFieldName = 'name' | 'email' | 'message';

export interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactFieldValidationResult {
  valid: boolean;
  error?: string;
}

export interface ContactFormValidationSummary {
  valid: boolean;
  errors: Partial<Record<ContactFieldName, string>>;
}

export interface ContactFormProgress {
  completedRequired: number;
  totalRequired: number;
  subjectProvided: boolean;
  percent: number;
  isReadyToSubmit: boolean;
}

export const CONTACT_MIN_NAME_LENGTH = 2;
export const CONTACT_MIN_SUBJECT_LENGTH = 3;
export const CONTACT_MIN_MESSAGE_LENGTH = 5;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactField(
  field: ContactFieldName,
  rawValue: string,
  lang: Language = 'en'
): ContactFieldValidationResult {
  const value = (rawValue || '').trim();
  const isFr = lang === 'fr';

  if (field === 'name') {
    if (!value) {
      return {
        valid: false,
        error: isFr
          ? 'Veuillez saisir votre nom ou prénom (au moins 2 caractères).'
          : 'Please enter your name (at least 2 characters).',
      };
    }
    if (value.length < CONTACT_MIN_NAME_LENGTH) {
      return {
        valid: false,
        error: isFr
          ? 'Nom trop court : ajoutez au moins 1 caractère pour atteindre 2 caractères.'
          : 'Name is too short: add at least 1 more character (minimum 2).',
      };
    }
    return { valid: true };
  }

  if (field === 'email') {
    if (!value) {
      return {
        valid: false,
        error: isFr
          ? 'Veuillez saisir votre adresse e-mail au format nom@domaine.com.'
          : 'Please enter your email address in the format name@domain.com.',
      };
    }
    if (/\s/.test(value)) {
      return {
        valid: false,
        error: isFr
          ? 'Supprimez les espaces dans votre adresse e-mail (ex. : nom@domaine.com).'
          : 'Remove spaces from your email address (e.g., name@domain.com).',
      };
    }
    if (!value.includes('@')) {
      return {
        valid: false,
        error: isFr
          ? 'Il manque le symbole « @ » dans votre adresse (ex. : nom@domaine.com).'
          : 'Missing the "@" symbol in your email address (e.g., name@domain.com).',
      };
    }
    const parts = value.split('@');
    if (parts.length !== 2 || !parts[0]) {
      return {
        valid: false,
        error: isFr
          ? 'Ajoutez la partie avant « @ » et un seul symbole « @ » (ex. : nom@domaine.com).'
          : 'Include a valid username before a single "@" symbol (e.g., name@domain.com).',
      };
    }
    const domain = parts[1];
    if (!domain || !domain.includes('.') || domain.startsWith('.') || domain.endsWith('.')) {
      return {
        valid: false,
        error: isFr
          ? 'Ajoutez un nom de domaine complet avec son extension (ex. : .com, .fr, .tn).'
          : 'Add a complete domain with an extension (e.g., .com, .fr, .tn).',
      };
    }
    if (!EMAIL_PATTERN.test(value)) {
      return {
        valid: false,
        error: isFr
          ? 'L’extension du domaine doit contenir au moins 2 lettres (ex. : nom@domaine.com).'
          : 'The domain extension must contain at least 2 letters (e.g., name@domain.com).',
      };
    }
    return { valid: true };
  }

  if (field === 'subject') {
    if (!value) {
      return { valid: true };
    }
    if (value.length < CONTACT_MIN_SUBJECT_LENGTH) {
      const missing = CONTACT_MIN_SUBJECT_LENGTH - value.length;
      return {
        valid: false,
        error: isFr
          ? `Objet trop court (optionnel) : ajoutez ${missing} caractère${missing > 1 ? 's' : ''} ou laissez vide.`
          : `Subject is too short (optional): add ${missing} more character${missing > 1 ? 's' : ''} or leave blank.`,
      };
    }
    return { valid: true };
  }

  if (field === 'message') {
    if (!value) {
      return {
        valid: false,
        error: isFr
          ? 'Écrivez au moins 5 caractères pour présenter votre projet, votre besoin ou vos délais.'
          : 'Write at least 5 characters describing your project, goal, or timeline.',
      };
    }
    if (value.length < CONTACT_MIN_MESSAGE_LENGTH) {
      const missing = CONTACT_MIN_MESSAGE_LENGTH - value.length;
      return {
        valid: false,
        error: isFr
          ? `Message trop court : ajoutez encore ${missing} caractère${missing > 1 ? 's' : ''} pour préciser votre demande.`
          : `Message is too short: add ${missing} more character${missing > 1 ? 's' : ''} to share a bit more detail.`,
      };
    }
    return { valid: true };
  }

  return { valid: true };
}

export function validateContactForm(
  values: ContactFormValues,
  lang: Language = 'en'
): ContactFormValidationSummary {
  const errors: Partial<Record<ContactFieldName, string>> = {};
  const requiredFields: ContactRequiredFieldName[] = ['name', 'email', 'message'];

  for (const field of requiredFields) {
    const result = validateContactField(field, values[field], lang);
    if (!result.valid && result.error) {
      errors[field] = result.error;
    }
  }

  const subjectResult = validateContactField('subject', values.subject, lang);
  if (!subjectResult.valid && subjectResult.error) {
    errors.subject = subjectResult.error;
  }

  return {
    valid: !errors.name && !errors.email && !errors.message,
    errors,
  };
}

export function computeContactFormProgress(values: ContactFormValues): ContactFormProgress {
  const nameValid = validateContactField('name', values.name).valid;
  const emailValid = validateContactField('email', values.email).valid;
  const messageValid = validateContactField('message', values.message).valid;
  const subjectTrimmed = (values.subject || '').trim();
  const subjectProvided =
    subjectTrimmed.length >= CONTACT_MIN_SUBJECT_LENGTH;

  const completedRequired =
    (nameValid ? 1 : 0) + (emailValid ? 1 : 0) + (messageValid ? 1 : 0);
  const totalRequired = 3;

  // Give partial credit while typing valid progress toward required fields, reaching 100% when all 3 required fields are valid.
  const nameScore = nameValid ? 1 : values.name.trim().length > 0 ? 0.35 : 0;
  const emailScore = emailValid
    ? 1
    : values.email.trim().includes('@')
      ? 0.5
      : values.email.trim().length > 0
        ? 0.25
        : 0;
  const messageScore = messageValid
    ? 1
    : Math.min(0.75, (values.message.trim().length / CONTACT_MIN_MESSAGE_LENGTH) * 0.75);

  const rawPercent = Math.round(((nameScore + emailScore + messageScore) / totalRequired) * 100);
  const percent = completedRequired === totalRequired ? 100 : Math.min(99, Math.max(0, rawPercent));

  return {
    completedRequired,
    totalRequired,
    subjectProvided,
    percent,
    isReadyToSubmit: completedRequired === totalRequired,
  };
}
