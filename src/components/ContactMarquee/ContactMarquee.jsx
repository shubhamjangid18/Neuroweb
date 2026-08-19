import './ContactMarquee.css';

/* Premium line-style icons — no emoji, consistent stroke weight,
   inherit color so they pick up the teal accent via CSS */
const IconMail = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
    <path d="m3.5 6.5 8.5 6 8.5-6" />
  </svg>
);

const IconPhone = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 16.9v2.6a1.9 1.9 0 0 1-2.1 1.9 18.8 18.8 0 0 1-8.2-2.9 18.5 18.5 0 0 1-5.7-5.7A18.8 18.8 0 0 1 2.1 4.6 1.9 1.9 0 0 1 4 2.5h2.6a1.9 1.9 0 0 1 1.9 1.6c.1.9.3 1.8.6 2.6a1.9 1.9 0 0 1-.4 2L7.6 9.8a15 15 0 0 0 5.6 5.6l1.1-1.1a1.9 1.9 0 0 1 2-.4c.8.3 1.7.5 2.6.6a1.9 1.9 0 0 1 1.1 3.4z" />
  </svg>
);

const IconClock = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3.5 2" />
  </svg>
);

const IconPin = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 10.5c0 6.5-8 11.5-8 11.5s-8-5-8-11.5a8 8 0 0 1 16 0z" />
    <circle cx="12" cy="10.5" r="2.7" />
  </svg>
);

const items = [
  { icon: IconMail, label: 'Email us', text: 'kale@neurocenter.com' },
  { icon: IconPhone, label: 'Call us', text: '+91 12345 67890' },
  { icon: IconClock, label: 'Support', text: '24/7 Patient Support' },
  { icon: IconPin, label: 'Visit us', text: '204 Wellness Avenue, Pune' },
];

// Quadruplicated to guarantee a long, seamless scroll track
const marqueeItems = [...items, ...items, ...items, ...items];

export default function ContactMarquee() {
  return (
    <div className="contact-marquee">
      <div className="contact-marquee-track">
        {marqueeItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <span className="contact-marquee-card" key={index}>
              <span className="contact-marquee-icon">
                <Icon />
              </span>
              <span className="contact-marquee-text">
                <span className="contact-marquee-label">{item.label}</span>
                <span className="contact-marquee-value">{item.text}</span>
              </span>
            </span>
          );
        })}
      </div>
    </div>
  );
}