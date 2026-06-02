"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { FadeIn, RevealText } from "./AnimationUtils";
import ScrollIndicator from "./ScrollIndicator";

interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  tech: string[];
  color: string;
  gradient: string;
  metrics: { label: string; value: string }[];
}

const projects: Project[] = [
  {
    id: 1,
    title: "Deepfake Detection System",
    category: "AI / Computer Vision / Deep Learning",
    description:
      "A high-fidelity neural analysis pipeline developed to identify manipulated media content. Leveraging convolutional architectures and spatial-temporal analysis, the system detects artificial face swaps, synthetic speech cloning, and frame-level manipulations in real-time.",
    tech: ["Python", "TensorFlow", "OpenCV", "FastAPI", "React"],
    color: "#ef4444", // Neon Red for scanning alert
    gradient: "from-red-600/10 via-transparent to-red-600/2",
    metrics: [
      { label: "Scan Accuracy", value: "97.3%" },
      { label: "Processing Speed", value: "<120ms" },
      { label: "Detection Models", value: "3 Ensemble" },
    ],
  },
  {
    id: 2,
    title: "Food Quality Verification",
    category: "Computer Vision / Automated Quality Control",
    description:
      "An automated freshness verification engine designed for delivery platforms. The system deploys real-time object detection models to analyze visual degradation markers in food items, automatically flagging stale produce and optimizing supplier inventories.",
    tech: ["PyTorch", "YOLOv8", "Next.js", "Node.js", "MongoDB"],
    color: "#10b981", // Emerald Green for fresh indicator
    gradient: "from-emerald-600/10 via-transparent to-emerald-600/2",
    metrics: [
      { label: "Verification Delay", value: "<45ms" },
      { label: "Model Recall", value: "94.2%" },
      { label: "Precision Rate", value: "96.1%" },
    ],
  },
  {
    id: 3,
    title: "Accident Tracking & Prediction",
    category: "Predictive Analytics / Geospatial Modeling",
    description:
      "A geospatial predictive engine that processes historical accident registries and real-time environment variables. The models identify high-risk traffic zones, compute hourly hazard indexes, and provide city controllers with preemptive resource-allocation recommendations.",
    tech: ["Python", "Scikit-learn", "PostgreSQL", "React", "Leaflet"],
    color: "#3b82f6", // Electric Blue for intelligence
    gradient: "from-blue-600/10 via-transparent to-blue-600/2",
    metrics: [
      { label: "Processed Coordinates", value: "100K+" },
      { label: "Hazard Accuracy", value: "89.4%" },
      { label: "Prediction Window", value: "Real-time" },
    ],
  },
];

// Interactive 3D Card tilt wrapper
function DeviceFrame({ children, color }: { children: React.ReactNode; color: string }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-200, 200], [10, -10]), { stiffness: 200, damping: 25 });
  const rotateY = useSpring(useTransform(mouseX, [-200, 200], [-10, 10]), { stiffness: 200, damping: 25 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set(e.clientX - rect.left - rect.width / 2);
    mouseY.set(e.clientY - rect.top - rect.height / 2);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setHovered(false);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d", perspective: 1200 }}
      className="relative w-full h-[360px] sm:h-[420px] rounded-3xl glass border border-white/8 overflow-hidden bg-black/40 flex items-center justify-center p-6"
    >
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-500"
        style={{
          background: hovered
            ? `radial-gradient(circle at 50% 50%, ${color}12 0%, transparent 70%)`
            : "none",
          border: hovered ? `1px solid ${color}30` : "1px solid rgba(255,255,255,0.08)",
          boxShadow: hovered ? `0 20px 60px ${color}15, inset 0 0 30px ${color}05` : "none",
          borderRadius: "24px",
        }}
      />
      <div className="relative w-full h-full" style={{ transform: "translateZ(30px)" }}>
        {children}
      </div>
    </motion.div>
  );
}

export default function ProjectsSection() {
  return (
    <section id="projects" className="relative py-48 overflow-hidden">
      {/* Background Lights */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-[20%] left-[-10%] w-[600px] h-[600px] bg-red-950/10 rounded-full blur-[140px]" />
        <div className="absolute top-[50%] right-[-10%] w-[500px] h-[500px] bg-emerald-950/10 rounded-full blur-[140px]" />
        <div className="absolute bottom-[10%] left-[20%] w-[600px] h-[600px] bg-blue-950/10 rounded-full blur-[140px]" />
      </div>

      <motion.div
        initial={{ opacity: 0.7, filter: "blur(6px)", scale: 0.97 }}
        whileInView={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
        viewport={{ once: false, margin: "-120px" }}
        transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
        className="section-container relative z-10"
      >
        {/* Header */}
        <div className="text-center mb-36 max-w-2xl mx-auto">
          <RevealText>
            <h2 className="text-display font-display font-black text-white">
              Cinematic <span className="gradient-text">Showcases</span>
            </h2>
          </RevealText>
          <FadeIn delay={0.2}>
            <p className="mt-6 text-white/40 text-lg">
              Interactive demonstrations of real-world systems spanning computer vision, neural media analysis, and geolocational hazard predictors.
            </p>
          </FadeIn>
        </div>

        {/* Large Alternating Full-Width Showcase Rows */}
        <div className="space-y-48">

          {/* PROJECT 1: Deepfake Detection (Left text / Right visual) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-6 flex flex-col justify-center order-2 lg:order-1">
              <FadeIn>
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-xs font-mono px-3 py-1 rounded-full bg-red-500/8 border border-red-500/20 text-red-400">
                    AI / Neural Media
                  </span>
                  <span className="text-xs text-white/30 font-mono">01</span>
                </div>
                <h3 className="text-3xl md:text-4xl font-display font-black text-white mb-6 leading-tight">
                  Deepfake Detection System
                </h3>
                <p className="text-white/50 text-base leading-relaxed mb-8 font-light">
                  A high-end platform built to counter malicious synthetic edits. Deploys convolutional ensembled neural models to identify micro-discrepancies in facial structures, voice cloning frequencies, and optical flow inconsistencies. 
                </p>

                {/* Metrics Blocks */}
                <div className="grid grid-cols-3 gap-4 mb-8">
                  {projects[0].metrics.map((m) => (
                    <div key={m.label} className="p-4 rounded-2xl glass border border-white/5">
                      <div className="text-xl sm:text-2xl font-black font-display text-red-500">{m.value}</div>
                      <div className="text-[10px] text-white/40 font-mono tracking-wider uppercase mt-1">{m.label}</div>
                    </div>
                  ))}
                </div>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2.5">
                  {projects[0].tech.map((t) => (
                    <span key={t} className="text-xs font-mono px-3 py-1.5 rounded-xl bg-white/4 border border-white/6 text-white/70">
                      {t}
                    </span>
                  ))}
                </div>
              </FadeIn>
            </div>

            {/* VISUAL DEVICE: AI Scan screen */}
            <div className="lg:col-span-6 order-1 lg:order-2">
              <FadeIn delay={0.2}>
                <DeviceFrame color="#ef4444">
                  <div className="w-full h-full relative rounded-2xl overflow-hidden bg-black/60 border border-white/5 flex flex-col justify-between p-4">
                    
                    {/* Viewfinder elements */}
                    <div className="absolute top-4 left-4 w-4 h-4 border-t border-l border-red-500/60" />
                    <div className="absolute top-4 right-4 w-4 h-4 border-t border-r border-red-500/60" />
                    <div className="absolute bottom-4 left-4 w-4 h-4 border-b border-l border-red-500/60" />
                    <div className="absolute bottom-4 right-4 w-4 h-4 border-b border-r border-red-500/60" />

                    {/* Laser Scanner Sweep Line */}
                    <motion.div
                      className="absolute left-0 right-0 h-[2px] bg-red-500 shadow-[0_0_15px_#ef4444] z-10"
                      animate={{ top: ["5%", "95%", "5%"] }}
                      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    />

                    {/* Top Device Header */}
                    <div className="flex justify-between items-center text-[10px] font-mono text-red-500/80">
                      <span className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
                        LIVE DIAGNOSTIC CHUNKS
                      </span>
                      <span>FPS: 60.00</span>
                    </div>

                    {/* Cyber Face Mockup Overlay */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-40">
                      <svg width="180" height="200" viewBox="0 0 100 100" fill="none" className="text-red-500/80">
                        {/* Styled Face Grid */}
                        <path d="M50 15 C30 15 25 35 25 50 C25 70 35 85 50 85 C65 85 75 70 75 50 C75 35 70 15 50 15 Z" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 3" />
                        <line x1="25" y1="50" x2="75" y2="50" stroke="currentColor" strokeWidth="0.5" />
                        <line x1="50" y1="15" x2="50" y2="85" stroke="currentColor" strokeWidth="0.5" />
                        <circle cx="50" cy="50" r="30" stroke="currentColor" strokeWidth="0.5" />
                        {/* Bounding box mockups */}
                        <rect x="33" y="38" width="10" height="8" stroke="currentColor" strokeWidth="0.8" />
                        <rect x="57" y="38" width="10" height="8" stroke="currentColor" strokeWidth="0.8" />
                        <rect x="42" y="62" width="16" height="8" stroke="currentColor" strokeWidth="0.8" />
                      </svg>
                    </div>

                    {/* Bounding overlay boxes */}
                    <div className="absolute top-[38%] left-[28%] border border-red-500/40 px-1 py-0.5 rounded text-[7px] font-mono bg-red-500/10 text-red-400">
                      EYE: ORIGINAL [98.2%]
                    </div>
                    <div className="absolute top-[38%] left-[58%] border border-red-500/40 px-1 py-0.5 rounded text-[7px] font-mono bg-red-500/10 text-red-400">
                      EYE: ORIGINAL [97.9%]
                    </div>
                    <div className="absolute top-[60%] left-[40%] border border-red-500/80 px-1.5 py-0.5 rounded text-[7px] font-mono bg-red-500/20 text-red-400 animate-pulse">
                      MOUTH: SYNTHETIC [97.5%]
                    </div>

                    {/* Bottom Console Logging */}
                    <div className="relative z-10 bg-black/85 p-3 rounded-lg border border-red-500/15 font-mono text-[9px] text-red-500/80">
                      <div>&gt; MODEL: RESNET-LSTM ENSEMBLE ACTIVE</div>
                      <div>&gt; DETECTING OPTICAL FLOW COHERENCE...</div>
                      <div className="text-red-400 font-bold">&gt; WARNING: SYNTHETIC FACE MARKERS IDENTIFIED (97.5%)</div>
                    </div>

                  </div>
                </DeviceFrame>
              </FadeIn>
            </div>
          </div>


          {/* PROJECT 2: Food Quality Detection (Right text / Left visual) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* VISUAL DEVICE: Computer Vision Camera Viewfinder */}
            <div className="lg:col-span-6 order-1">
              <FadeIn delay={0.2}>
                <DeviceFrame color="#10b981">
                  <div className="w-full h-full relative rounded-2xl overflow-hidden bg-black/60 border border-white/5 flex flex-col justify-between p-4">
                    
                    {/* Viewfinder ticks */}
                    <div className="absolute top-4 left-4 w-4 h-4 border-t border-l border-emerald-500/60" />
                    <div className="absolute top-4 right-4 w-4 h-4 border-t border-r border-emerald-500/60" />
                    <div className="absolute bottom-4 left-4 w-4 h-4 border-b border-l border-emerald-500/60" />
                    <div className="absolute bottom-4 right-4 w-4 h-4 border-b border-r border-emerald-500/60" />

                    {/* Crosshair Center */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-45">
                      <div className="w-6 h-[1px] bg-emerald-500" />
                      <div className="h-6 w-[1px] bg-emerald-500" />
                      <circle cx="50%" cy="50%" r="6" className="stroke-emerald-500 fill-none" strokeWidth="1" />
                    </div>

                    {/* Top Device Header */}
                    <div className="flex justify-between items-center text-[10px] font-mono text-emerald-500/80">
                      <span className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                        REC ACTIVE [สด]
                      </span>
                      <span>AUTO-FOCUS ON</span>
                    </div>

                    {/* Stylized Fruit icons inside bounding boxes */}
                    <div className="absolute inset-0 flex items-center justify-around px-8 pointer-events-none">
                      
                      {/* Apple bounding box */}
                      <div className="border-2 border-emerald-500 bg-emerald-500/5 rounded-2xl p-4 flex flex-col items-center gap-1.5 relative w-24 h-24 mt-4">
                        <span className="text-3xl animate-bounce">🍎</span>
                        <span className="absolute -top-3.5 left-2 bg-emerald-500 text-black text-[8px] font-mono px-1 py-0.5 rounded font-black">
                          fresh_apple 98%
                        </span>
                      </div>

                      {/* Stale item bounding box */}
                      <div className="border-2 border-orange-500 bg-orange-500/5 rounded-2xl p-4 flex flex-col items-center gap-1.5 relative w-24 h-24 -mt-6">
                        <span className="text-3xl grayscale opacity-75">🍌</span>
                        <span className="absolute -top-3.5 left-2 bg-orange-500 text-black text-[8px] font-mono px-1 py-0.5 rounded font-black">
                          stale_banana 24%
                        </span>
                      </div>

                    </div>

                    {/* Bottom Console Logging */}
                    <div className="relative z-10 bg-black/85 p-3 rounded-lg border border-emerald-500/15 font-mono text-[9px] text-emerald-500/80">
                      <div>&gt; MODEL: YOLOv8_MEDIUM DETECTOR ONLINE</div>
                      <div>&gt; RESOLUTION: 640x640 PIXELS</div>
                      <div>&gt; QUALITY INFERENCE INDEX: FRESH APPLE [OK] | BANANA [ALERT]</div>
                    </div>

                  </div>
                </DeviceFrame>
              </FadeIn>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center order-2">
              <FadeIn>
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-xs font-mono px-3 py-1 rounded-full bg-emerald-500/8 border border-emerald-500/20 text-emerald-400">
                    Vision AI / Quality Control
                  </span>
                  <span className="text-xs text-white/30 font-mono">02</span>
                </div>
                <h3 className="text-3xl md:text-4xl font-display font-black text-white mb-6 leading-tight">
                  Food Quality Verification
                </h3>
                <p className="text-white/50 text-base leading-relaxed mb-8 font-light">
                  A smart computer vision solution developed for automated fresh-produce audit on digital delivery networks. Using custom datasets trained on YOLOv8, it parses organic visual markers in less than 45ms to instantly flag stale items.
                </p>

                {/* Metrics Blocks */}
                <div className="grid grid-cols-3 gap-4 mb-8">
                  {projects[1].metrics.map((m) => (
                    <div key={m.label} className="p-4 rounded-2xl glass border border-white/5">
                      <div className="text-xl sm:text-2xl font-black font-display text-emerald-400">{m.value}</div>
                      <div className="text-[10px] text-white/40 font-mono tracking-wider uppercase mt-1">{m.label}</div>
                    </div>
                  ))}
                </div>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2.5">
                  {projects[1].tech.map((t) => (
                    <span key={t} className="text-xs font-mono px-3 py-1.5 rounded-xl bg-white/4 border border-white/6 text-white/70">
                      {t}
                    </span>
                  ))}
                </div>
              </FadeIn>
            </div>
          </div>


          {/* PROJECT 3: Accident Tracking & Prediction (Left text / Right visual) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-6 flex flex-col justify-center order-2 lg:order-1">
              <FadeIn>
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-xs font-mono px-3 py-1 rounded-full bg-blue-500/8 border border-blue-500/20 text-blue-400">
                    Data Analytics / Geospatial ML
                  </span>
                  <span className="text-xs text-white/30 font-mono">03</span>
                </div>
                <h3 className="text-3xl md:text-4xl font-display font-black text-white mb-6 leading-tight">
                  Accident Tracking &amp; Prediction
                </h3>
                <p className="text-white/50 text-base leading-relaxed mb-8 font-light">
                  An advanced geolocational predictive dashboard. Uses ensemble machine learning estimators to map risk scores on historical datasets, identifying hazard blackspots and providing preemptive allocation recommendations for emergency responders.
                </p>

                {/* Metrics Blocks */}
                <div className="grid grid-cols-3 gap-4 mb-8">
                  {projects[2].metrics.map((m) => (
                    <div key={m.label} className="p-4 rounded-2xl glass border border-white/5">
                      <div className="text-xl sm:text-2xl font-black font-display text-blue-500">{m.value}</div>
                      <div className="text-[10px] text-white/40 font-mono tracking-wider uppercase mt-1">{m.label}</div>
                    </div>
                  ))}
                </div>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2.5">
                  {projects[2].tech.map((t) => (
                    <span key={t} className="text-xs font-mono px-3 py-1.5 rounded-xl bg-white/4 border border-white/6 text-white/70">
                      {t}
                    </span>
                  ))}
                </div>
              </FadeIn>
            </div>

            {/* VISUAL DEVICE: Geospatial Analytics Map & Chart Radar */}
            <div className="lg:col-span-6 order-1 lg:order-2">
              <FadeIn delay={0.2}>
                <DeviceFrame color="#3b82f6">
                  <div className="w-full h-full relative rounded-2xl overflow-hidden bg-black/60 border border-white/5 flex flex-col justify-between p-4">
                    
                    {/* Radar Sweep Grid */}
                    <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
                      {/* Grid concentric circles */}
                      {[1, 2, 3].map((circle) => (
                        <div
                          key={circle}
                          className="absolute rounded-full border border-blue-500 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                          style={{
                            width: `${circle * 100}px`,
                            height: `${circle * 100}px`,
                          }}
                        />
                      ))}
                      <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-blue-500" />
                      <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-blue-500" />

                      {/* Rotating sweep */}
                      <motion.div
                        className="absolute w-full h-full top-0 left-0 bg-[conic-gradient(from_0deg,rgba(59,130,246,0.15),transparent_40%)]"
                        style={{ originX: "50%", originY: "50%" }}
                        animate={{ rotate: 360 }}
                        transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                      />
                    </div>

                    {/* Top Device Header */}
                    <div className="relative z-10 flex justify-between items-center text-[10px] font-mono text-blue-500/80">
                      <span className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-ping" />
                        GRID HAZARD RESOLUTION ACTIVE
                      </span>
                      <span>SECTOR: 4-PUNE</span>
                    </div>

                    {/* Predictive Chart Wiggle overlay */}
                    <div className="absolute inset-0 flex items-center justify-center p-8 z-0">
                      <svg width="240" height="120" viewBox="0 0 120 60" fill="none" className="text-blue-500/40">
                        {/* Grid lines */}
                        <line x1="0" y1="15" x2="120" y2="15" stroke="rgba(255,255,255,0.03)" />
                        <line x1="0" y1="30" x2="120" y2="30" stroke="rgba(255,255,255,0.03)" />
                        <line x1="0" y1="45" x2="120" y2="45" stroke="rgba(255,255,255,0.03)" />
                        {/* Wiggling chart path */}
                        <motion.path
                          d="M 0 30 Q 15 10 30 40 T 60 20 T 90 50 T 120 10"
                          stroke="#3b82f6"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          animate={{
                            d: [
                              "M 0 30 Q 15 10 30 40 T 60 20 T 90 50 T 120 10",
                              "M 0 30 Q 15 40 30 15 T 60 45 T 90 20 T 120 30",
                              "M 0 30 Q 15 10 30 40 T 60 20 T 90 50 T 120 10",
                            ]
                          }}
                          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                        />
                        <circle cx="90" cy="50" r="3" fill="#ef4444" />
                      </svg>
                    </div>

                    {/* Hazard Callout */}
                    <div className="absolute top-[40%] right-[10%] border border-red-500/50 px-2 py-1 rounded text-[7px] font-mono bg-red-950/40 text-red-400 animate-pulse">
                      HIGH RISK ALERT ZONES DETECTED
                    </div>

                    {/* Bottom Console Logging */}
                    <div className="relative z-10 bg-black/85 p-3 rounded-lg border border-blue-500/15 font-mono text-[9px] text-blue-500/80">
                      <div>&gt; RADAR COORDINATES RESOLVED: 18.52° N, 73.85° E</div>
                      <div>&gt; HAZARD HAZARD DENSITY COMPUTED... INDEX: 0.84 (HIGH)</div>
                      <div className="text-blue-400">&gt; OPTIMIZING EMERGENCY RESPONDER DISPATCH GRID MAP [94.1%]</div>
                    </div>

                  </div>
                </DeviceFrame>
              </FadeIn>
            </div>
          </div>

        </div>
      </motion.div>
    </section>
  );
}
