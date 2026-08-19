import { motion } from "framer-motion";
import "./DoctorMessage.css";
import doctorPhoto from "../../assets/images/doctor.png";

// Stagger the text column children in sequence
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 90, damping: 16 },
  },
};

const photoVariants = {
  hidden: { opacity: 0, x: -40, scale: 0.94 },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 80, damping: 15 },
  },
};

const underlineVariants = {
  hidden: { scaleX: 0 },
  visible: {
    scaleX: 1,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.15 },
  },
};

export default function DoctorMessage() {
  return (
    <section className="doctor-msg-wrap" id="doctor-message">
      {/* Ambient background layers — always animating, not scroll-gated */}
      <div className="doctor-msg-bg">
        <span className="dm-orb dm-orb-blue"></span>
        <span className="dm-orb dm-orb-cyan"></span>
        <span className="dm-grid"></span>
        <span className="dm-particle"></span>
        <span className="dm-particle"></span>
        <span className="dm-particle"></span>
      </div>

      <div className="doctor-msg-container">
        {/* Left — Doctor photo */}
        <div className="doctor-msg-photo-col">
          <motion.div
            className="doctor-msg-photo-frame"
            variants={photoVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            whileHover={{
              rotateY: 6,
              rotateX: 2,
              y: -6,
              transition: { type: "spring", stiffness: 200, damping: 14 },
            }}
            animate={{ y: [0, -10, 0] }}
            transition={{
              y: {
                duration: 5.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1.2,
              },
            }}
          >
            <img
              src={doctorPhoto}
              alt="Dr. — Kale Hospital"
              className="doctor-msg-photo"
            />
            <span className="doctor-msg-photo-shine"></span>
          </motion.div>

          <motion.div
            className="doctor-msg-photo-glow"
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{
              opacity: [0.7, 1, 0.7],
              scale: [1, 1.12, 1],
            }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{
              opacity: { duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.4 },
              scale: { duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.4 },
            }}
          ></motion.div>
        </div>

        {/* Right — Message */}
        <motion.div
          className="doctor-msg-text-col"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.span
            className="doctor-msg-quote"
            variants={itemVariants}
            aria-hidden="true"
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          >
            <svg viewBox="0 0 24 24" width="34" height="34" fill="none">
              <path
                d="M7.5 6C4.5 8 3 11 3 14.2c0 2.9 1.8 4.8 4.2 4.8 2 0 3.5-1.5 3.5-3.5 0-1.8-1.3-3.2-3-3.4.4-2.2 2.1-4.2 4.3-5.4L7.5 6zm10 0C14.5 8 13 11 13 14.2c0 2.9 1.8 4.8 4.2 4.8 2 0 3.5-1.5 3.5-3.5 0-1.8-1.3-3.2-3-3.4.4-2.2 2.1-4.2 4.3-5.4L17.5 6z"
                fill="currentColor"
              />
            </svg>
          </motion.span>

          <motion.span className="doctor-msg-tag" variants={itemVariants}>
            A Message From Your Doctor
            <span className="doctor-msg-tag-shine"></span>
          </motion.span>

          <motion.h2 className="doctor-msg-heading" variants={itemVariants}>
            Your recovery matters to us, <br /> not just your recovery&nbsp;time.
            <motion.span
              className="doctor-msg-underline"
              variants={underlineVariants}
            ></motion.span>
          </motion.h2>

          <motion.p className="doctor-msg-body" variants={itemVariants}>
            Every patient who walks through our doors carries a story of pain,
            worry, and hope. We understand how overwhelming a neurological
            diagnosis can feel — for you and for your family. Our promise is
            simple: to listen first, explain clearly, and walk with you at
            every step of your treatment, with the same care we would want
            for our own loved ones.
          </motion.p>

          <motion.div className="doctor-msg-signature" variants={itemVariants}>
            <span className="doctor-msg-name">Dr. Shivkumar Kale</span>
            <span className="doctor-msg-designation">
              Neurotherephy, Kale Hospital
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}