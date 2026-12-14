import { useState } from 'react';
import { AlertCircle, CheckCircle2, Github, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react';
import { PROFILE } from '../data/resumeData';
import { submitContactMessage } from '../services/api';
import { Reveal, SectionTitle } from '../components/EditorialDecor';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (formData.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (formData.subject.trim().length < 3) {
      nextErrors.subject = 'Please enter a subject (at least 3 characters).';
    }
    if (formData.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({ type: 'error', message: 'Please fix the highlighted fields before sending.' });
      return;
    }

    setSubmitting(true);
    setStatus({ type: 'idle', message: '' });

    try {
      const result = await submitContactMessage({
        name: formData.name.trim(),
        email: formData.email.trim(),
        subject: formData.subject.trim(),
        message: formData.message.trim(),
      });
      setStatus({
        type: 'success',
        message: result.message || 'Thank you! Your message has been saved.',
      });
      setFormData(INITIAL_FORM);
      setErrors({});
    } catch (err) {
      const apiErrors = err?.response?.data?.errors;
      if (apiErrors && typeof apiErrors === 'object') {
        const mapped = {};
        for (const [key, val] of Object.entries(apiErrors)) {
          mapped[key] = Array.isArray(val) ? val[0] : String(val);
        }
        setErrors(mapped);
      }
      setStatus({
        type: 'error',
        message:
          err?.response?.data?.message ||
          'Unable to reach the server right now. Please make sure the Django backend is running or email me directly.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Reveal delay={60}>
      <section id="contact" className="contact-gradient-section">
        <div className="contact-gradient-banner">
          <div className="contact-inner">
            <SectionTitle title="Contact" align="center" />

            <div className="contact-two-col">
              <div>
                <h3 className="contact-drop-title">Drop Me a Message</h3>
                <p className="contact-lead-text">
                  Python Developer interested in developing efficient applications and implementing AI
                  solutions. Send a message or reach out directly.
                </p>

                <div className="contact-info-list">
                  <a href={`tel:${PROFILE.phone}`} className="contact-info-link">
                    <span className="contact-square-icon">
                      <Phone size={15} />
                    </span>
                    <span>{PROFILE.phone}</span>
                  </a>

                  <a href={`mailto:${PROFILE.email}`} className="contact-info-link">
                    <span className="contact-square-icon">
                      <Mail size={15} />
                    </span>
                    <span>{PROFILE.email}</span>
                  </a>

                  <span className="contact-info-link">
                    <span className="contact-square-icon">
                      <MapPin size={15} />
                    </span>
                    <span>{PROFILE.location}</span>
                  </span>

                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-info-link"
                  >
                    <span className="contact-square-icon">
                      <Linkedin size={15} />
                    </span>
                    <span>linkedin.com/in/kavya-chithambaram</span>
                  </a>

                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-info-link"
                  >
                    <span className="contact-square-icon">
                      <Github size={15} />
                    </span>
                    <span>github.com/Kavyapriya2205</span>
                  </a>
                </div>
              </div>

              <div className="contact-form-card">
                <form className="neon-contact-form" onSubmit={handleSubmit} noValidate>
                  <div className="form-grid-two">
                    <div className="form-field">
                      <label htmlFor="contact-name">Name</label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        placeholder="Your name"
                        value={formData.name}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.name)}
                      />
                      {errors.name && <span className="field-error">{errors.name}</span>}
                    </div>

                    <div className="form-field">
                      <label htmlFor="contact-email">Email</label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        placeholder="you@example.com"
                        value={formData.email}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.email)}
                      />
                      {errors.email && <span className="field-error">{errors.email}</span>}
                    </div>
                  </div>

                  <div className="form-field">
                    <label htmlFor="contact-subject">Subject</label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      placeholder="Opportunity, project inquiry, or hello"
                      value={formData.subject}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.subject)}
                    />
                    {errors.subject && <span className="field-error">{errors.subject}</span>}
                  </div>

                  <div className="form-field">
                    <label htmlFor="contact-message">Message</label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      placeholder="Write your message here..."
                      value={formData.message}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.message)}
                    />
                    {errors.message && <span className="field-error">{errors.message}</span>}
                  </div>

                  {status.type !== 'idle' && (
                    <div
                      className={`form-status ${
                        status.type === 'success' ? 'form-status--success' : 'form-status--error'
                      }`}
                      role="alert"
                    >
                      {status.type === 'success' ? (
                        <CheckCircle2 size={16} />
                      ) : (
                        <AlertCircle size={16} />
                      )}
                      <span>{status.message}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="btn-neon btn-neon--dark"
                    style={{ alignSelf: 'flex-start' }}
                    disabled={submitting}
                  >
                    <Send size={15} />
                    <span>{submitting ? 'Sending...' : 'Send'}</span>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Reveal>
  );
}
