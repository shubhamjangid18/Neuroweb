import { useState, useEffect, useRef } from "react";
import "./Navbar.css";
import { useBookingModal } from "../../context/BookingModalContext";
import logo from "../../assets/images/neurologylogo.png";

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

      {/* Mobile dropdown */}
      <nav className={`navbar-mobile-links ${menuOpen ? "navbar-mobile-links-open" : ""}`}>
        <a href="#about" onClick={closeMenu}>About</a>
        <a href="#treatment" onClick={closeMenu}>Treatment</a>
        <a href="#services" onClick={closeMenu}>Services</a>
        <a href="#faq" onClick={closeMenu}>FAQ</a>
        <button
          className="navbar-cta-mobile"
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