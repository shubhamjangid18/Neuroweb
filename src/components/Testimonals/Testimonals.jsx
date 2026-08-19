import React, { useState, useEffect, useRef } from "react";
import "./Testimonals.css";

const rowOne = [
  {
    quote: "After my Bell's palsy diagnosis, the team here gave me a clear plan from day one. Full facial movement returned within three months.",
    name: "Priya Sharma",
    role: "Bell's Palsy · Facial Nerve Rehabilitation",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
  },
  {
    quote: "The physiotherapy and nerve stimulation sessions rebuilt strength in my arm faster than I expected after my stroke.",
    name: "Rakesh Verma",
    role: "Ischemic Stroke · Neuro-Physiotherapy",
    image: "https://randomuser.me/api/portraits/men/75.jpg",
  },
  {
    quote: "They treated my son's cerebral palsy with real patience and a plan that adjusted as he grew. We trust this clinic completely.",
    name: "Anjali Mehta",
    role: "Cerebral Palsy · Paediatric Neurology",
    image: "https://randomuser.me/api/portraits/women/65.jpg",
  },
  {
    quote: "The speech therapy program after my father's stroke was thorough and encouraging. He's speaking clearly again within weeks.",
    name: "Karan Joshi",
    role: "Post-Stroke Aphasia · Speech & Language Therapy",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
];

const rowTwo = [
  {
    quote: "Every session felt personal — never rushed, never generic.",
    name: "Sneha Kulkarni",
    role: "Epilepsy · Anti-Seizure Management",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    quote: "Six weeks in and I'm back to climbing stairs without thinking about it.",
    name: "Arjun Nair",
    role: "Guillain-Barré Syndrome · Motor Nerve Recovery",
    image: "https://randomuser.me/api/portraits/men/91.jpg",
  },
  {
    quote: "They explained every step so my mother never felt lost in her own recovery.",
    name: "Meera Iyer",
    role: "Parkinson's Disease · Movement Disorder Clinic",
    image: "https://randomuser.me/api/portraits/women/89.jpg",
  },
  {
    quote: "The most consistent, patient-first care I've had in fifteen years of visits.",
    name: "Vikram Rao",
    role: "Cervical Radiculopathy · Spine Neurology",
    image: "https://randomuser.me/api/portraits/men/85.jpg",
  },
];

const gradients = [
  "linear-gradient(135deg, #2FB8AC 0%, #1a6f68 100%)",
  "linear-gradient(135deg, #2563EB 0%, #1a3f8f 100%)",
  "linear-gradient(135deg, #4FD8CC 0%, #2FB8AC 60%, #14514c 100%)",
  "linear-gradient(135deg, #7FE8DE 0%, #2FB8AC 55%, #123f3a 100%)",
];

function getInitials(name) {
  return name.split(" ").filter(Boolean).slice(0, 2).map(p => p[0].toUpperCase()).join("");
}

function Avatar({ t, index }) {
  const [failed, setFailed] = useState(false);
  if (t.image && !failed) {
    return (
      <img
        src={t.image}
        alt={t.name}
        className="testimonial-avatar-img"
        onError={() => setFailed(true)}
        loading="lazy"
      />
    );
  }
  return (
    <span
      className="testimonial-avatar-fallback"
      style={{ background: gradients[index % gradients.length] }}
    >
      {getInitials(t.name)}
    </span>
  );
}

function TestimonialCard({ t, index }) {
  return (
    <figure className="testimonial-card">
      <span className="testimonial-card-glow" aria-hidden="true" />
      <blockquote className="testimonial-card-quote">{t.quote}&rdquo;</blockquote>
      <span className="testimonial-card-divider" aria-hidden="true" />
      <figcaption className="testimonial-card-person">
        <Avatar t={t} index={index} />
        <span className="testimonial-card-text">
          <span className="testimonial-card-name">{t.name}</span>
          <span className="testimonial-card-role">{t.role}</span>
        </span>
      </figcaption>
    </figure>
  );
}

// JS requestAnimationFrame scroll — guaranteed to work, no CSS calc issues
function MarqueeRow({ items, direction = "left", speed = 0.6 }) {
  const trackRef = useRef(null);
  const posRef = useRef(0);
  const rafRef = useRef(null);
  // 4 copies so track is always wider than viewport
  const quad = [...items, ...items, ...items, ...items];

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    // half width = one full set of original cards
    const getHalfWidth = () => track.scrollWidth / 2;

    if (direction === "left") {
      posRef.current = 0;
    } else {
      // start at -half so right scroll begins correctly
      posRef.current = -getHalfWidth();
    }

    const animate = () => {
      const half = getHalfWidth();

      if (direction === "left") {
        posRef.current -= speed;
        if (Math.abs(posRef.current) >= half) posRef.current = 0;
      } else {
        posRef.current += speed;
        if (posRef.current >= 0) posRef.current = -half;
      }

      track.style.transform = `translateX(${posRef.current}px)`;
      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [direction, speed]);

  return (
    <div className="testimonials-row-viewport">
      <div className="scroll-track" ref={trackRef}>
        {quad.map((t, i) => (
          <span className="testimonial-card-slot" key={`${t.name}-${i}`}>
            <TestimonialCard t={t} index={i % items.length} />
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Testimonals() {
  return (
    <section id="testimonials" className="testimonials-section">
      <span className="testimonials-orb testimonials-orb-1" aria-hidden="true" />
      <span className="testimonials-orb testimonials-orb-2" aria-hidden="true" />
      <span className="testimonials-orb testimonials-orb-3" aria-hidden="true" />
      <span className="testimonials-grain" aria-hidden="true" />

      <div className="testimonials-inner">
        <span className="section-eyebrow">
          <span className="section-eyebrow-dot"></span>
          Patient stories
        </span>
        <h2 className="section-title">
          What recovery looks like,<br />
          <span className="section-title-accent">in their words</span>
        </h2>
      </div>

      <div className="testimonials-rows">
        <MarqueeRow items={rowOne} direction="left" speed={0.6} />
        <MarqueeRow items={rowTwo} direction="right" speed={0.6} />
      </div>
    </section>
  );
}