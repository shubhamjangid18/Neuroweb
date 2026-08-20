import { useState, useEffect } from 'react';
import './Footer.css';
import logo from '../../assets/images/neurologylogo.png';
import useScrollReveal from '../../hooks/useScrollReveal';

const FOOTER_BG_URL =
  'https://images.unsplash.com/photo-1559757296-c68c34d39551?fm=jpg&q=70&w=1920&auto=format&fit=crop';

export default function Footer() {
  const revealRef = useScrollReveal();
  const [showTopBtn, setShowTopBtn] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
      setScrollPct(pct);
      setShowTopBtn(window.scrollY > 640);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const ringCircumference = 2 * Math.PI * 19;
  const ringOffset = ringCircumference - (scrollPct / 100) * ringCircumference;

  return (
    <footer className="footer reveal" ref={revealRef}>
      {/* Wave divider — the seam between page content and footer */}
      <div className="footer-wave" aria-hidden="true">
        <svg viewBox="0 0 1200 80" preserveAspectRatio="none">
          <path
            className="footer-wave-path"
            d="M0,50 C220,10 380,80 600,45 C820,10 980,70 1200,30 L1200,80 L0,80 Z"
          />
        </svg>
      </div>

      {/* Animated background photo — neurology themed, Ken Burns pan/zoom.
          Swap FOOTER_BG_URL for your own clinic photo any time, the
          animation and dark-blue duotone treatment stay the same. */}
      <div
        className="footer-bg-image"
        style={{ backgroundImage: `url(${FOOTER_BG_URL})` }}
        aria-hidden="true"
      ></div>
      <div className="footer-bg-scrim" aria-hidden="true"></div>
      <div className="footer-noise" aria-hidden="true"></div>
      <div className="footer-blob footer-blob-a" aria-hidden="true"></div>
      <div className="footer-blob footer-blob-b" aria-hidden="true"></div>
      <div className="footer-grid-lines" aria-hidden="true"></div>

      {/* Trust strip — credibility markers for a neurology clinic */}
      <div className="footer-trust-wrap">
        <div className="footer-trust">
          <div className="footer-trust-item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2l8 4v6c0 5-3.4 8.6-8 10-4.6-1.4-8-5-8-10V6l8-4z" />
              <path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>Board-Certified Neurologists</span>
          </div>
          <div className="footer-trust-item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7v5l3.5 3.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>24/7 Emergency Consultation</span>
          </div>
          <div className="footer-trust-item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="11" width="18" height="10" rx="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
            <span>HIPAA-Compliant Care</span>
          </div>
          <div className="footer-trust-item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 1 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z" />
            </svg>
            <span>Patient-First Approach</span>
          </div>
        </div>
      </div>

      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-logo-panel">
              <span className="footer-logo">
                <span className="footer-logo-glow" aria-hidden="true"></span>
                <img src={logo} alt="NeuroPrecision logo" className="footer-logo-icon" />
              </span>
            </div>
            <p className="footer-tagline">
              Where clinical precision meets compassionate recovery — treating
              the nervous system as a whole, not a single symptom.
            </p>
            <div className="footer-social">
              <a href="#" aria-label="Facebook" className="footer-social-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22 12a10 10 0 1 0-11.5 9.9v-7H7.9V12h2.6V9.8c0-2.6 1.5-4 3.9-4 1.1 0 2.3.2 2.3.2v2.5h-1.3c-1.3 0-1.7.8-1.7 1.6V12h2.9l-.5 2.9h-2.4v7A10 10 0 0 0 22 12z" />
                </svg>
              </a>
              <a href="#" aria-label="Instagram" className="footer-social-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a href="#" aria-label="LinkedIn" className="footer-social-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M6.94 5a2 2 0 1 1-4 0 2 2 0 0 1 4 0zM3.2 8.75h3.5V21H3.2V8.75zm6.4 0h3.36v1.68h.05c.47-.87 1.6-1.79 3.3-1.79 3.53 0 4.18 2.32 4.18 5.35V21h-3.5v-6.3c0-1.5-.03-3.44-2.1-3.44-2.1 0-2.42 1.64-2.42 3.33V21H9.6V8.75z" />
                </svg>
              </a>
            </div>
          </div>

          <div className="footer-column">
            <span className="footer-heading">Explore</span>
            <a href="#about">About</a>
            <a href="#treatment">Treatment</a>
            <a href="#services">Services</a>
            <a href="#faq">FAQ</a>
          </div>

          <div className="footer-column">
            <span className="footer-heading">Care</span>
            <a href="#contact">Contact</a>
            <a href="#cta">Book a consultation</a>
            <a href="#treatment">Our process</a>
            <a href="#services">Specialities</a>
          </div>

          <div className="footer-contact-cards">
            <span className="footer-heading">Reach Us</span>
            <a href="tel:+911234567890" className="footer-contact-card">
              <span className="footer-contact-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </span>
              <span className="footer-contact-text" title="+91 12345 67890">
                <small>Call us</small>
                +91 12345 67890
              </span>
            </a>
            <a href="mailto:kale@Neurotherephy.com" className="footer-contact-card">
              <span className="footer-contact-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 6l-10 7L2 6" strokeLinecap="round" strokeLinejoin="round" />
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                </svg>
              </span>
              <span className="footer-contact-text" title="kale@Neurotherephy.com">
                <small>Email us</small>
                kale@Neurotherephy.com
              </span>
            </a>
            <div className="footer-contact-card footer-contact-card-static">
              <span className="footer-contact-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </span>
              <span className="footer-contact-text" title="204 Wellness Avenue, Pune">
                <small>Visit us</small>
                204 Wellness Avenue, Pune
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p className="footer-bottom-legal">
          © {new Date().getFullYear()} Neuro Clinic. All rights reserved.
        </p>
        <p className="footer-bottom-credit">Made by CreadorDesigns</p>
      </div>

      <button
        type="button"
        className={`footer-to-top ${showTopBtn ? 'is-visible' : ''}`}
        onClick={scrollToTop}
        aria-label="Back to top"
      >
        <svg className="footer-to-top-ring" width="46" height="46" viewBox="0 0 46 46">
          <circle cx="23" cy="23" r="19" className="footer-to-top-ring-track" />
          <circle
            cx="23" cy="23" r="19"
            className="footer-to-top-ring-fill"
            style={{
              strokeDasharray: 2 * Math.PI * 19,
              strokeDashoffset: ringOffset,
            }}
          />
        </svg>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" className="footer-to-top-arrow">
          <path d="M12 19V5M6 11l6-6 6 6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </footer>
  );
}