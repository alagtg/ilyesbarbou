import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { AlertCircle, Check, CheckCircle2, Copy, Mail, Phone, Send } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { usePortfolioContent } from '../context/PortfolioContentContext';
import { SocialIcon } from './SocialIcons';
import { sanitizeSafeUrl } from '../utils/security';
import { getShakeAnimation, getShakeTransition } from '../utils/motionPresets';
import {
  computeContactFormProgress,
  validateContactField,
  validateContactForm,
  type ContactFieldName,
} from '../utils/contactForm';

export function ContactSection() {
  const { language, copy } = useLanguage();
  const {
    content: { siteSettings },
  } = usePortfolioContent();
  const contactEmail = siteSettings.email || 'ilyesbarbou@gmail.com';
  const contactPhone = siteSettings.phone || '+21629799413';
  const contactHeading = siteSettings.contactHeading || copy.contact.heading;
  const socialLinks = siteSettings.socialLinks;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [touched, setTouched] = useState<Partial<Record<ContactFieldName, boolean>>>({});
  const [errors, setErrors] = useState<Partial<Record<ContactFieldName, string>>>({});
  const prefersReduced = Boolean(useReducedMotion());
  const [submitted, setSubmitted] = useState(false);
  const [shakeCount, setShakeCount] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  const formValues = useMemo(
    () => ({ name, email, subject, message }),
    [name, email, subject, message]
  );
  const progress = useMemo(() => computeContactFormProgress(formValues), [formValues]);

  // Keep visible corrective messages localized when language toggles
  useEffect(() => {
    setErrors((prev) => {
      const next: Partial<Record<ContactFieldName, string>> = {};
      (Object.keys(prev) as ContactFieldName[]).forEach((field) => {
        if (!prev[field]) return;
        const result = validateContactField(field, formValues[field], language);
        if (!result.valid && result.error) {
          next[field] = result.error;
        }
      });
      return next;
    });
  }, [language]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const updateFieldValidation = (field: ContactFieldName, value: string, force = false) => {
    if (!force && !touched[field]) return;
    const result = validateContactField(field, value, language);
    setErrors((prev) => ({
      ...prev,
      [field]: result.valid ? undefined : result.error,
    }));
  };

  const handleFieldBlur = (field: ContactFieldName, value: string) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    updateFieldValidation(field, value, true);
  };

  const handleCopyEmail = async () => {
    let copied = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(contactEmail);
        copied = true;
      }
    } catch {
      copied = false;
    }

    if (!copied) {
      const textarea = document.createElement('textarea');
      textarea.value = contactEmail;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        copied = document.execCommand('copy');
      } finally {
        document.body.removeChild(textarea);
      }
    }

    if (copied) {
      setCopiedEmail(true);
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopiedEmail(false), 2400);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setTouched({ name: true, email: true, subject: true, message: true });
    const check = validateContactForm(formValues, language);
    if (!check.valid) {
      setErrors(check.errors);
      setSubmitted(false);
      setShakeCount((prev) => prev + 1);
      return;
    }

    setErrors(check.errors.subject ? { subject: check.errors.subject } : {});
    setSubmitted(true);

    const body = encodeURIComponent(`${message.trim()}\n\n— ${name.trim()} (${email.trim()})`);
    const subj = encodeURIComponent(subject.trim() || copy.contact.defaultMailSubject);
    const mailtoHref = sanitizeSafeUrl(`mailto:${contactEmail}?subject=${subj}&body=${body}`);
    if (!mailtoHref) return;
    const link = document.createElement('a');
    link.href = mailtoHref;
    link.click();
  };

  const getFieldBorderClass = (field: ContactFieldName) => {
    if (errors[field]) return 'border-rose-500/80 focus:border-rose-400';
    if (touched[field] && formValues[field].trim() && validateContactField(field, formValues[field], language).valid) {
      return 'border-emerald-500/60 focus:border-emerald-400';
    }
    return 'border-[#2f343b] focus:border-[#ba956e]';
  };

  const isFr = language === 'fr';
  const progressStatusLabel = progress.isReadyToSubmit
    ? isFr
      ? 'Prêt à envoyer'
      : 'Ready to send'
    : isFr
      ? `${progress.completedRequired}/${progress.totalRequired} champs requis complétés`
      : `${progress.completedRequired}/${progress.totalRequired} required fields completed`;

  return (
      <section id="contact" className="bg-[#212428] pt-6 pb-12 sm:pt-8 sm:pb-16 md:pt-14 md:pb-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 md:px-10">
          <div className="mx-auto w-full max-w-2xl lg:max-w-none">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#ba956e]">
              {copy.contact.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white md:text-5xl">
              {contactHeading}
            </h2>

            {/* Validated Contact Form */}
            <motion.form
              onSubmit={handleSubmit}
              noValidate
              animate={getShakeAnimation(shakeCount, prefersReduced)}
              transition={getShakeTransition(prefersReduced)}
              className="mt-5 space-y-3.5 rounded-2xl border border-[#2d323a] bg-[#1c1f23] p-4 sm:mt-8 sm:space-y-4 sm:p-6 md:p-8"
            >
              {/* Live Form Completion Progress */}
              <div
                data-testid="contact-form-progress"
                className="mb-1 space-y-2 rounded-xl border border-[#2a2f37] bg-[#141619] px-3.5 py-2.5 sm:mb-2 sm:px-4 sm:py-3"
              >
                <div className="flex items-center justify-between gap-3 text-xs">
                  <span
                    className={`font-medium ${
                      progress.isReadyToSubmit ? 'text-emerald-300' : 'text-[#c4cfde]'
                    }`}
                  >
                    {progressStatusLabel}
                  </span>
                  <span
                    className={`font-mono-tc font-semibold ${
                      progress.isReadyToSubmit ? 'text-emerald-400' : 'text-[#ba956e]'
                    }`}
                  >
                    {progress.percent}%
                  </span>
                </div>
                <div
                  role="progressbar"
                  aria-valuenow={progress.percent}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={
                    isFr ? 'Progression du formulaire de contact' : 'Contact form completion progress'
                  }
                  className="h-1.5 w-full overflow-hidden rounded-full bg-[#2a2f37]"
                >
                  <div
                    className={`h-full rounded-full transition-all duration-300 ease-out ${
                      progress.isReadyToSubmit ? 'bg-emerald-400' : 'bg-[#ba956e]'
                    }`}
                    style={{ width: `${progress.percent}%` }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3.5 sm:gap-4 md:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-1.5 block text-xs font-medium text-[#c4cfde]">
                    {copy.contact.nameLabel}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    onBlur={() => handleFieldBlur('name', name)}
                    onChange={(e) => {
                      const next = e.target.value;
                      setName(next);
                      updateFieldValidation('name', next);
                    }}
                    placeholder={copy.contact.namePlaceholder}
                    required
                    className={`w-full rounded-lg border bg-[#141619] px-3.5 py-2.5 text-sm text-white placeholder:text-[#878e99] transition-colors focus:outline-none sm:px-4 sm:py-3 ${getFieldBorderClass('name')}`}
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      role="alert"
                      className="mt-1.5 flex items-start gap-1.5 text-xs text-rose-400"
                    >
                      <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="mb-1.5 block text-xs font-medium text-[#c4cfde]">
                    {copy.contact.emailLabel}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    onBlur={() => handleFieldBlur('email', email)}
                    onChange={(e) => {
                      const next = e.target.value;
                      setEmail(next);
                      updateFieldValidation('email', next);
                    }}
                    placeholder={copy.contact.emailPlaceholder}
                    required
                    className={`w-full rounded-lg border bg-[#141619] px-3.5 py-2.5 text-sm text-white placeholder:text-[#878e99] transition-colors focus:outline-none sm:px-4 sm:py-3 ${getFieldBorderClass('email')}`}
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      role="alert"
                      className="mt-1.5 flex items-start gap-1.5 text-xs text-rose-400"
                    >
                      <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="mb-1.5 block text-xs font-medium text-[#c4cfde]">
                  {copy.contact.subjectLabel}
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  onBlur={() => handleFieldBlur('subject', subject)}
                  onChange={(e) => {
                    const next = e.target.value;
                    setSubject(next);
                    updateFieldValidation('subject', next);
                  }}
                  placeholder={copy.contact.subjectPlaceholder}
                  className={`w-full rounded-lg border bg-[#141619] px-3.5 py-2.5 text-sm text-white placeholder:text-[#878e99] transition-colors focus:outline-none sm:px-4 sm:py-3 ${getFieldBorderClass('subject')}`}
                />
                {errors.subject && (
                  <p
                    id="contact-subject-error"
                    role="alert"
                    className="mt-1.5 flex items-start gap-1.5 text-xs text-amber-300"
                  >
                    <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.subject}</span>
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-message" className="mb-1.5 block text-xs font-medium text-[#c4cfde]">
                  {copy.contact.messageLabel}
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  onBlur={() => handleFieldBlur('message', message)}
                  onChange={(e) => {
                    const next = e.target.value;
                    setMessage(next);
                    updateFieldValidation('message', next);
                  }}
                  placeholder={copy.contact.messagePlaceholder}
                  required
                  className={`w-full rounded-lg border bg-[#141619] px-3.5 py-2.5 text-sm text-white placeholder:text-[#878e99] transition-colors focus:outline-none sm:px-4 sm:py-3 ${getFieldBorderClass('message')}`}
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    role="alert"
                    className="mt-1.5 flex items-start gap-1.5 text-xs text-rose-400"
                  >
                    <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  type="submit"
                  className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#ba956e] px-6 py-3 text-sm font-semibold text-[#121417] transition-colors hover:bg-[#cca982] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ba956e]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>{copy.contact.submitButton}</span>
                </button>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  data-testid="copy-email-button"
                  aria-label={
                    copiedEmail
                      ? language === 'fr'
                        ? 'Adresse e-mail copiée'
                        : 'Email address copied'
                      : language === 'fr'
                        ? `Copier ${contactEmail}`
                        : `Copy ${contactEmail}`
                  }
                  className={`inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-lg border px-5 py-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ba956e] ${
                    copiedEmail
                      ? 'border-emerald-500/60 bg-emerald-950/40 text-emerald-200'
                      : 'border-[#3a404a] bg-[#141619] text-[#e5e9f0] hover:border-[#ba956e] hover:text-white'
                  }`}
                >
                  {copiedEmail ? (
                    <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                  ) : (
                    <Copy className="h-4 w-4 text-[#ba956e]" aria-hidden="true" />
                  )}
                  <span>
                    {copiedEmail
                      ? language === 'fr'
                        ? 'Copié'
                        : 'Copied'
                      : language === 'fr'
                        ? 'Copier l’e-mail'
                        : 'Copy email'}
                  </span>
                </button>
              </div>

              {submitted && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-lg border border-emerald-700/60 bg-emerald-950/50 p-3.5 text-xs text-emerald-200"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                  <span>
                    {copy.contact.statusBeforeEmail}{' '}
                    <strong>{contactEmail}</strong>. {copy.contact.statusAfterEmail}
                  </span>
                </div>
              )}
            </motion.form>

            {/* Direct Contact & Social Icon Buttons (Icons Only) */}
            <div
              data-testid="contact-icon-links"
              className="mt-5 flex flex-nowrap items-center justify-center gap-1.5 min-[420px]:gap-2 sm:mt-6 sm:gap-3"
            >
              <a
                href={sanitizeSafeUrl(`tel:${contactPhone.replace(/[^\d+]/g, '')}`) ?? undefined}
                aria-label={contactPhone}
                title={contactPhone}
                data-testid="contact-icon-phone"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#2d323a] bg-[#1c1f23] text-[#ba956e] transition-colors hover:border-[#ba956e] hover:bg-[#23272c] hover:text-white min-[420px]:h-9 min-[420px]:w-9 min-[420px]:rounded-xl sm:h-12 sm:w-12"
              >
                <Phone className="h-3.5 w-3.5 min-[420px]:h-4 min-[420px]:w-4 sm:h-5 sm:w-5" aria-hidden="true" />
              </a>

              <a
                href={sanitizeSafeUrl(`mailto:${contactEmail}`) ?? undefined}
                aria-label={contactEmail}
                title={contactEmail}
                data-testid="contact-icon-email"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#2d323a] bg-[#1c1f23] text-[#ba956e] transition-colors hover:border-[#ba956e] hover:bg-[#23272c] hover:text-white min-[420px]:h-9 min-[420px]:w-9 min-[420px]:rounded-xl sm:h-12 sm:w-12"
              >
                <Mail className="h-3.5 w-3.5 min-[420px]:h-4 min-[420px]:w-4 sm:h-5 sm:w-5" aria-hidden="true" />
              </a>

              {socialLinks.map((soc) => {
                const safeUrl = sanitizeSafeUrl(soc.url);
                if (!safeUrl) return null;
                return (
                <a
                  key={soc.id}
                  href={safeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={soc.name}
                  title={soc.name}
                  data-testid={`contact-icon-${soc.id}`}
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#2d323a] bg-[#1c1f23] text-[#ba956e] transition-colors hover:border-[#ba956e] hover:bg-[#23272c] hover:text-white min-[420px]:h-9 min-[420px]:w-9 min-[420px]:rounded-xl sm:h-12 sm:w-12"
                >
                  <SocialIcon id={soc.id} className="h-3.5 w-3.5 min-[420px]:h-4 min-[420px]:w-4 sm:h-5 sm:w-5" />
                </a>
                );
              })}
            </div>
          </div>
        </div>
      </section>
  );
}
