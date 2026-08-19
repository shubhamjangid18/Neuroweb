import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import './Treatment.css';
import useScrollReveal from '../../hooks/useScrollReveal';

// Images loaded from your assets/images folder
import consultationImg from '../../assets/images/consultation.png';
import planImg from '../../assets/images/plan.png';
import therapyImg from '../../assets/images/therapy.png';
import monitoringImg from '../../assets/images/monitoring.png';
import supportImg from '../../assets/images/supports.png';

const steps = [
  {
    number: '01',
    title: 'Consultation & diagnosis',
    text: 'A comprehensive neurological assessment to identify exactly which nerves and muscles are affected.',
    image: consultationImg,
  },
  {
    number: '02',
    title: 'Personalised treatment plan',
    text: 'Our specialists design a recovery roadmap tailored to your condition, age, and daily life.',
    image: planImg,
  },
  {
    number: '03',
    title: 'Active therapy',
    text: 'Hands-on rehabilitation — physical therapy, nerve stimulation, or speech therapy, based on your plan.',
    image: therapyImg,
  },
  {
    number: '04',
    title: 'Progress monitoring',
    text: 'Regular clinical reviews to track measurable progress and fine-tune the treatment as you recover.',
    image: monitoringImg,
  },
  {
    number: '05',
    title: 'Long-term recovery support',
    text: 'Ongoing guidance to maintain strength and independence well after active treatment ends.',
    image: supportImg,
  },
];

// Each card rises up from below with a slight scale-in — premium
// spring easing, triggers individually as each one enters view.
const stepVariants = {
  hidden: { opacity: 0, y: 56, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: 'spring', stiffness: 80, damping: 18 },
  },
};

export default function Treatment() {
  const revealRef = useScrollReveal();
  const [activeIndex, setActiveIndex] = useState(null);
  const [visibleImages, setVisibleImages] = useState(() => new Set());
  const sectionRef = useRef(null);
  const imageRefs = useRef([]);

  const handleArrowClick = (index) => {
    setActiveIndex((prev) => (prev === index ? null : index));
  };

  // Close the open detail panel when clicking anywhere outside the steps
  useEffect(() => {
    function handleOutsideClick(e) {
      if (sectionRef.current && !sectionRef.current.contains(e.target)) {
        setActiveIndex(null);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  // Reveal each step's image only once it scrolls into view
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.dataset.index);
            setVisibleImages((prev) => {
              if (prev.has(idx)) return prev;
              const next = new Set(prev);
              next.add(idx);
              return next;
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3, rootMargin: '0px 0px -80px 0px' }
    );

    imageRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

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
      </div>

      <div className="treatment-steps">
        {steps.map((step, index) => (
          <motion.div
            className={`treatment-step ${activeIndex === index ? 'is-active' : ''}`}
            key={step.number}
            variants={stepVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.35 }}
          >
            <span className="treatment-step-bg" aria-hidden="true"></span>
            <span className="treatment-step-watermark" aria-hidden="true">{step.number}</span>

            <div className="treatment-step-row">
              {/* Left: number */}
              <span className="treatment-number-badge">{step.number}</span>

              {/* Middle: image — hidden until it scrolls into view */}
              <div
                className={`treatment-step-image-wrap ${visibleImages.has(index) ? 'is-visible' : ''}`}
                ref={(el) => (imageRefs.current[index] = el)}
                data-index={index}
                style={{ transitionDelay: visibleImages.has(index) ? `${(index % 5) * 90}ms` : '0ms' }}
              >
                <span className="treatment-step-image-ring" aria-hidden="true"></span>
                <div className="treatment-step-image">
                  <img src={step.image} alt={step.title} />
                  <span className="treatment-step-shine" aria-hidden="true"></span>
                </div>
              </div>

              {/* Fills remaining space so there's no empty gap */}
              <div className="treatment-step-title-wrap">
                <h3 className="treatment-step-title">{step.title}</h3>
              </div>

              {/* Right: arrow — click to toggle details */}
              <div className="treatment-step-arrow-wrap">
                <button
                  type="button"
                  className="treatment-step-arrow"
                  onClick={() => handleArrowClick(index)}
                  aria-expanded={activeIndex === index}
                  aria-controls={`treatment-details-${index}`}
                  aria-label={`${step.title} details`}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Hidden by default — slides down only when the arrow is clicked */}
            <div className="treatment-step-details" id={`treatment-details-${index}`}>
              <div className="treatment-step-details-inner">
                <div className="treatment-step-details-content">
                  <h4 className="treatment-step-tooltip-title">{step.title}</h4>
                  <p className="treatment-step-tooltip-text">{step.text}</p>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}