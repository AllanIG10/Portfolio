import { useRef, useState } from 'react';
import { Check, Copy, Mail, MapPin, Phone, Send } from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

const TOPICS = [
  'Freelance Project',
  'UI/UX Design',
  'DevOps & Cloud',
  'Speaking / Collaboration',
];

export default function Contact() {
  const { ref, isVisible } = useReveal(0.12);
  const formRef = useRef(null);

  const [copiedField, setCopiedField] = useState('');
  const [topic, setTopic] = useState(TOPICS[0]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [touched, setTouched] = useState({ name: false, email: false, message: false });
  const [submittedData, setSubmittedData] = useState(null);
  const [liveAnnouncement, setLiveAnnouncement] = useState('');

  const handleCopy = async (label, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      setLiveAnnouncement(`${label} copied to clipboard.`);
      window.setTimeout(() => setCopiedField(''), 2200);
    } catch {
      setLiveAnnouncement(`Could not copy ${label}.`);
    }
  };

  const getFieldValidity = (fieldId) => {
    const el = formRef.current?.elements?.namedItem(fieldId);
    if (!el) return true;
    return el.validity.valid;
  };

  const handleBlur = (fieldId, errorMsg) => {
    setTouched((prev) => ({ ...prev, [fieldId]: true }));
    if (!getFieldValidity(fieldId)) {
      setLiveAnnouncement(errorMsg);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = formRef.current;
    if (!form) return;

    setTouched({ name: true, email: true, message: true });

    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector(':invalid');
      firstInvalid?.focus();
      setLiveAnnouncement('Please fix the highlighted form errors before sending.');
      return;
    }

    setSubmittedData({ name, email, topic, message });
    setLiveAnnouncement('Message prepared! You can also send it directly via your email client.');
    setName('');
    setEmail('');
    setMessage('');
    setTouched({ name: false, email: false, message: false });
  };

  const nameInvalid = touched.name && !name.trim();
  const emailInvalid =
    touched.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const messageInvalid = touched.message && message.trim().length < 10;

  const buildMailtoHref = () => {
    const data = submittedData || { name, email, topic, message };
    const subject = encodeURIComponent(`[Portfolio Inquiry: ${data.topic}] from ${data.name || 'Visitor'}`);
    const body = encodeURIComponent(
      `Name: ${data.name}\nEmail: ${data.email}\nTopic: ${data.topic}\n\n${data.message}`
    );
    return `mailto:${CONTACT_INFO.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="section-pad section-surface-alt">
      <div
        ref={ref}
        className={`container reveal-item${isVisible ? ' is-visible' : ''}`}
      >
        <div className="section-heading" style={{ marginBottom: '20px' }}>
          <span className="eyebrow">Contact</span>
          <h2>
            Get in <span>Touch</span>
          </h2>
        </div>

        <div className="contact-grid">
          <div>
            <p style={{ color: 'var(--text-secondary)' }}>
              Please fill out the form to send a message, or reach out directly.
              Available {CONTACT_INFO.availability}.
            </p>

            <div className="contact-info-list">
              <div className="contact-info-card">
                <div className="contact-info-left">
                  <div className="contact-info-icon" aria-hidden="true">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <div className="contact-info-label">Location</div>
                    <div className="contact-info-value">{CONTACT_INFO.address}</div>
                  </div>
                </div>
              </div>

              <div className="contact-info-card">
                <div className="contact-info-left">
                  <div className="contact-info-icon" aria-hidden="true">
                    <Mail size={18} />
                  </div>
                  <div>
                    <div className="contact-info-label">Email</div>
                    <a
                      href={`mailto:${CONTACT_INFO.email}`}
                      className="contact-info-value"
                    >
                      {CONTACT_INFO.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  className="copy-btn"
                  onClick={() => handleCopy('Email', CONTACT_INFO.email)}
                  aria-label="Copy email address"
                >
                  {copiedField === 'Email' ? (
                    <>
                      <Check size={14} aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={14} aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="contact-info-card">
                <div className="contact-info-left">
                  <div className="contact-info-icon" aria-hidden="true">
                    <Phone size={18} />
                  </div>
                  <div>
                    <div className="contact-info-label">Phone</div>
                    <a
                      href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, '')}`}
                      className="contact-info-value"
                    >
                      {CONTACT_INFO.phone}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  className="copy-btn"
                  onClick={() => handleCopy('Phone', CONTACT_INFO.phone)}
                  aria-label="Copy phone number"
                >
                  {copiedField === 'Phone' ? (
                    <>
                      <Check size={14} aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={14} aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          <div className="contact-form-card">
            <div className="visually-hidden" aria-live="polite">
              {liveAnnouncement}
            </div>

            {submittedData && (
              <div className="form-status-box" role="status">
                <strong>Thanks, {submittedData.name}!</strong> Your inquiry about{' '}
                <em>{submittedData.topic}</em> is ready.{' '}
                <a
                  href={buildMailtoHref()}
                  style={{ textDecoration: 'underline', fontWeight: 700 }}
                >
                  Open in your email app to send directly
                </a>
                .
              </div>
            )}

            <form ref={formRef} onSubmit={handleSubmit} noValidate>
              <div className="form-field">
                <span
                  id="topic-label"
                  style={{
                    display: 'block',
                    fontFamily: 'var(--font-heading)',
                    fontSize: '14px',
                    fontWeight: 600,
                    color: 'var(--text-primary)',
                  }}
                >
                  Inquiry Topic
                </span>
                <div className="topic-pills" role="group" aria-labelledby="topic-label">
                  {TOPICS.map((item) => (
                    <button
                      key={item}
                      type="button"
                      className="topic-pill"
                      aria-pressed={topic === item}
                      onClick={() => setTopic(item)}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="contact-name">Your Name</label>
                <span id="name-hint" className="field-hint">
                  Required &bull; How should Allan address you?
                </span>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  className={`form-control${nameInvalid ? ' user-invalid-fallback' : ''}`}
                  placeholder="Allan Ignatius"
                  autoComplete="name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  onBlur={() => handleBlur('name', 'Name: Please enter your name.')}
                  aria-invalid={nameInvalid ? 'true' : 'false'}
                  aria-describedby={nameInvalid ? 'name-hint name-error' : 'name-hint'}
                />
                <div id="name-error" className="error-msg">
                  <span role="img" aria-label="Error">
                    &#9888;
                  </span>{' '}
                  Please enter your name.
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="contact-email">Email Address</label>
                <span id="email-hint" className="field-hint">
                  Format: you@example.com
                </span>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  className={`form-control${emailInvalid ? ' user-invalid-fallback' : ''}`}
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onBlur={() =>
                    handleBlur(
                      'email',
                      'Email Address: Enter a valid email address such as you@example.com.'
                    )
                  }
                  aria-invalid={emailInvalid ? 'true' : 'false'}
                  aria-describedby={emailInvalid ? 'email-hint email-error' : 'email-hint'}
                />
                <div id="email-error" className="error-msg">
                  <span role="img" aria-label="Error">
                    &#9888;
                  </span>{' '}
                  Enter an email address in the format you@example.com.
                </div>
              </div>

              <div className="form-field">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <label htmlFor="contact-message">Message</label>
                  <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                    {message.length}/500
                  </span>
                </div>
                <span id="message-hint" className="field-hint">
                  Minimum 10 characters &bull; Share project goals or questions
                </span>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  minLength={10}
                  maxLength={500}
                  className={`form-control${messageInvalid ? ' user-invalid-fallback' : ''}`}
                  placeholder="Tell me about your project or inquiry..."
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onBlur={() =>
                    handleBlur(
                      'message',
                      'Message: Please write at least 10 characters.'
                    )
                  }
                  aria-invalid={messageInvalid ? 'true' : 'false'}
                  aria-describedby={
                    messageInvalid ? 'message-hint message-error' : 'message-hint'
                  }
                />
                <div id="message-error" className="error-msg">
                  <span role="img" aria-label="Error">
                    &#9888;
                  </span>{' '}
                  Please enter a message of at least 10 characters.
                </div>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                <button type="submit" className="btn-primary" style={{ flex: 1 }}>
                  <Send size={16} aria-hidden="true" />
                  <span>Send Message</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
