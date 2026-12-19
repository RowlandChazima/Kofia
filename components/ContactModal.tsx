'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  Send,
  X,
} from 'lucide-react';
import {
  SERVICES,
  STUDIO_INFO,
  type ServiceDiscipline,
} from '@/lib/studio-data';

interface ContactModalProps {
  open: boolean;
  preselectedService: ServiceDiscipline | null;
  onClose: () => void;
  copiedEmail: boolean;
  onCopyEmail: () => void;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Interactive Contact Modal with service scope selection, client-side field
 * validation, clear confirmation view, mailto handoff, and one-click email copy.
 */
export function ContactModal({
  open,
  preselectedService,
  onClose,
  copiedEmail,
  onCopyEmail,
}: ContactModalProps) {
  // Escape dismissal & scroll lock
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <ContactModalSheet
          key={preselectedService ?? 'general'}
          preselectedService={preselectedService}
          onClose={onClose}
          copiedEmail={copiedEmail}
          onCopyEmail={onCopyEmail}
        />
      )}
    </AnimatePresence>
  );
}

interface ContactModalSheetProps {
  preselectedService: ServiceDiscipline | null;
  onClose: () => void;
  copiedEmail: boolean;
  onCopyEmail: () => void;
}

function ContactModalSheet({
  preselectedService,
  onClose,
  copiedEmail,
  onCopyEmail,
}: ContactModalSheetProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [selectedServices, setSelectedServices] = useState<ServiceDiscipline[]>(
    () => (preselectedService ? [preselectedService] : [])
  );
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const toggleService = (service: ServiceDiscipline) => {
    setSelectedServices((prev) =>
      prev.includes(service)
        ? prev.filter((item) => item !== service)
        : [...prev, service]
    );
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!EMAIL_REGEX.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (message.trim().length < 10) {
      nextErrors.message = 'Tell me a little about your project (at least 10 characters).';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitted(true);
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setSelectedServices([]);
    setMessage('');
    setErrors({});
    setSubmitted(false);
  };

  const mailtoSubject = encodeURIComponent(
    `Project inquiry from ${name || 'a new client'}${
      selectedServices.length > 0 ? ` — ${selectedServices.join(', ')}` : ''
    }`
  );
  const mailtoBody = encodeURIComponent(
    `Hi KOFiA,\n\nName: ${name}\nEmail: ${email}\nServices: ${
      selectedServices.length > 0 ? selectedServices.join(', ') : 'Not specified'
    }\n\n${message}`
  );

  return (
    <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#0A0A0A]/80 p-0 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-[#FFFFFF] p-6 sm:p-8 text-[#0A0A0A]"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2
                  id="contact-modal-title"
                  className="font-display text-3xl sm:text-4xl font-extrabold leading-[1.08] tracking-[-0.025em] text-[#0A0A0A]"
                >
                  Let&apos;s build something{' '}
                  <span className="text-[#2F5FFF]">bold</span>.
                </h2>
                <p className="mt-2 text-sm sm:text-base text-[#0A0A0A]/70">
                  Share a quick overview and I&apos;ll reply within 48 hours.
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close contact dialog"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F5F3EF] text-[#0A0A0A] transition-colors duration-150 hover:bg-[#0A0A0A] hover:text-[#FFFFFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F5FFF] cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {submitted ? (
              /* Confirmation State */
              <div className="mt-8 rounded-2xl bg-[#F5F3EF] p-6 sm:p-7">
                <div className="flex items-center gap-3 text-[#2F5FFF]">
                  <CheckCircle2 className="h-7 w-7 shrink-0" strokeWidth={2.2} aria-hidden="true" />
                  <h3 className="font-display text-2xl font-extrabold text-[#0A0A0A]">
                    Inquiry ready — thanks, {name.trim()}!
                  </h3>
                </div>

                <p className="mt-3 text-base leading-[1.6] text-[#0A0A0A]/80">
                  Your note has been logged. Want to send it straight from your
                  inbox right now too? Open the pre-filled email below or copy
                  my studio address.
                </p>

                {selectedServices.length > 0 && (
                  <p className="mt-4 text-sm font-semibold text-[#0A0A0A]/75">
                    Selected scope:{' '}
                    <span className="text-[#2F5FFF]">
                      {selectedServices.join(' · ')}
                    </span>
                  </p>
                )}

                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <a
                    href={`mailto:${STUDIO_INFO.email}?subject=${mailtoSubject}&body=${mailtoBody}`}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#2F5FFF] px-5 py-3 font-display text-sm sm:text-base font-bold text-[#FFFFFF] whitespace-nowrap transition-colors duration-150 hover:bg-[#0A0A0A]"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Open in email app</span>
                  </a>

                  <button
                    type="button"
                    onClick={onCopyEmail}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#FFFFFF] border border-[#0A0A0A]/15 px-5 py-3 text-sm font-bold text-[#0A0A0A] whitespace-nowrap transition-colors duration-150 hover:bg-[#D6E0FF] cursor-pointer"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-4 w-4 text-[#2F5FFF]" aria-hidden="true" />
                        <span>Copied {STUDIO_INFO.email}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4 text-[#2F5FFF]" aria-hidden="true" />
                        <span>Copy email</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={resetForm}
                    className="inline-flex min-h-[48px] items-center justify-center rounded-xl px-4 py-3 text-sm font-bold text-[#0A0A0A]/70 whitespace-nowrap transition-colors duration-150 hover:text-[#0A0A0A] cursor-pointer"
                  >
                    Send another note
                  </button>
                </div>
              </div>
            ) : (
              /* Inquiry Form */
              <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                {/* Name */}
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-display text-sm font-bold text-[#0A0A0A]"
                  >
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="Alex Rivera"
                    autoComplete="name"
                    className="mt-2 block min-h-[48px] w-full rounded-xl border-2 border-transparent bg-[#F5F3EF] px-4 py-3 text-base text-[#0A0A0A] placeholder:text-[#0A0A0A]/45 transition-colors duration-150 focus:border-[#2F5FFF] focus:bg-[#FFFFFF] focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-2 flex items-center gap-1.5 text-sm font-semibold text-[#2F5FFF]">
                      <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-display text-sm font-bold text-[#0A0A0A]"
                  >
                    Email address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="alex@company.com"
                    autoComplete="email"
                    className="mt-2 block min-h-[48px] w-full rounded-xl border-2 border-transparent bg-[#F5F3EF] px-4 py-3 text-base text-[#0A0A0A] placeholder:text-[#0A0A0A]/45 transition-colors duration-150 focus:border-[#2F5FFF] focus:bg-[#FFFFFF] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-2 flex items-center gap-1.5 text-sm font-semibold text-[#2F5FFF]">
                      <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>

                {/* Service Multi-Select Buttons */}
                <fieldset>
                  <legend className="block font-display text-sm font-bold text-[#0A0A0A]">
                    What can I help with?
                  </legend>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {SERVICES.map((service) => {
                      const active = selectedServices.includes(service.title);
                      return (
                        <button
                          key={service.id}
                          type="button"
                          onClick={() => toggleService(service.title)}
                          aria-pressed={active}
                          className={`min-h-[44px] rounded-xl px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F5FFF] cursor-pointer ${
                            active
                              ? 'bg-[#2F5FFF] text-[#FFFFFF]'
                              : 'bg-[#F5F3EF] text-[#0A0A0A] hover:bg-[#D6E0FF]'
                          }`}
                        >
                          {service.title}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                {/* Message */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-display text-sm font-bold text-[#0A0A0A]"
                  >
                    Tell me about your project
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) {
                        setErrors((prev) => ({ ...prev, message: undefined }));
                      }
                    }}
                    placeholder="What are you building, what is your timeline, and what would success look like?"
                    className="mt-2 block w-full rounded-xl border-2 border-transparent bg-[#F5F3EF] px-4 py-3 text-base text-[#0A0A0A] placeholder:text-[#0A0A0A]/45 transition-colors duration-150 focus:border-[#2F5FFF] focus:bg-[#FFFFFF] focus:outline-none"
                  />
                  {errors.message && (
                    <p className="mt-2 flex items-center gap-1.5 text-sm font-semibold text-[#2F5FFF]">
                      <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                {/* Submit & Direct Email Footer */}
                <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-xl bg-[#2F5FFF] px-7 py-3.5 font-display text-base font-extrabold text-[#FFFFFF] whitespace-nowrap transition-colors duration-150 hover:bg-[#0A0A0A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F5FFF] cursor-pointer"
                  >
                    <span>Send inquiry</span>
                    <Send className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={onCopyEmail}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-[#0A0A0A]/75 whitespace-nowrap transition-colors duration-150 hover:text-[#2F5FFF] cursor-pointer"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-4 w-4 text-[#2F5FFF]" aria-hidden="true" />
                        <span>Copied {STUDIO_INFO.email}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4 text-[#2F5FFF]" aria-hidden="true" />
                        <span>Or copy {STUDIO_INFO.email}</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </motion.div>
    </motion.div>
  );
}
