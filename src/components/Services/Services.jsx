import { useState } from 'react';
import './Services.css';
import useScrollReveal from '../../hooks/useScrollReveal';

const services = [
  {
    name: 'Neurological diagnostics',
    text: 'Advanced imaging and nerve conduction studies to precisely map the extent and cause of paralysis.',
    icon: (
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M9.5 3.5a3.5 3.5 0 0 0-3.4 4.3A3.5 3.5 0 0 0 4 11a3.5 3.5 0 0 0 1.8 3.1A3.5 3.5 0 0 0 9.5 19c.6 0 1.1-.1 1.6-.4V4.5c-.5-.3-1-.5-1.6-.5v-.5Z" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M14.5 3.5a3.5 3.5 0 0 1 3.4 4.3A3.5 3.5 0 0 1 20 11a3.5 3.5 0 0 1-1.8 3.1A3.5 3.5 0 0 1 14.5 19c-.6 0-1.1-.1-1.6-.4V4.1c.5-.3 1-.6 1.6-.6Z" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M9.5 8.5h2M9.5 12.5h2M12.5 8.5h2M12.5 15.5h2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: 'Personalised recovery plans',
    text: 'A treatment roadmap built around your specific condition, lifestyle, and recovery goals — not a generic protocol.',
    icon: (
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <rect x="5" y="3.5" width="14" height="17" rx="2" />
        <path d="M9 3.5V3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v.5" strokeLinecap="round" />
        <path d="M8.5 11.5 11 14l4.5-5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M8.5 17h7" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: 'Physical rehabilitation',
    text: 'One-on-one movement therapy to rebuild strength, coordination, and functional independence.',
    icon: (
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="15.5" cy="5" r="1.6" />
        <path d="M13 8.5 9.5 10 7 14.5M13 8.5l2.5 2 3-1M13 8.5l-1 5 3 6.5M12 13.5l-3 2-2 4.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    name: 'Nerve stimulation therapy',
    text: 'Targeted electrical stimulation to support nerve regeneration and slow muscle atrophy.',
    icon: (
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M4 13h3.5l1.5-4 3 8 2-6 1.5 2H20" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12.8 3.5 11 8h2.4L11.6 12.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    name: 'Speech & swallowing therapy',
    text: 'Dedicated support for patients whose paralysis affects facial muscles, speech clarity, or swallowing.',
    icon: (
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h9A2.5 2.5 0 0 1 18 6.5v6a2.5 2.5 0 0 1-2.5 2.5H10l-4 3.5v-3.5H6.5A2.5 2.5 0 0 1 4 12.5v-6Z" strokeLinejoin="round" />
        <path d="M7.5 8.5c.6.8 1.2 1.2 1.8 1.2s1.2-.4 1.7-1.2c.5.8 1.1 1.2 1.7 1.2s1.2-.4 1.8-1.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    name: 'Home recovery support',
    text: 'A safe, structured plan your family can follow with confidence once care continues at home.',
    icon: (
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M4 11.5 12 4l8 7.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M6.5 10v8a1 1 0 0 0 1 1h9a1 1 0 0 0 1-1v-8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12 12.5c-1.4 0-2.4 1-2.4 2.2 0 1.6 2.4 3.3 2.4 3.3s2.4-1.7 2.4-3.3c0-1.2-1-2.2-2.4-2.2Z" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export default function Services() {
  const revealRef = useScrollReveal();
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleCard = (index) => {
    setActiveIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="services" className="section services-section reveal" ref={revealRef}>
      <span className="section-eyebrow">How we help</span>
      <h2 className="section-title">Our services</h2>
      <div className="card-grid">
        {services.map((s, index) => (
          <div
            className={`services-card${activeIndex === index ? ' is-active' : ''}`}
            key={s.name}
            role="button"
            tabIndex={0}
            aria-expanded={activeIndex === index}
            onClick={() => toggleCard(index)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleCard(index);
              }
            }}
          >
            <span className="services-card-index">{String(index + 1).padStart(2, '0')}</span>
            <div className="card-icon">{s.icon}</div>
            <h3 className="card-title">{s.name}</h3>

            <div className="services-card-details">
              <div className="services-card-details-inner">
                <p className="card-text">{s.text}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}