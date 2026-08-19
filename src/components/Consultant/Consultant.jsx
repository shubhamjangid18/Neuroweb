import { useState, useEffect, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./Consultant.css";
import {
  Building2,
  Clock,
  CalendarDays,
  MapPin,
  Stethoscope,
  X,
  Phone,
  Navigation,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

const doctorName = "Dr. Shivkumar Kale";
const doctorInitials = "SK";

const consultantSchedule = [
  {
    hospital: "Apollo Hospital",
    shortAddress: "Sector 5, City",
    fullAddress: "123 Apollo Hospital Road, Sector 5, City - 400001",
    shift: "Morning Consultation",
    timing: "9:00 AM – 1:00 PM",
    days: "Mon – Wed",
    phone: "+91 98765 43210",
    description: `${doctorName} consults every morning at Apollo Hospital, one of the leading multi-specialty hospitals known for advanced neurology care and diagnostics.`,
    highlights: [
      "OPD consultation available",
      "Prior appointment recommended",
      "Free follow-up within 7 days",
      "Emergency cases seen on priority",
    ],
  },
  {
    hospital: "Ruby Hospital",
    shortAddress: "Park Street, City",
    fullAddress: "45 Ruby Hospital Avenue, Park Street, City - 400002",
    shift: "Evening Consultation",
    timing: "4:00 PM – 8:00 PM",
    days: "Thu – Sat",
    phone: "+91 91234 56789",
    description: `${doctorName} is available every evening at Ruby Hospital, offering specialised neuro consultation and treatment for patients across the city.`,
    highlights: [
      "Evening OPD slots available",
      "Walk-in patients welcome",
      "On-site diagnostic support",
      "Dedicated patient care desk",
    ],
  },
];

const mapLinkFor = (address) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

const parseTimeToMinutes = (str) => {
  const m = str.match(/(\d{1,2}):(\d{2})\s*(AM|PM)/i);
  if (!m) return null;
  let [, hh, mm, ap] = m;
  hh = parseInt(hh, 10);
  mm = parseInt(mm, 10);
  if (/PM/i.test(ap) && hh !== 12) hh += 12;
  if (/AM/i.test(ap) && hh === 12) hh = 0;
  return hh * 60 + mm;
};

const getStatus = (item, now) => {
  const [startStr, endStr] = item.timing.split("–").map((s) => s.trim());
  const start = parseTimeToMinutes(startStr);
  const end = parseTimeToMinutes(endStr);
  const day = now.getDay();
  const isOperatingDay = day !== 0;
  const nowMinutes = now.getHours() * 60 + now.getMinutes();
  const open =
    isOperatingDay && start !== null && end !== null && nowMinutes >= start && nowMinutes < end;
  return {
    open,
    label: open ? "Open now" : !isOperatingDay ? "Closed today" : `Opens ${startStr}`,
  };
};

// ---------- Framer Motion variants ----------

const headerContainerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
};

const headerItemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 90, damping: 16 },
  },
};

const gridContainerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15, delayChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 32, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 85, damping: 15 },
  },
};

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.2 } },
  exit: { opacity: 0, transition: { duration: 0.18 } },
};

const modalVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 220, damping: 22 },
  },
  exit: {
    opacity: 0,
    y: 18,
    scale: 0.97,
    transition: { duration: 0.2, ease: "easeIn" },
  },
};

const highlightsContainerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.15 } },
};

const highlightItemVariants = {
  hidden: { opacity: 0, x: -12 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { type: "spring", stiffness: 200, damping: 18 },
  },
};

const neuralNodePositions = [
  [80, 90], [240, 180], [180, 320], [420, 140],
  [560, 260], [760, 200], [960, 320], [1120, 240],
  [1040, 460], [340, 440], [560, 460],
];

const neuralLines = [
  [80, 90, 240, 180],
  [240, 180, 180, 320],
  [240, 180, 420, 140],
  [420, 140, 560, 260],
  [560, 260, 760, 200],
  [760, 200, 960, 320],
  [960, 320, 1120, 240],
  [960, 320, 1040, 460],
  [180, 320, 340, 440],
  [340, 440, 560, 460],
  [560, 460, 760, 200],
];

const Consultant = () => {
  const [selectedHospital, setSelectedHospital] = useState(null);
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(id);
  }, []);

  const statuses = useMemo(
    () => consultantSchedule.map((item) => getStatus(item, now)),
    [now]
  );

  const close = useCallback(() => setSelectedHospital(null), []);

  useEffect(() => {
    if (!selectedHospital) return;
    const onKeyDown = (e) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [selectedHospital, close]);

  const selectedStatus =
    selectedHospital &&
    statuses[consultantSchedule.findIndex((i) => i.hospital === selectedHospital.hospital)];

  return (
    <section className="consultant-section" id="consultant">
      <div className="consultant-bg-glow consultant-bg-glow-1" />
      <div className="consultant-bg-glow consultant-bg-glow-2" />

      <svg
        className="consultant-neural"
        viewBox="0 0 1200 600"
        aria-hidden="true"
        preserveAspectRatio="xMidYMid slice"
      >
        <g className="consultant-neural-lines">
          {neuralLines.map(([x1, y1, x2, y2], i) => (
            <motion.line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1.1, delay: 0.15 + i * 0.06, ease: "easeInOut" }}
            />
          ))}
        </g>
        <g className="consultant-neural-nodes">
          {neuralNodePositions.map(([cx, cy], i) => (
            <motion.circle
              key={i}
              cx={cx}
              cy={cy}
              r={i % 3 === 0 ? 3.4 : 2.2}
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                type: "spring",
                stiffness: 260,
                damping: 16,
                delay: 0.3 + i * 0.05,
              }}
            />
          ))}
        </g>
      </svg>

      <motion.div
        className="consultant-header"
        variants={headerContainerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.4 }}
      >
        <motion.span className="consultant-badge" variants={headerItemVariants}>
          <Stethoscope size={15} />
          Consultation Directory
        </motion.span>
        <motion.h2 variants={headerItemVariants}>
          Where &amp; When the Doctor Is Available
        </motion.h2>
        <motion.span
          className="consultant-title-glow"
          aria-hidden="true"
          style={{ transformOrigin: "center" }}
          variants={{
            hidden: { scaleX: 0 },
            visible: {
              scaleX: 1,
              transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
            },
          }}
        />
        <motion.p variants={headerItemVariants}>
          Two hospitals, two time slots — find what suits you
        </motion.p>
      </motion.div>

      <motion.div
        className="consultant-grid"
        variants={gridContainerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        {consultantSchedule.map((item, i) => (
          <motion.article
            className="consultant-card"
            key={item.hospital}
            variants={cardVariants}
            whileHover={{
              y: -8,
              scale: 1.015,
              transition: { type: "spring", stiffness: 260, damping: 18 },
            }}
            whileTap={{ scale: 0.985 }}
            onClick={() => setSelectedHospital(item)}
            onKeyDown={(e) =>
              (e.key === "Enter" || e.key === " ") &&
              (e.preventDefault(), setSelectedHospital(item))
            }
            role="button"
            tabIndex={0}
            aria-haspopup="dialog"
          >
            <span className="consultant-pin" aria-hidden="true">
              <Building2 size={16} />
            </span>

            <div className="consultant-card-top">
              <span className="consultant-shift-tag">{item.shift}</span>
              <span
                className={`consultant-status ${
                  statuses[i].open ? "is-open" : "is-closed"
                }`}
              >
                <span className="consultant-status-dot" />
                {statuses[i].label}
              </span>
            </div>

            <h3>{item.hospital}</h3>

            <div className="consultant-card-rows">
              <div className="consultant-row">
                <span className="consultant-row-label">Timing</span>
                <span className="consultant-row-value">{item.timing}</span>
              </div>
              <div className="consultant-row">
                <span className="consultant-row-label">Days</span>
                <span className="consultant-row-value">{item.days}</span>
              </div>
              <div className="consultant-row">
                <span className="consultant-row-label">Location</span>
                <span className="consultant-row-value">{item.shortAddress}</span>
              </div>
            </div>

            <span className="consultant-view-more">
              View full details <ArrowRight size={14} />
            </span>
          </motion.article>
        ))}
      </motion.div>

      <AnimatePresence>
        {selectedHospital && (
          <motion.div
            className="consultant-modal-overlay"
            onClick={close}
            role="presentation"
            variants={overlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <motion.div
              className="consultant-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="consultant-modal-title"
              onClick={(e) => e.stopPropagation()}
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <button
                className="consultant-modal-close"
                onClick={close}
                aria-label="Close"
              >
                <X size={18} />
              </button>

              <div className="consultant-modal-head">
                <span className="consultant-avatar" aria-hidden="true">
                  {doctorInitials}
                </span>
                <div>
                  <span className="consultant-shift-tag">{selectedHospital.shift}</span>
                  <span
                    className={`consultant-status ${
                      selectedStatus?.open ? "is-open" : "is-closed"
                    }`}
                  >
                    <span className="consultant-status-dot" />
                    {selectedStatus?.label}
                  </span>
                </div>
              </div>

              <h3 id="consultant-modal-title" className="consultant-modal-title">
                {selectedHospital.hospital}
              </h3>

              <p className="consultant-modal-description">
                {selectedHospital.description}
              </p>

              <div className="consultant-modal-rows">
                <div className="consultant-row">
                  <span className="consultant-row-left">
                    <Clock size={16} className="consultant-row-icon" />
                    <span className="consultant-row-label">Timing</span>
                  </span>
                  <span className="consultant-row-value">{selectedHospital.timing}</span>
                </div>
                <div className="consultant-row">
                  <span className="consultant-row-left">
                    <CalendarDays size={16} className="consultant-row-icon" />
                    <span className="consultant-row-label">Days</span>
                  </span>
                  <span className="consultant-row-value">{selectedHospital.days}</span>
                </div>
                <div className="consultant-row">
                  <span className="consultant-row-left">
                    <MapPin size={16} className="consultant-row-icon" />
                    <span className="consultant-row-label">Address</span>
                  </span>
                  <span className="consultant-row-value">{selectedHospital.fullAddress}</span>
                </div>
                <div className="consultant-row">
                  <span className="consultant-row-left">
                    <Phone size={16} className="consultant-row-icon" />
                    <span className="consultant-row-label">Contact</span>
                  </span>
                  <span className="consultant-row-value">{selectedHospital.phone}</span>
                </div>
              </div>

              <motion.div
                className="consultant-modal-highlights"
                variants={highlightsContainerVariants}
                initial="hidden"
                animate="visible"
              >
                {selectedHospital.highlights.map((point) => (
                  <motion.div
                    className="consultant-modal-highlight-item"
                    key={point}
                    variants={highlightItemVariants}
                  >
                    <CheckCircle2 size={15} className="consultant-highlight-icon" />
                    <span>{point}</span>
                  </motion.div>
                ))}
              </motion.div>

              <div className="consultant-modal-actions">
                <a
                  href={mapLinkFor(selectedHospital.fullAddress)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="consultant-modal-btn consultant-modal-btn-outline"
                >
                  <Navigation size={16} />
                  Get Directions
                </a>
                <a
                  href={`tel:${selectedHospital.phone}`}
                  className="consultant-modal-btn consultant-modal-btn-filled"
                >
                  <Phone size={16} />
                  Call Now
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Consultant;