import { useState, type FormEvent } from 'react';
import { Building2, Check, Copy, Mail, Phone, Send } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';
import type { PortfolioData } from '../types/portfolio';
import {
  buildFormattedInquiry,
  validateContactForm,
  type ContactFormValues,
  type ContactValidationErrors,
} from '../utils/contactValidation';
import './Contact.css';

interface ContactProps {
  contact: PortfolioData['contact'];
  fullName: string;
}

const INITIAL_FORM: ContactFormValues = {
  name: '',
  email: '',
  phone: '',
  message: '',
};

export function Contact({ contact, fullName }: ContactProps) {
  const { ref, isVisible } = useReveal();
  const [values, setValues] = useState<ContactFormValues>(INITIAL_FORM);
  const [errors, setErrors] = useState<ContactValidationErrors>({});
  const [submittedInquiry, setSubmittedInquiry] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const validationErrors = validateContactForm(values, true);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const formatted = buildFormattedInquiry(values, contact.brandName);
    setSubmittedInquiry(formatted);
    setCopied(false);
    setValues(INITIAL_FORM);
  };

  const handleCopy = async () => {
    if (!submittedInquiry) return;
    try {
      await navigator.clipboard.writeText(submittedInquiry);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="section section--offwhite contact-section">
      <div className={`container contact-reveal ${isVisible ? 'is-visible' : ''}`} ref={ref}>
        <div className="contact__grid">
          <div className="contact__info">
            <div className="section-header">
              <span className="section-eyebrow">{contact.eyebrow}</span>
              <h2 className="section-title contact__title">{contact.heading}</h2>
              <p className="section-subtitle contact__subtitle">{contact.subtitle}</p>
            </div>

            <div className="contact__brand-card">
              <div className="contact__brand-header">
                <span className="contact__brand-icon">
                  <Building2 size={20} aria-hidden="true" />
                </span>
                <div>
                  <span className="contact__brand-label">Professional Brand</span>
                  <h3 className="contact__brand-name">{contact.brandName}</h3>
                </div>
              </div>
              <p className="contact__brand-owner">Operated by {fullName}</p>
              <p className="contact__brand-note">{contact.locationNote}</p>
            </div>

            <div className="contact__direct-list">
              <div className="contact__direct-item">
                <span className="contact__direct-icon">
                  <Mail size={18} aria-hidden="true" />
                </span>
                <div>
                  <span className="contact__direct-label">Email</span>
                  {contact.email ? (
                    <a href={`mailto:${contact.email}`} className="contact__direct-value">
                      {contact.email}
                    </a>
                  ) : (
                    <span className="contact__direct-pending">
                      Will be displayed here once email is added in portfolioData.ts
                    </span>
                  )}
                </div>
              </div>

              <div className="contact__direct-item">
                <span className="contact__direct-icon">
                  <Phone size={18} aria-hidden="true" />
                </span>
                <div>
                  <span className="contact__direct-label">Contact Number</span>
                  {contact.phone ? (
                    <a href={`tel:${contact.phone}`} className="contact__direct-value">
                      {contact.phone}
                    </a>
                  ) : (
                    <span className="contact__direct-pending">
                      Will be displayed here once contact number is added in portfolioData.ts
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="contact__form-card">
            <h3 className="contact__form-title">Send a Message</h3>
            <p className="contact__form-subtitle">
              Fill out the form below to reach {fullName} ({contact.brandName}).
            </p>

            {submittedInquiry ? (
              <div className="contact__success" role="status">
                <div className="contact__success-icon">
                  <Check size={22} aria-hidden="true" />
                </div>
                <h4>Message Ready &amp; Validated</h4>
                <p>
                  Thank you for reaching out! Since this portfolio runs purely on the frontend, your
                  formatted message is prepared below for immediate copying
                  {contact.email ? ' or sending via your email app.' : '.'}
                </p>
                <pre className="contact__success-preview">{submittedInquiry}</pre>

                <div className="contact__success-actions">
                  <button type="button" className="btn btn--dark" onClick={handleCopy}>
                    {copied ? <Check size={16} /> : <Copy size={16} />}
                    <span>{copied ? 'Copied!' : 'Copy Message'}</span>
                  </button>

                  {contact.email && (
                    <a
                      href={`mailto:${contact.email}?subject=${encodeURIComponent(
                        `Portfolio Inquiry — ${contact.brandName}`
                      )}&body=${encodeURIComponent(submittedInquiry)}`}
                      className="btn btn--primary"
                    >
                      <Mail size={16} />
                      <span>Open Email Client</span>
                    </a>
                  )}

                  <button
                    type="button"
                    className="btn btn--outline"
                    onClick={() => setSubmittedInquiry(null)}
                  >
                    Send Another
                  </button>
                </div>
              </div>
            ) : (
              <form className="contact__form" onSubmit={handleSubmit} noValidate>
                <div className="contact__field">
                  <label htmlFor="contact-name">Name *</label>
                  <input
                    id="contact-name"
                    type="text"
                    placeholder="Enter your full name"
                    value={values.name}
                    onChange={(e) => setValues({ ...values, name: e.target.value })}
                    aria-invalid={Boolean(errors.name)}
                  />
                  {errors.name && <span className="contact__error">{errors.name}</span>}
                </div>

                <div className="contact__row">
                  <div className="contact__field">
                    <label htmlFor="contact-email">Email *</label>
                    <input
                      id="contact-email"
                      type="email"
                      placeholder="you@domain.com"
                      value={values.email}
                      onChange={(e) => setValues({ ...values, email: e.target.value })}
                      aria-invalid={Boolean(errors.email)}
                    />
                    {errors.email && <span className="contact__error">{errors.email}</span>}
                  </div>

                  <div className="contact__field">
                    <label htmlFor="contact-phone">Phone Number *</label>
                    <input
                      id="contact-phone"
                      type="tel"
                      placeholder="Your contact number"
                      value={values.phone}
                      onChange={(e) => setValues({ ...values, phone: e.target.value })}
                      aria-invalid={Boolean(errors.phone)}
                    />
                    {errors.phone && <span className="contact__error">{errors.phone}</span>}
                  </div>
                </div>

                <div className="contact__field">
                  <label htmlFor="contact-message">Message *</label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    placeholder="Tell me about your project, opportunity, or question..."
                    value={values.message}
                    onChange={(e) => setValues({ ...values, message: e.target.value })}
                    aria-invalid={Boolean(errors.message)}
                  />
                  {errors.message && <span className="contact__error">{errors.message}</span>}
                </div>

                <button type="submit" className="btn btn--primary contact__submit">
                  <Send size={17} aria-hidden="true" />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
