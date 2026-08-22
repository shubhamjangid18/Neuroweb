// import { useEffect, useState, useRef, useMemo } from 'react';
// import './Loader.css';

// /**
//  * Full-screen premium loading overlay for a neurology brand.
//  * Mount ONCE at the top of App.jsx, outside/around routes:
//  *
//  *   function App() {
//  *     return (
//  *       <>
//  *         <Loader />
//  *         <Header />
//  *         <YourRoutes />
//  *         <Footer />
//  *       </>
//  *     );
//  *   }
//  *
//  * Waits for the real "load" event + a minimum display time, drives a
//  * genuine eased progress readout with cycling clinical status copy,
//  * then exits through a camera-iris close rather than a plain fade.
//  */

// const MIN_VISIBLE_MS = 2600;
// const EXIT_MS = 950;

// const STATUS_STEPS = [
//   'INITIALIZING NEURAL INTERFACE',
//   'MAPPING SYNAPTIC PATHWAYS',
//   'CALIBRATING SIGNAL ARRAY',
//   'SYNCING CORTICAL DATA',
//   'FINALIZING CONNECTION',
// ];

// const BRAIN_PATH =
//   'M110 14c-15 0-27 7-34 17-13-2-25 6-28 18-9 3-15 12-15 22 0 8 4 15 10 19-3 5-4 11-2 17 3 10 13 16 23 15 3 9 12 15 22 15h4c3 8 11 13 20 13s17-5 20-13h4c10 0 19-6 22-15 10 1 20-5 23-15 2-6 1-12-2-17 6-4 10-11 10-19 0-10-6-19-15-22-3-12-15-20-28-18-7-10-19-17-34-17z';

// // A constellation of synapse nodes scattered across the brain silhouette,
// // connected into a mesh that fires in sequence — the loader's signature.
// const NODES = [
//   { x: 70, y: 66 }, { x: 140, y: 60 }, { x: 90, y: 112 }, { x: 146, y: 118 },
//   { x: 112, y: 150 }, { x: 66, y: 100 }, { x: 100, y: 40 }, { x: 130, y: 90 },
//   { x: 78, y: 140 }, { x: 150, y: 70 }, { x: 60, y: 130 }, { x: 118, y: 170 },
//   { x: 95, y: 75 }, { x: 158, y: 100 },
// ];

// const EDGES = [
//   [0, 12], [12, 6], [6, 1], [1, 9], [9, 13], [13, 7], [7, 2], [2, 12],
//   [2, 5], [5, 10], [10, 0], [7, 3], [3, 13], [3, 4], [4, 11], [11, 8],
//   [8, 2], [8, 10], [9, 7], [1, 7], [4, 8], [12, 2],
// ];

// // A hand-tuned EEG-style waveform, tiled twice so it can scroll
// // seamlessly like a real monitor strip.
// const EEG_PATH =
//   'M0 30 L18 30 L24 12 L30 48 L36 8 L42 30 L60 30 L66 22 L72 30 L90 30 L96 30 L102 14 L108 46 L114 6 L120 30 L138 30 L144 24 L150 30 L168 30 L174 30 L180 12 L186 48 L192 8 L198 30 L216 30 L222 22 L228 30 L246 30 L252 30 L258 14 L264 46 L270 6 L276 30 L294 30 L300 24 L306 30 L320 30';

// export default function Loader() {
//   const [phase, setPhase] = useState('visible'); // visible -> leaving -> gone
//   const [progress, setProgress] = useState(0);
//   const startedAt = useRef(Date.now());
//   const rafRef = useRef(null);
//   const doneRef = useRef(false);

//   const statusIndex = Math.min(
//     STATUS_STEPS.length - 1,
//     Math.floor((progress / 100) * STATUS_STEPS.length)
//   );

//   const edgeData = useMemo(
//     () =>
//       EDGES.map(([a, b], i) => {
//         const n1 = NODES[a];
//         const n2 = NODES[b];
//         const len = Math.hypot(n2.x - n1.x, n2.y - n1.y);
//         return { n1, n2, len, delay: (i % 8) * 0.18 + 1.4 };
//       }),
//     []
//   );

//   useEffect(() => {
//     const tick = () => {
//       const elapsed = Date.now() - startedAt.current;
//       const t = Math.min(elapsed / MIN_VISIBLE_MS, 1);
//       const eased = 1 - Math.pow(1 - t, 4);
//       const capped = doneRef.current ? eased : Math.min(eased, 0.96);
//       setProgress(Math.round(capped * 100));

//       if (!doneRef.current || t < 1) {
//         rafRef.current = requestAnimationFrame(tick);
//       } else {
//         setProgress(100);
//       }
//     };
//     rafRef.current = requestAnimationFrame(tick);
//     return () => cancelAnimationFrame(rafRef.current);
//   }, []);

//   useEffect(() => {
//     let exitTimer;

//     const finishLoading = () => {
//       doneRef.current = true;
//       const elapsed = Date.now() - startedAt.current;
//       const remaining = Math.max(MIN_VISIBLE_MS - elapsed, 0);
//       exitTimer = setTimeout(() => {
//         setProgress(100);
//         setTimeout(() => {
//           setPhase('leaving');
//           setTimeout(() => setPhase('gone'), EXIT_MS);
//         }, 260);
//       }, remaining);
//     };

//     if (document.readyState === 'complete') {
//       finishLoading();
//     } else {
//       window.addEventListener('load', finishLoading);
//     }

//     return () => {
//       window.removeEventListener('load', finishLoading);
//       clearTimeout(exitTimer);
//     };
//   }, []);

//   useEffect(() => {
//     if (phase === 'gone') return;
//     const prevOverflow = document.body.style.overflow;
//     document.body.style.overflow = 'hidden';
//     return () => {
//       document.body.style.overflow = prevOverflow;
//     };
//   }, [phase]);

//   if (phase === 'gone') return null;

//   return (
//     <div
//       className={`loader ${phase === 'leaving' ? 'loader-leaving' : ''}`}
//       role="status"
//       aria-live="polite"
//       aria-label="Loading NeuroPrecision"
//     >
//       <div className="loader-mesh" aria-hidden="true">
//         <span className="loader-orb loader-orb-a"></span>
//         <span className="loader-orb loader-orb-b"></span>
//         <span className="loader-orb loader-orb-c"></span>
//       </div>
//       <div className="loader-noise" aria-hidden="true"></div>
//       <div className="loader-grid" aria-hidden="true"></div>
//       <div className="loader-scanbeam" aria-hidden="true"></div>
//       <div className="loader-vignette" aria-hidden="true"></div>

//       <div className="loader-particles" aria-hidden="true">
//         {Array.from({ length: 16 }).map((_, i) => (
//           <span
//             key={i}
//             className="loader-particle"
//             style={{
//               '--x': `${(i * 31) % 100}%`,
//               '--delay': `${(i * 0.41) % 5}s`,
//               '--dur': `${7 + (i % 6)}s`,
//               '--size': `${1.4 + (i % 3)}px`,
//             }}
//           />
//         ))}
//       </div>

//       <div className="loader-stage">
//         <div className="loader-brain-wrap">
//           <span className="loader-brain-halo" aria-hidden="true"></span>
//           <span className="loader-brain-rings" aria-hidden="true">
//             <span></span>
//             <span></span>
//             <span></span>
//           </span>

//           <svg
//             className="loader-brain"
//             viewBox="0 0 220 200"
//             fill="none"
//             xmlns="http://www.w3.org/2000/svg"
//             aria-hidden="true"
//           >
//             <defs>
//               <linearGradient id="loaderBrainStroke" x1="0%" y1="0%" x2="100%" y2="100%">
//                 <stop offset="0%" stopColor="#c9b8ff" />
//                 <stop offset="45%" stopColor="#8f6bff" />
//                 <stop offset="100%" stopColor="#2fd8c9" />
//               </linearGradient>

//               <radialGradient id="loaderBrainFillGrad" cx="35%" cy="30%" r="75%">
//                 <stop offset="0%" stopColor="rgba(143,107,255,0.16)" />
//                 <stop offset="100%" stopColor="rgba(47,216,201,0.02)" />
//               </radialGradient>

//               <linearGradient id="loaderEdgeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
//                 <stop offset="0%" stopColor="#8f6bff" />
//                 <stop offset="100%" stopColor="#2fd8c9" />
//               </linearGradient>

//               <filter id="loaderSoftBlur" x="-60%" y="-60%" width="220%" height="220%">
//                 <feGaussianBlur stdDeviation="6" />
//               </filter>

//               <filter id="loaderNodeGlow" x="-200%" y="-200%" width="500%" height="500%">
//                 <feGaussianBlur stdDeviation="2.2" />
//               </filter>
//             </defs>

//             {/* Faint containment silhouette — keeps the brand recognizable
//                 as a brain while the network reads as the active signal */}
//             <path className="loader-brain-shadow" filter="url(#loaderSoftBlur)" d={BRAIN_PATH} />
//             <path className="loader-brain-fill" d={BRAIN_PATH} />
//             <path className="loader-brain-outline" stroke="url(#loaderBrainStroke)" d={BRAIN_PATH} />

//             {/* Synapse mesh — edges draw in and fire in sequence, nodes
//                 flash on "activation" like a live signal propagating */}
//             <g className="loader-edges">
//               {edgeData.map((e, i) => (
//                 <line
//                   key={i}
//                   className="loader-edge"
//                   x1={e.n1.x}
//                   y1={e.n1.y}
//                   x2={e.n2.x}
//                   y2={e.n2.y}
//                   stroke="url(#loaderEdgeGrad)"
//                   style={{
//                     '--len': e.len,
//                     strokeDasharray: e.len,
//                     strokeDashoffset: e.len,
//                     animationDelay: `${e.delay}s`,
//                   }}
//                 />
//               ))}
//             </g>

//             <g className="loader-nodes">
//               {NODES.map((n, i) => (
//                 <g
//                   key={i}
//                   className="loader-node"
//                   style={{ animationDelay: `${1.55 + (i % 7) * 0.16}s` }}
//                 >
//                   <circle className="loader-node-ring" cx={n.x} cy={n.y} r="4.5" />
//                   <circle
//                     className="loader-node-dot"
//                     cx={n.x}
//                     cy={n.y}
//                     r="2.6"
//                     filter="url(#loaderNodeGlow)"
//                   />
//                 </g>
//               ))}
//             </g>
//           </svg>
//         </div>

//         <div className="loader-word">
//           <span className="loader-word-main">
//             {'NeuroPrecision'.split('').map((ch, i) => (
//               <span
//                 key={i}
//                 className="loader-word-char"
//                 style={{ animationDelay: `${0.85 + i * 0.035}s` }}
//               >
//                 {ch}
//               </span>
//             ))}
//           </span>
//           <span className="loader-word-sub">Preparing your care experience</span>
//         </div>

//         <div className="loader-eeg" aria-hidden="true">
//           <svg className="loader-eeg-track" viewBox="0 0 320 60" preserveAspectRatio="none">
//             <path className="loader-eeg-path loader-eeg-path-a" d={EEG_PATH} />
//             <path
//               className="loader-eeg-path loader-eeg-path-b"
//               d={EEG_PATH}
//               transform="translate(320 0)"
//             />
//           </svg>
//           <span className="loader-eeg-dot"></span>
//         </div>

//         <div className="loader-readout">
//           <div className="loader-bar">
//             <span className="loader-bar-fill" style={{ transform: `scaleX(${progress / 100})` }}></span>
//             <span className="loader-bar-glint" style={{ left: `${progress}%` }}></span>
//           </div>
//           <div className="loader-readout-row">
//             <span className="loader-status-text" key={statusIndex}>
//               {STATUS_STEPS[statusIndex]}
//             </span>
//             <span className="loader-progress-num">{progress}%</span>
//           </div>
//         </div>
//       </div>

//       {phase === 'leaving' && <div className="loader-iris" aria-hidden="true"></div>}
//     </div>
//   );
// }