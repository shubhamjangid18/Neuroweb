import { useState, useEffect, useRef, useCallback } from 'react';
import './StatsBar.css';

const stats = [
  { target: 24, suffix: '+', label: 'Years Experience' },
  { target: 97, suffix: '%', label: 'Client Satisfaction' },
  { target: 35, suffix: '+', label: 'Certified Specialists' },
  { target: 22, suffix: '+', label: 'Awards' },
];

const DURATION = 1200; // ms

function easeOutQuad(t) {
  return t * (2 - t);
}

function useHoverCountUp(target) {
  const [count, setCount] = useState(0);
  const elRef = useRef(null);
  const rafRef = useRef(null);
  const startedOnceRef = useRef(false);

  const runAnimation = useCallback(() => {
    // cancel any animation already in progress
    if (rafRef.current) cancelAnimationFrame(rafRef.current);

    const startTime = performance.now();

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / DURATION, 1);
      const eased = easeOutQuad(progress);
      const value = Math.round(eased * target);

      setCount(value);

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        // guarantee exact final value, no rounding drift
        setCount(target);
        rafRef.current = null;
      }
    };

    rafRef.current = requestAnimationFrame(tick);
  }, [target]);

  // Animate once when it first scrolls into view
  useEffect(() => {
    const node = elRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !startedOnceRef.current) {
          startedOnceRef.current = true;
          runAnimation();
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [runAnimation]);

  // Cleanup any running animation on unmount
  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return [count, elRef, runAnimation];
}

function StatItem({ target, suffix, label }) {
  const [count, ref, runAnimation] = useHoverCountUp(target);

  return (
    <div
      className="stats-item"
      ref={ref}
      onMouseEnter={runAnimation}
    >
      <span className="stats-accent-dot"></span>
      <span className="stats-number">{count}{suffix}</span>
      <span className="stats-label">{label}</span>
      <span className="stats-underline"></span>
    </div>
  );
}

export default function StatsBar() {
  return (
    <section className="stats-bar">
      <div className="stats-bar-inner">
        {stats.map((stat) => (
          <StatItem key={stat.label} {...stat} />
        ))}
      </div>
    </section>
  );
}