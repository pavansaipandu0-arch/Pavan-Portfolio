import { useState, type FormEvent } from 'react';
import { Check, Copy, Mail, MessageSquare, Send, X } from 'lucide-react';
import {
  buildFormattedInquiry,
  validateContactForm,
  type ContactValidationErrors,
} from '../utils/contactValidation';
import './FloatingContact.css';

interface FloatingContactProps {
  brandName: string;
  fullName: string;
  recipientEmail: string;
}

export function FloatingContact({
  brandName,
  fullName,
  recipientEmail,
}: FloatingContactProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<ContactValidationErrors>({});
  const [submittedText, setSubmittedText] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const validationErrors = validateContactForm({ name, email, message }, false);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmittedText(buildFormattedInquiry({ name, email, message }, brandName));
    setCopied(false);
    setName('');
    setEmail('');
    setMessage('');
  };

  const handleCopy = async () => {
    if (!submittedText) return;
    try {
      await navigator.clipboard.writeText(submittedText);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="floating-contact">
      {isOpen && (
        <aside
          id="floating-contact-panel"
          className="floating-contact__panel"
          aria-label="Quick contact panel"
        >
          <div className="floating-contact__header">
            <div>
              <span className="floating-contact__badge">{brandName}</span>
              <h3 className="floating-contact__title">Message {fullName}</h3>
            </div>
            <button
              type="button"
              className="floating-contact__close"
              aria-label="Close contact panel"
              onClick={() => setIsOpen(false)}
            >
              <X size={18} />
            </button>
          </div>

          <div className="floating-contact__body">
            {submittedText ? (
              <div className="floating-contact__success">
                <div className="floating-contact__success-head">
                  <Check size={18} aria-hidden="true" />
                  <span>Message Prepared</span>
                </div>
                <pre className="floating-contact__preview">{submittedText}</pre>
                <div className="floating-contact__success-btns">
                  <button type="button" className="btn btn--dark" onClick={handleCopy}>
                    {copied ? <Check size={15} /> : <Copy size={15} />}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                  {recipientEmail && (
                    <a
                      href={`mailto:${recipientEmail}?subject=${encodeURIComponent(
                        `Message for ${brandName}`
                      )}&body=${encodeURIComponent(submittedText)}`}
                      className="btn btn--primary"
                    >
                      <Mail size={15} />
                      <span>Email</span>
                    </a>
                  )}
                  <button
                    type="button"
                    className="btn btn--outline"
                    onClick={() => setSubmittedText(null)}
                  >
                    New
                  </button>
                </div>
              </div>
            ) : (
              <form className="floating-contact__form" onSubmit={handleSubmit} noValidate>
                <div className="floating-contact__field">
                  <label htmlFor="fc-name">Name *</label>
                  <input
                    id="fc-name"
                    type="text"
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                  />
                  {errors.name && <span className="floating-contact__err">{errors.name}</span>}
                </div>

                <div className="floating-contact__field">
                  <label htmlFor="fc-email">Email *</label>
                  <input
                    id="fc-email"
                    type="email"
                    placeholder="you@domain.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                  />
                  {errors.email && <span className="floating-contact__err">{errors.email}</span>}
                </div>

                <div className="floating-contact__field">
                  <label htmlFor="fc-message">Message *</label>
                  <textarea
                    id="fc-message"
                    rows={3}
                    placeholder="Write a quick message..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    aria-invalid={Boolean(errors.message)}
                  />
                  {errors.message && <span className="floating-contact__err">{errors.message}</span>}
                </div>

                <button type="submit" className="btn btn--primary floating-contact__submit">
                  <Send size={16} aria-hidden="true" />
                  <span>Submit Message</span>
                </button>
              </form>
            )}
          </div>
        </aside>
      )}

      <button
        type="button"
        className={`floating-contact__trigger ${isOpen ? 'is-open' : ''}`}
        aria-label={isOpen ? 'Close quick message panel' : 'Open quick message panel'}
        aria-expanded={isOpen}
        aria-controls="floating-contact-panel"
        onClick={() => setIsOpen((prev) => !prev)}
      >
        {isOpen ? <X size={23} /> : <MessageSquare size={23} />}
      </button>
    </div>
  );
}
