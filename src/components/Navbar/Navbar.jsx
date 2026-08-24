import { useState, useEffect, useRef } from "react";
import "./Navbar.css";
import { useBookingModal } from "../../context/BookingModalContext";
import logo from "../../assets/images/neurologylogo_cropped.png";

const CONTACT_PHONE = "+91 98765 43210";
const CONTACT_PHONE_HREF = "+919876543210";
const CONTACT_EMAIL = "info@kalehospital.com";
const CONTACT_HOURS = "Mon - Sat: 9:00 AM - 7:00 PM";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [logoAnimate, setLogoAnimate] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);
  const { openModal } = useBookingModal();

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      setScrolled(currentScrollY > 40);

      if (!menuOpen) {
        if (currentScrollY > lastScrollY.current && currentScrollY > 60) {
          setHidden(true);
        } else if (currentScrollY < lastScrollY.current) {
          setHidden(false);
        }
      }

      lastScrollY.current = currentScrollY <= 0 ? 0 : currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [menuOpen]);

  useEffect(() => {
    if (menuOpen) setHidden(false);
  }, [menuOpen]);

  // Lock body scroll while the mobile menu is open
  useEffect(() => {
    if (menuOpen) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [menuOpen]);

  // Close mobile menu on Escape
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") closeMenu();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const handleLogoClick = () => {
    const isHomePage =
      window.location.pathname === "/" || window.location.pathname === "/index.html";

    if (!isHomePage) {
      // Not on home page yet — navigate there (one real page load).
      window.location.href = "/";
      return;
    }

    // Already on home page — never reload, just scroll smoothly.
    setLogoAnimate(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
    closeMenu();
    setTimeout(() => setLogoAnimate(false), 600);
  };

  return (
    <header
      className={`navbar-wrap ${scrolled ? "navbar-wrap-scrolled" : ""} ${
        hidden ? "navbar-wrap-hidden" : ""
      }`}
      style={{
        zIndex: 1000,
        transform: hidden ? "translateY(-130%)" : "translateY(0)",
        transition: "transform 0.35s cubic-bezier(0.16, 1, 0.3, 1)",
      }}
    >
      {/* Top info bar — phone + email, centered. Fades away once you scroll. */}
      <div className="navbar-topbar" aria-hidden={scrolled}>
        <div className="navbar-topbar-inner">
          <div className="navbar-topbar-left">
            <a href={`tel:${CONTACT_PHONE_HREF}`} className="navbar-topbar-item">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              <span>{CONTACT_PHONE}</span>
            </a>

            <span className="navbar-topbar-divider" />

            <a href={`mailto:${CONTACT_EMAIL}`} className="navbar-topbar-item">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="4" width="20" height="16" rx="2.5" />
                <path d="m3 6.5 9 6 9-6" />
              </svg>
              <span>{CONTACT_EMAIL}</span>
            </a>
          </div>
        </div>
      </div>

      <div className="navbar-floating">
        {/* Logo — button, not <a>, so there is no href to fall back to */}
        <button
          type="button"
          onClick={handleLogoClick}
          className={`navbar-logo ${logoAnimate ? "logo-clicked" : ""}`}
          aria-label="Go to home"
        >
          <img src={logo} alt="Neurology Hospital logo" className="navbar-logo-icon" />
        </button>

        {/* Pill nav links (desktop) */}
        <nav className="navbar-pill">
          <a href="#about" onClick={closeMenu}><span>About</span></a>
          <a href="#treatment" onClick={closeMenu}><span>Treatment</span></a>
          <a href="#services" onClick={closeMenu}><span>Services</span></a>
          <a href="#faq" onClick={closeMenu}><span>FAQ</span></a>
        </nav>

        {/* CTA — solid pill, like "Contact" in the reference */}
        <button className="navbar-cta" onClick={openModal}>
          <span>Book a Consultation</span>
        </button>

        {/* Mobile Menu Toggle */}
        <button
          className={`navbar-toggle ${menuOpen ? "navbar-toggle-open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle Menu"
          aria-expanded={menuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      {/* Backdrop — dims & blurs the page behind the open mobile menu */}
      <div
        className={`navbar-backdrop ${menuOpen ? "navbar-backdrop-open" : ""}`}
        onClick={closeMenu}
        aria-hidden="true"
      />

      {/* Mobile dropdown */}
      <nav className={`navbar-mobile-links ${menuOpen ? "navbar-mobile-links-open" : ""}`}>
        <a href="#about" onClick={closeMenu} style={{ '--i': 0 }}>
          <span>About</span>
        </a>
        <a href="#treatment" onClick={closeMenu} style={{ '--i': 1 }}>
          <span>Treatment</span>
        </a>
        <a href="#services" onClick={closeMenu} style={{ '--i': 2 }}>
          <span>Services</span>
        </a>
        <a href="#faq" onClick={closeMenu} style={{ '--i': 3 }}>
          <span>FAQ</span>
        </a>

        <div className="navbar-mobile-contact" style={{ '--i': 4 }}>
          <a href={`tel:${CONTACT_PHONE_HREF}`}>
            <span className="navbar-contact-icon">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </span>
            {CONTACT_PHONE}
          </a>
          <a href={`mailto:${CONTACT_EMAIL}`}>
            <span className="navbar-contact-icon">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="4" width="20" height="16" rx="2.5" />
                <path d="m3 6.5 9 6 9-6" />
              </svg>
            </span>
            {CONTACT_EMAIL}
          </a>
          <div className="navbar-mobile-hours">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7v5l3.2 2" />
            </svg>
            {CONTACT_HOURS}
          </div>
        </div>

        <button
          className="navbar-cta-mobile"
          style={{ '--i': 5 }}
          onClick={() => {
            openModal();
            closeMenu();
          }}
        >
          Book a Consultation
        </button>
      </nav>
    </header>
  );
}