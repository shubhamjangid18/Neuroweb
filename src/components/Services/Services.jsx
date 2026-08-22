import { useRef, useEffect } from 'react';
import './Services.css';

const services = [
  {
    number: '01',
    name: 'Neurological Diagnostics',
    detail: '1–2 sessions · Consultant Neurologist',
    text: 'Advanced imaging and nerve conduction studies to precisely map the origin, extent, and cause of paralysis.',
    image:
      'https://images.unsplash.com/photo-1631563019676-dade0dbdb8fc?auto=format&fit=crop&w=900&q=80',
  },
  {
    number: '02',
    name: 'Personalised Recovery Plans',
    detail: 'Reviewed monthly · Rehabilitation Physician',
    text: 'A treatment roadmap built around your specific condition, lifestyle, and recovery goals — not a generic protocol.',
    image:
      'https://images.unsplash.com/photo-1666886573531-48d2e3c2b684?auto=format&fit=crop&w=900&q=80',
  },
  {
    number: '03',
    name: 'Physical Rehabilitation',
    detail: '45–60 min · Specialist Physiotherapist',
    text: 'One-on-one movement therapy to systematically rebuild strength, coordination, and functional independence.',
    image:
      'https://images.unsplash.com/photo-1645005513713-9e2b92a687d3?auto=format&fit=crop&w=900&q=80',
  },
  {
    number: '04',
    name: 'Nerve Stimulation Therapy',
    detail: '20–30 min · Neurophysiotherapist',
    text: 'Targeted electrical stimulation protocols designed to support nerve regeneration and accelerate recovery.',
    image:
      'https://images.unsplash.com/photo-1649751361457-01d3a696c7e6?auto=format&fit=crop&w=900&q=80',
  },
  {
    number: '05',
    name: 'Speech & Swallowing Therapy',
    detail: '30–45 min · Speech-Language Pathologist',
    text: 'Dedicated clinical support for patients whose paralysis affects facial muscles, speech, or swallowing.',
    image:
      'https://images.unsplash.com/photo-1758273240373-370993d0275d?auto=format&fit=crop&w=900&q=80',
  },
  {
    number: '06',
    name: 'Home Recovery Support',
    detail: '12-week plan · Care Coordinator',
    text: 'A structured, clinician-designed plan your family can follow with confidence once care transitions home.',
    image:
      'https://images.unsplash.com/photo-1580869318757-a6c605b061ed?auto=format&fit=crop&w=900&q=80',
  },
];

/* Animated DNA double-helix backdrop — pure SVG/CSS motion, no video file */
function DNAHelix() {
  const rungCount = 14;
  const rungs = Array.from({ length: rungCount });

  return (
    <div className="svc-dna-wrap" aria-hidden="true">
      <svg className="svc-dna" viewBox="0 0 300 900" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="dnaStrandA" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2dd4e8" stopOpacity="0" />
            <stop offset="12%" stopColor="#2dd4e8" stopOpacity="0.9" />
            <stop offset="88%" stopColor="#2dd4e8" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#2dd4e8" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="dnaStrandB" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7c6dfb" stopOpacity="0" />
            <stop offset="12%" stopColor="#7c6dfb" stopOpacity="0.75" />
            <stop offset="88%" stopColor="#7c6dfb" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#7c6dfb" stopOpacity="0" />
          </linearGradient>
        </defs>

        <g className="svc-dna-group">
          <path
            className="svc-dna-strand svc-dna-strand-a"
            d="M 40 0 C 110 75, 110 75, 40 150 C -30 225, -30 225, 40 300 C 110 375, 110 375, 40 450 C -30 525, -30 525, 40 600 C 110 675, 110 675, 40 750 C -30 825, -30 825, 40 900"
            fill="none"
            stroke="url(#dnaStrandA)"
            strokeWidth="2.5"
          />
          <path
            className="svc-dna-strand svc-dna-strand-b"
            d="M 40 0 C -30 75, -30 75, 40 150 C 110 225, 110 225, 40 300 C -30 375, -30 375, 40 450 C 110 525, 110 525, 40 600 C -30 675, -30 675, 40 750 C 110 825, 110 825, 40 900"
            fill="none"
            stroke="url(#dnaStrandB)"
            strokeWidth="2.5"
          />
          {rungs.map((_, i) => {
            const y = (900 / (rungCount - 1)) * i;
            const phase = (i % 4) * 0.25;
            return (
              <g key={i} className="svc-dna-rung" style={{ '--rung-phase': phase }}>
                <line x1="10" y1={y} x2="70" y2={y} stroke="currentColor" strokeWidth="1" />
                <circle cx="10" cy={y} r="2.4" fill="#2dd4e8" />
                <circle cx="70" cy={y} r="2.4" fill="#7c6dfb" />
              </g>
            );
          })}
        </g>
      </svg>

      <svg className="svc-dna svc-dna-right" viewBox="0 0 300 900" preserveAspectRatio="xMidYMid slice">
        <g className="svc-dna-group svc-dna-group-slow">
          <path
            className="svc-dna-strand svc-dna-strand-a"
            d="M 40 0 C 110 75, 110 75, 40 150 C -30 225, -30 225, 40 300 C 110 375, 110 375, 40 450 C -30 525, -30 525, 40 600 C 110 675, 110 675, 40 750 C -30 825, -30 825, 40 900"
            fill="none"
            stroke="url(#dnaStrandA)"
            strokeWidth="2"
            opacity="0.6"
          />
          <path
            className="svc-dna-strand svc-dna-strand-b"
            d="M 40 0 C -30 75, -30 75, 40 150 C 110 225, 110 225, 40 300 C -30 375, -30 375, 40 450 C 110 525, 110 525, 40 600 C -30 675, -30 675, 40 750 C 110 825, 110 825, 40 900"
            fill="none"
            stroke="url(#dnaStrandB)"
            strokeWidth="2"
            opacity="0.6"
          />
        </g>
      </svg>

      {/* Floating drift particles for extra depth */}
      <div className="svc-dna-particles">
        {Array.from({ length: 16 }).map((_, i) => (
          <span
            key={i}
            className="svc-particle"
            style={{
              '--i': i,
              left: `${(i * 37) % 100}%`,
              animationDelay: `${(i % 8) * 1.1}s`,
              animationDuration: `${10 + (i % 5) * 2}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
}

export default function Services() {
  const sectionRef = useRef(null);
  const cardRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('is-revealed');
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    cardRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="services" className="services-section" ref={sectionRef}>
      <DNAHelix />

      {/* Header */}
      <div className="services-head">
        <span className="svc-kicker">
          <span className="svc-kicker-dot" />
          Care Pathway · Trusted since day one
        </span>
        <h2 className="svc-title">
          Our <span>Services</span>
        </h2>
        <p className="svc-subtitle">
          Six connected disciplines, sequenced the way nerves actually recover —
          each one building on the assessment before it.
        </p>
      </div>

      {/* Cards */}
      <div className="services-grid">
        {services.map((s, i) => (
          <article
            key={s.number}
            className="svc-card"
            ref={(el) => (cardRefs.current[i] = el)}
            style={{ '--card-delay': `${i * 70}ms` }}
            tabIndex={0}
          >
            <span className="svc-card-num">{s.number}</span>

            <div className="svc-card-media">
              <img src={s.image} alt={s.name} loading="lazy" />

              <div className="svc-card-overlay">
                <span className="svc-overlay-line" />
                <p className="svc-card-text">{s.text}</p>
                <span className="svc-overlay-cta">
                  Learn more
                  <svg width="12" height="12" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2.5 7h9M8 3.5 11.5 7 8 10.5" />
                  </svg>
                </span>
              </div>

              <span className="svc-corner svc-corner-tl" />
              <span className="svc-corner svc-corner-tr" />
              <span className="svc-corner svc-corner-bl" />
              <span className="svc-corner svc-corner-br" />
            </div>

            <div className="svc-card-body">
              <h3 className="svc-card-title">{s.name}</h3>
              <span className="svc-card-detail">{s.detail}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}