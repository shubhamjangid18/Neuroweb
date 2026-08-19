import { useState } from 'react';
import './BookingModal.css';

export default function BookingModal({ onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    condition: '',
    message: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close">×</button>

        {!submitted ? (
          <>
            <span className="modal-eyebrow">Book a consultation</span>
            <h2 className="modal-title">Tell us a little about your condition</h2>
            <p className="modal-subtitle">
              We'll get back to you within 24 hours to confirm your appointment.
            </p>

            <form className="modal-form" onSubmit={handleSubmit}>
              <div className="modal-field">
                <label htmlFor="name">Full name</label>
                <div className="modal-input-wrap">
                  <svg className="modal-input-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                  />
                </div>
              </div>

              <div className="modal-field-row">
                <div className="modal-field">
                  <label htmlFor="phone">Phone number</label>
                  <div className="modal-input-wrap">
                    <svg className="modal-input-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+91 12345 67890"
                    />
                  </div>
                </div>
                <div className="modal-field">
                  <label htmlFor="email">Email address</label>
                  <div className="modal-input-wrap">
                    <svg className="modal-input-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                    />
                  </div>
                </div>
              </div>

              <div className="modal-field">
                <label htmlFor="condition">Condition (if known)</label>
                <div className="modal-input-wrap">
                  <svg className="modal-input-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2z" />
                    <path d="M12 8v4l3 2" />
                  </svg>
                  <select
                    id="condition"
                    name="condition"
                    value={form.condition}
                    onChange={handleChange}
                  >
                    <option value="">Select a condition</option>
                    <option value="facial-paralysis">Facial paralysis / Bell's palsy</option>
                    <option value="stroke">Stroke-related paralysis</option>
                    <option value="nerve-injury">Peripheral nerve injury</option>
                    <option value="spinal">Spinal cord paralysis</option>
                    <option value="gbs">Guillain-Barré syndrome</option>
                    <option value="cerebral-palsy">Cerebral palsy</option>
                    <option value="other">Other / not sure</option>
                  </select>
                </div>
              </div>

              <div className="modal-field">
                <label htmlFor="message">Additional details (optional)</label>
                <textarea
                  id="message"
                  name="message"
                  rows="3"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Anything that will help us prepare for your visit"
                ></textarea>
              </div>

              <button type="submit" className="modal-submit">
                <span>Request appointment</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </button>

              <p className="modal-trust-line">
                 Your information is confidential and secure
              </p>
            </form>
          </>
        ) : (
          <div className="modal-success">
            <div className="modal-success-icon">✓</div>
            <h2 className="modal-title">Request received</h2>
            <p className="modal-subtitle">
              Thank you, {form.name.split(' ')[0] || 'there'}. Our team will contact you at{' '}
              <strong>{form.phone || form.email}</strong> within 24 hours to confirm your appointment.
            </p>
            <button className="modal-submit" onClick={onClose}>
              <span>Close</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}