import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import './Hero.css';
import { useBookingModal } from '../../context/BookingModalContext';
import brainVideo from '../../assets/video/Brainv.mp4';

// Stagger the hero content children in sequence
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 90, damping: 16 },
  },
};

const statsContainerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.05 },
  },
};

const statCardVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.94 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: 'spring', stiffness: 110, damping: 14 },
  },
};

const trustItems = [
  'Board-certified neurologists',
  'Personalised recovery plans',
  'Advanced neuro-diagnostics',
];

export default function Hero() {
  const canvasRef = useRef(null);
  const { openModal } = useBookingModal();

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationId;
    let width, height;
    let nodes = [];

    function resize() {
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      canvas.width = width;
      canvas.height = height;
    }

    function initNodes() {
      const count = width < 768 ? 26 : 45;
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        r: Math.random() * 1.5 + 1,
      }));
    }

    function drawFrame() {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i], b = nodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 140) {
            ctx.strokeStyle = `rgba(47, 184, 172, ${1 - dist / 140})`;
            ctx.lineWidth = 0.6;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
      nodes.forEach((n) => {
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(47, 184, 172, 0.8)';
        ctx.fill();
      });
    }

    function animate() {
      nodes.forEach((n) => {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;
      });
      drawFrame();
      animationId = requestAnimationFrame(animate);
    }

    resize();
    initNodes();

    if (prefersReducedMotion) {
      drawFrame();
    } else {
      animate();
    }

    const handleResize = () => {
      resize();
      initNodes();
      if (prefersReducedMotion) drawFrame();
    };
    window.addEventListener('resize', handleResize);

    return () => {
      if (animationId) cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <section className="hero">
      <canvas ref={canvasRef} className="hero-canvas" aria-hidden="true"></canvas>

      {/* Brain background video */}
      <video
        className="hero-brain-video"
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
      >
        <source src={brainVideo} type="video/mp4" />
      </video>

      <div className="hero-glow hero-glow-1" aria-hidden="true"></div>
      <div className="hero-glow hero-glow-2" aria-hidden="true"></div>
      <div className="hero-vignette" aria-hidden="true"></div>

      <motion.div
        className="hero-content"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.span className="hero-badge" variants={itemVariants}>
          <span className="hero-badge-dot"></span>
          Trusted neurological care since day one
        </motion.span>

        <motion.h1 className="hero-title" variants={itemVariants}>
          Precision care for<br />
          <span className="hero-title-gradient">neuro-paralysis recovery</span>
        </motion.h1>

        <motion.p className="hero-subtitle" variants={itemVariants}>
          Evidence-based treatment plans, built by specialists who treat the
          nervous system as a whole — not a single symptom.
        </motion.p>

        {/* Trust row — quick credibility markers */}
        <motion.ul className="hero-trust-row" variants={itemVariants}>
          {trustItems.map((item) => (
            <li key={item} className="hero-trust-item">
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M20 6 9 17l-5-5" />
              </svg>
              <span>{item}</span>
            </li>
          ))}
        </motion.ul>

        <motion.div className="hero-actions" variants={itemVariants}>
          <motion.button
            onClick={openModal}
            className="hero-btn-primary"
            whileHover={{ y: -3, transition: { type: 'spring', stiffness: 300, damping: 15 } }}
            whileTap={{ scale: 0.97 }}
          >
            <span>Book a consultation</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </motion.button>
          <motion.a
            href="#about"
            className="hero-btn-secondary"
            whileHover={{ x: 3 }}
          >
            Learn how we treat →
          </motion.a>
        </motion.div>

        {/* Rating line */}
        <motion.div className="hero-rating" variants={itemVariants}>
          <span className="hero-rating-stars" aria-hidden="true">
            {Array.from({ length: 5 }).map((_, i) => (
              <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2.5l2.9 6.6 7.1.7-5.4 4.8 1.6 7-6.2-3.7-6.2 3.7 1.6-7L2 9.8l7.1-.7z" />
              </svg>
            ))}
          </span>
          <span className="hero-rating-text">4.9 average rating from 1,200+ patients</span>
        </motion.div>

        <motion.div
          className="hero-floating-stats"
          variants={statsContainerVariants}
        >
          <motion.div
            className="hero-stat-card hero-stat-card-1"
            variants={statCardVariants}
            whileHover={{
              y: -6,
              scale: 1.03,
              transition: { type: 'spring', stiffness: 300, damping: 14 },
            }}
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
          >
            <span className="hero-stat-number">15+</span>
            <span className="hero-stat-label">Years of practice</span>
          </motion.div>
          <motion.div
            className="hero-stat-card hero-stat-card-2"
            variants={statCardVariants}
            whileHover={{
              y: -6,
              scale: 1.03,
              transition: { type: 'spring', stiffness: 300, damping: 14 },
            }}
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1.4 }}
          >
            <span className="hero-stat-number">94%</span>
            <span className="hero-stat-label">Improvement rate</span>
          </motion.div>
          <motion.div
            className="hero-stat-card hero-stat-card-3"
            variants={statCardVariants}
            whileHover={{
              y: -6,
              scale: 1.03,
              transition: { type: 'spring', stiffness: 300, damping: 14 },
            }}
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          >
            <span className="hero-stat-number">5,000+</span>
            <span className="hero-stat-label">Patients treated</span>
          </motion.div>
        </motion.div>
      </motion.div>

      <div className="hero-scroll-cue" aria-hidden="true">
        <span></span>
      </div>
    </section>
  );
}