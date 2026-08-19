import { useEffect, useRef, useState } from 'react';
import './About.css';
import useScrollReveal from '../../hooks/useScrollReveal';
import doctorImg from '../../assets/images/hospital-doctors.png';

function useCountUp(target, active, duration = 1600) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;
    let frame;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, target, duration]);

  return value;
}

export default function About() {
  const revealRef = useScrollReveal();
  const statsRef = useRef(null);
  const [statsVisible, setStatsVisible] = useState(false);

  useEffect(() => {
    const node = statsRef.current;
    if (!node) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStatsVisible(true);
          obs.unobserve(node);
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(node);
    return () => obs.disconnect();
  }, []);

  const years = useCountUp(15, statsVisible);
  const patients = useCountUp(6500, statsVisible);
  const improvement = useCountUp(94, statsVisible);

  return (
    <section id="about" className="section about-section reveal" ref={revealRef}>
      <div className="about-glow-bg" aria-hidden="true"></div>

      <div className="about-text">
        <span className="section-eyebrow">Who we are</span>
        <h2 className="section-title">
          Care built around the <span className="about-highlight">nervous system</span>, not just the symptom
        </h2>
        <p className="about-paragraph">
          NeuroPrecision was founded to close a gap we kept seeing: patients
          treated for a single symptom, when paralysis is rarely ever just
          one thing. Every patient here starts with a full diagnostic
          assessment — no guesswork, no generic protocols.
        </p>
        <p className="about-paragraph">
          Our neurologists, physiotherapists, and speech specialists work
          from one shared recovery plan per patient. We measure success the
          same way you would — strength regained, movement restored,
          independence returned.
        </p>

        <div className="about-stats" ref={statsRef}>
          <div className="about-stat">
            <span className="about-stat-number">{years}+</span>
            <span className="about-stat-label">Years of clinical practice</span>
          </div>
          <div className="about-stat">
            <span className="about-stat-number">{patients.toLocaleString()}+</span>
            <span className="about-stat-label">Patients treated</span>
          </div>
          <div className="about-stat">
            <span className="about-stat-number">{improvement}%</span>
            <span className="about-stat-label">Reported measurable improvement</span>
          </div>
        </div>
      </div>

      <div className="about-image-wrap">
        <div className="about-image-glow" aria-hidden="true"></div>
        <div className="about-image-frame">
          <img
            src={doctorImg}
            alt="Dr. Shivkumar Kale, Lead Neurologist at NeuroPrecision"
            className="about-image"
          />
          <div className="about-image-ring" aria-hidden="true"></div>
        </div>
      </div>
    </section>
  );
}