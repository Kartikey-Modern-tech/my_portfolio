import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Mail, Send } from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';
import {
  buildMailtoHref,
  validateContactForm,
  type ContactFormInput,
} from '../../utils/portfolioLogic';
import MagneticButton from '../ui/MagneticButton';

interface ContactSectionProps {
  prefilledSubject?: string;
}

const TOPIC_PRESETS = [
  'Full-Stack Role',
  'MNGO AI Inquiry',
  'Creative 3D Collaboration',
] as const;

export default function ContactSection({ prefilledSubject = '' }: ContactSectionProps) {
  const [formData, setFormData] = useState<ContactFormInput>({
    name: '',
    email: '',
    subject: prefilledSubject,
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormInput, string>>>({});
  const [submittedRecord, setSubmittedRecord] = useState<ContactFormInput | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (prefilledSubject) {
      setSubmittedRecord(null);
      setFormData((prev) => ({ ...prev, subject: prefilledSubject }));
      setErrors((prev) => ({ ...prev, subject: undefined }));
    }
  }, [prefilledSubject]);

  const handleFieldChange = (field: keyof ContactFormInput, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(PROFILE.email);
      }
    } catch {
      // Clipboard write may be restricted in headless contexts; still provide visual feedback cleanly
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2600);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = validateContactForm(formData);
    if (!result.isValid) {
      setErrors(result.errors);
      return;
    }

    setErrors({});
    setSubmittedRecord({
      name: formData.name.trim(),
      email: formData.email.trim(),
      subject: formData.subject.trim(),
      message: formData.message.trim(),
    });
  };

  const handleReset = () => {
    setSubmittedRecord(null);
    setFormData({ name: '', email: '', subject: '', message: '' });
    setErrors({});
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative z-10 scroll-mt-24 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12 max-w-2xl space-y-3"
        >
          <p className="font-mono text-xs tracking-[0.2em] text-[#00A3FF]">05. Contact</p>
          <h2
            id="contact-heading"
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white"
          >
            Let&apos;s Turn Your Next Idea Into Reality
          </h2>
          <p className="text-base text-slate-400 leading-relaxed">
            Open to conversations with engineering teams, startup founders, and recruiters
            looking for thoughtful full-stack development.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
          {/* Left Interactive Direct Channel Panel */}
          <div className="lg:col-span-5 rounded-2xl glass-panel p-6 sm:p-8 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <div className="space-y-2">
                <p className="font-mono text-xs text-slate-400">Direct Email</p>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 font-display text-lg sm:text-xl font-semibold text-white hover:text-[#00A3FF] transition-colors break-all"
                >
                  <span>{PROFILE.email}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#00A3FF]" aria-hidden="true" />
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-white/14 bg-white/[0.04] px-4 py-2 text-sm font-medium text-white hover:border-[#00A3FF]/60 hover:bg-[#00A3FF]/10 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[#00A3FF]" aria-hidden="true" />
                      <span>Email Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-[#00A3FF]" aria-hidden="true" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>

                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-white/10 px-4 py-2 text-sm font-medium text-slate-300 hover:border-white/25 hover:text-white transition-colors whitespace-nowrap shrink-0"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Open Mail App</span>
                </a>
              </div>
            </div>

            {/* Quick Topic Selectors that wire directly into the Contact Form */}
            <div className="border-t border-white/[0.08] pt-6 space-y-3">
              <p className="text-xs font-medium text-slate-400">Quick Topic Select</p>
              <div className="flex flex-wrap gap-2">
                {TOPIC_PRESETS.map((topic) => {
                  const isActive = formData.subject === topic;
                  return (
                    <button
                      key={topic}
                      type="button"
                      onClick={() => {
                        setSubmittedRecord(null);
                        handleFieldChange('subject', topic);
                      }}
                      className={`min-h-[38px] rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                        isActive
                          ? 'border-[#00A3FF] bg-[#00A3FF]/15 text-white'
                          : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white'
                      }`}
                    >
                      {topic}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Functional Contact Form */}
          <div className="lg:col-span-7 rounded-2xl glass-panel p-6 sm:p-8 lg:p-10">
            {submittedRecord ? (
              <div
                data-testid="contact-success"
                role="status"
                aria-live="polite"
                className="flex h-full flex-col justify-between gap-8"
              >
                <div className="space-y-4">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#00A3FF]/50 bg-[#00A3FF]/15 text-[#00A3FF]">
                    <Check className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-white">
                    Message Ready to Send
                  </h3>
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                    Thank you, <span className="text-white font-medium">{submittedRecord.name}</span>.
                    Your note regarding{' '}
                    <span className="text-white font-medium">{submittedRecord.subject}</span> has
                    been validated and prepared. You can dispatch it directly through your mail
                    client or compose another note below.
                  </p>

                  <div className="border-t border-white/[0.08] pt-4 space-y-1.5 text-sm text-slate-400">
                    <p>
                      <span className="text-slate-500">From:</span> {submittedRecord.email}
                    </p>
                    <p>
                      <span className="text-slate-500">Message:</span> {submittedRecord.message}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <MagneticButton
                    variant="primary"
                    href={buildMailtoHref(PROFILE.email, submittedRecord)}
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Launch in Email Client</span>
                  </MagneticButton>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="min-h-[44px] rounded-xl border border-white/14 px-5 py-2.5 text-sm font-medium text-slate-200 hover:border-white/30 hover:text-white transition-colors cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-slate-200"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={(e) => handleFieldChange('name', e.target.value)}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      className={`w-full min-h-[46px] rounded-xl border bg-[#07090f] px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-[#00A3FF] focus:outline-none ${
                        errors.name ? 'border-rose-400/80' : 'border-white/12'
                      }`}
                    />
                    {errors.name && (
                      <p
                        id="contact-name-error"
                        role="alert"
                        className="text-xs text-rose-400"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-slate-200"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@company.com"
                      value={formData.email}
                      onChange={(e) => handleFieldChange('email', e.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      className={`w-full min-h-[46px] rounded-xl border bg-[#07090f] px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-[#00A3FF] focus:outline-none ${
                        errors.email ? 'border-rose-400/80' : 'border-white/12'
                      }`}
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        role="alert"
                        className="text-xs text-rose-400"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="contact-subject"
                    className="block text-sm font-medium text-slate-200"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    placeholder="Role opportunity, project collaboration, or MNGO AI"
                    value={formData.subject}
                    onChange={(e) => handleFieldChange('subject', e.target.value)}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                    className={`w-full min-h-[46px] rounded-xl border bg-[#07090f] px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-[#00A3FF] focus:outline-none ${
                      errors.subject ? 'border-rose-400/80' : 'border-white/12'
                    }`}
                  />
                  {errors.subject && (
                    <p
                      id="contact-subject-error"
                      role="alert"
                      className="text-xs text-rose-400"
                    >
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-slate-200"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    placeholder="Tell me about the team, project scope, or how we can work together."
                    value={formData.message}
                    onChange={(e) => handleFieldChange('message', e.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    className={`w-full rounded-xl border bg-[#07090f] px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-[#00A3FF] focus:outline-none resize-y ${
                      errors.message ? 'border-rose-400/80' : 'border-white/12'
                    }`}
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      role="alert"
                      className="text-xs text-rose-400"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="pt-2">
                  <MagneticButton type="submit" variant="primary">
                    <span>Send Message</span>
                    <Send className="h-4 w-4" aria-hidden="true" />
                  </MagneticButton>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
