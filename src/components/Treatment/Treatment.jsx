import { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import './Treatment.css';
import useScrollReveal from '../../hooks/useScrollReveal';

import consultationImg from '../../assets/images/Consultation.png';
import planImg from '../../assets/images/plan.png';
import therapyImg from '../../assets/images/Activetherepy.png';
import monitoringImg from '../../assets/images/monitoring.png';
import supportImg from '../../assets/images/supports.png';

const steps = [
  {
    number: '01',
    tag: 'Assessment · Day 1',
    title: 'Consultation & diagnosis',
    intro: 'A thorough neurological evaluation to pinpoint exactly which nerves and muscle groups are affected — before a single treatment decision is made.',
    details: [
      'Neurological & muscle strength examination',
      'Nerve conduction / EMG studies where needed',
      'Personal history & lifestyle review',
    ],
    duration: '60–90 min',
    image: consultationImg,
  },
  {
    number: '02',
    tag: 'Strategy · Week 1',
    title: 'Personalised treatment plan',
    intro: 'Your plan is built around your diagnosis, age, and daily life — a clear roadmap so you always know what comes next, and why.',
    details: [
      'Recovery goals defined together with you',
      'Therapy mix selected — physio, stimulation, or speech',
      'Milestones & review schedule set upfront',
    ],
    duration: '3–5 days',
    image: planImg,
  },
  {
    number: '03',
    tag: 'Rehabilitation · Ongoing',
    title: 'Active therapy',
    intro: 'Hands-on, guided sessions form the core of recovery, each one calibrated to your plan and adjusted as your body responds.',
    details: [
      'Guided physical therapy sessions',
      'Targeted nerve stimulation where required',
      'Speech therapy for affected patients',
    ],
    duration: '2–4 / week',
    image: therapyImg,
  },
  {
    number: '04',
    tag: 'Tracking · Biweekly',
    title: 'Progress monitoring',
    intro: 'Recovery is measured, not guessed. Regular reviews track strength and function against clear clinical benchmarks.',
    details: [
      'Strength & mobility re-assessment',
      'Plan adjusted against measured benchmarks',
      'Clear before/after functional comparison',
    ],
    duration: 'Every 2 wks',
    image: monitoringImg,
  },
  {
    number: '05',
    tag: 'Aftercare · Beyond',
    title: 'Long-term recovery support',
    intro: 'Treatment doesn\'t end when symptoms improve — ongoing guidance protects your strength and independence for years ahead.',
    details: [
      'Home maintenance exercise plan',
      'Periodic clinical check-ins',
      'Direct line to your care team, anytime',
    ],
    duration: 'Ongoing',
    image: supportImg,
  },
];

const rowVariants = {
  hiddenLeft: { opacity: 0, x: -60, rotate: -1.5 },
  hiddenRight: { opacity: 0, x: 60, rotate: 1.5 },
  visible: {
    opacity: 1,
    x: 0,
    rotate: 0,
    transition: { type: 'spring', stiffness: 70, damping: 17 },
  },
};

export default function Treatment() {
  const revealRef = useScrollReveal();
  const [activeIndex, setActiveIndex] = useState(null);
  const [visibleSteps, setVisibleSteps] = useState(() => new Set());
  const sectionRef = useRef(null);
  const timelineRef = useRef(null);
  const fillRef = useRef(null);
  const stepRefs = useRef([]);
  const rafRef = useRef(null);

  const handleToggle = (index) => {
    setActiveIndex((prev) => (prev === index ? null : index));
  };

  useEffect(() => {
    function handleOutsideClick(e) {
      if (sectionRef.current && !sectionRef.current.contains(e.target)) {
        setActiveIndex(null);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.dataset.index);
            setVisibleSteps((prev) => {
              if (prev.has(idx)) return prev;
              const next = new Set(prev);
              next.add(idx);
              return next;
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3, rootMargin: '0px 0px -90px 0px' }
    );

    stepRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const updateSpineProgress = useCallback(() => {
    const line = timelineRef.current;
    const fill = fillRef.current;
    if (!line || !fill) return;

    const rect = line.getBoundingClientRect();
    const viewportH = window.innerHeight;
    const start = viewportH * 0.82;
    const end = viewportH * 0.32;
    const total = rect.height + (start - end);
    let progressed = start - rect.top;
    progressed = Math.max(0, Math.min(progressed, total));
    const pct = total > 0 ? (progressed / total) * 100 : 0;
    fill.style.height = `${pct}%`;
  }, []);

  useEffect(() => {
    const onScroll = () => {
      if (rafRef.current) return;
      rafRef.current = requestAnimationFrame(() => {
        updateSpineProgress();
        rafRef.current = null;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    updateSpineProgress();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [updateSpineProgress]);

  return (
    <section
      id="treatment"
      className="section treatment-section reveal"
      ref={(node) => {
        revealRef.current = node;
        sectionRef.current = node;
      }}
    >
      <div className="treatment-header">
        <span className="treatment-eyebrow">
          <span className="treatment-eyebrow-dot"></span>
          Our process
        </span>
        <h2 className="treatment-title">
          How treatment works,<br />
          <span className="treatment-title-accent">step by step</span>
        </h2>
        <p className="treatment-subtitle">
          A structured, five-stage recovery journey — clinically guided from
          the first consultation to long-term independence.
        </p>
      </div>

      <div className="treatment-timeline" ref={timelineRef}>
        <div className="treatment-spine" aria-hidden="true">
          <div className="treatment-spine-track"></div>
          <div className="treatment-spine-fill" ref={fillRef}></div>
        </div>

        {steps.map((step, index) => {
          const side = index % 2 === 0 ? 'left' : 'right';
          const isVisible = visibleSteps.has(index);
          const isActive = activeIndex === index;

          return (
            <div
              className={`treatment-row row-${side} ${isVisible ? 'is-visible' : ''}`}
              ref={(el) => (stepRefs.current[index] = el)}
              data-index={index}
              key={step.number}
            >
              {/* Big faint number fills the empty opposite half */}
              <span className="treatment-row-watermark" aria-hidden="true">
                {step.number}
              </span>

              <div className={`treatment-node ${isVisible ? 'is-active' : ''}`}>
                <span className="treatment-node-ring" aria-hidden="true"></span>
                <span className="treatment-node-number">{step.number}</span>
              </div>
              <span className="treatment-connector" aria-hidden="true"></span>

              <motion.div
                className={`treatment-card ${isActive ? 'is-active' : ''}`}
                variants={rowVariants}
                initial={side === 'left' ? 'hiddenLeft' : 'hiddenRight'}
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
              >
                <div className="treatment-card-media">
                  <span className="treatment-card-glow" aria-hidden="true"></span>
                  <div className="treatment-card-image">
                    <img src={step.image} alt={step.title} loading="lazy" />
                    <span className="treatment-card-shine" aria-hidden="true"></span>
                  </div>
                  <div className="treatment-card-duration-chip">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <circle cx="12" cy="12" r="9" />
                      <path d="M12 7v5l3 3" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span>{step.duration}</span>
                  </div>
                </div>

                <div className="treatment-card-body">
                  <span className="treatment-card-tag">{step.tag}</span>
                  <h3 className="treatment-card-title">{step.title}</h3>
                  <p className="treatment-card-intro">{step.intro}</p>

                  <button
                    type="button"
                    className="treatment-card-toggle"
                    onClick={() => handleToggle(index)}
                    aria-expanded={isActive}
                    aria-controls={`treatment-details-${index}`}
                  >
                    <span>{isActive ? 'Show less' : "What's involved"}</span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                      <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>

                  <div className="treatment-card-details" id={`treatment-details-${index}`}>
                    <div className="treatment-card-details-inner">
                      <ul className="treatment-card-list">
                        {step.details.map((detail, di) => (
                          <li
                            key={di}
                            style={{ transitionDelay: isActive ? `${di * 70}ms` : '0ms' }}
                          >
                            {detail}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          );
        })}
      </div>
    </section>
  );
}