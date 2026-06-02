"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useSpring, useTransform, useInView } from "framer-motion";
import { FadeIn, RevealText } from "./AnimationUtils";
import ScrollIndicator from "./ScrollIndicator";

interface Milestone {
  year: string;
  phase: string;
  title: string;
  desc: string;
  icon: string;
  color: string;
}

const milestones: Milestone[] = [
  {
    year: "2022",
    phase: "LEFT",
    title: "Started Programming",
    desc: "Wrote my first line of code. Fell in love with designing algorithms and crafting scripts.",
    icon: "💻",
    color: "#3b82f6",
  },
  {
    year: "2023",
    phase: "RIGHT",
    title: "Learned DSA",
    desc: "Mastered core computer science topics: complexity analysis, sorting, trees, and logic.",
    icon: "🧠",
    color: "#8b5cf6",
  },
  {
    year: "2023",
    phase: "LEFT",
    title: "Solved 600+ Problems",
    desc: "Committed nights to competitive coding, solving problem matrices on LeetCode platforms.",
    icon: "⚡",
    color: "#f59e0b",
  },
  {
    year: "2023",
    phase: "RIGHT",
    title: "Won DSA Competition",
    desc: "Secured first place in an inter-college DSA sprint beating out hundreds of programmers.",
    icon: "🥈",
    color: "#06b6d4",
  },
  {
    year: "2024",
    phase: "LEFT",
    title: "Won Hackathons",
    desc: "Won multiple national and state hackathons by assembling AI tools under tight deadlines.",
    icon: "🏆",
    color: "#10b981",
  },
  {
    year: "2024",
    phase: "RIGHT",
    title: "Built AI Projects",
    desc: "Successfully deployed Deepfake Verification, Food Freshness vision, and tracking dashboards.",
    icon: "🤖",
    color: "#3b82f6",
  },
  {
    year: "2025",
    phase: "LEFT",
    title: "Learning Advanced AI",
    desc: "Upskilling in Generative Models, Vector Databases, prompt optimization, and RAG pipelines.",
    icon: "✨",
    color: "#a78bfa",
  },
  {
    year: "Future",
    phase: "RIGHT",
    title: "Future Software Engineer",
    desc: "Seeking to fuse high-end systems engineering with deep learning at a world-class team.",
    icon: "🌟",
    color: "#f97316",
  },
];

function MilestoneNode({ milestone, index }: { milestone: Milestone; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: false, margin: "-120px" });
  const isLeft = index % 2 === 0;

  return (
    <div
      ref={ref}
      className="grid grid-cols-1 lg:grid-cols-[1fr_120px_1fr] gap-6 lg:gap-8 items-center min-h-[180px] relative w-full"
    >
      {/* Left Column Card (Desktop) */}
      <div className={`order-2 lg:order-1 ${isLeft ? "flex justify-end" : "hidden lg:flex invisible pointer-events-none"}`}>
        {isLeft && (
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0.3, x: -20 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-right"
          >
            <CardContent milestone={milestone} inView={inView} />
          </motion.div>
        )}
      </div>

      {/* Center Icon & Pulsing Halo */}
      <div className="order-1 lg:order-2 flex flex-col items-center justify-center relative z-10">
        <motion.div
          initial={{ scale: 0.7, opacity: 0 }}
          animate={inView ? { scale: 1, opacity: 1 } : { scale: 0.8, opacity: 0.4 }}
          transition={{ duration: 0.6, type: "spring", stiffness: 120 }}
          className="relative w-20 h-20 rounded-full flex items-center justify-center border cursor-default"
          style={{
            borderColor: inView ? milestone.color : "rgba(255,255,255,0.08)",
            background: inView ? `${milestone.color}15` : "rgba(255,255,255,0.02)",
            boxShadow: inView ? `0 0 25px ${milestone.color}35` : "none",
            transition: "all 0.5s ease",
          }}
        >
          <span className="text-3xl group-hover:scale-110 transition-transform duration-300">{milestone.icon}</span>

          {/* Glowing infinite ripples for active milestone */}
          {inView && (
            <motion.div
              className="absolute inset-0 rounded-full"
              style={{ border: `1px solid ${milestone.color}` }}
              animate={{ scale: [1, 1.4, 1], opacity: [0.6, 0, 0.6] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            />
          )}
        </motion.div>
      </div>

      {/* Right Column Card (Desktop / Mobile) */}
      <div className={`order-3 ${!isLeft ? "flex justify-start" : "hidden lg:flex invisible pointer-events-none"}`}>
        {!isLeft && (
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0.3, x: 20 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <CardContent milestone={milestone} inView={inView} />
          </motion.div>
        )}
      </div>

      {/* Mobile-only layout fallback for opposite side */}
      <div className="lg:hidden order-3">
        {isLeft && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <CardContent milestone={milestone} inView={inView} />
          </motion.div>
        )}
      </div>
    </div>
  );
}

function CardContent({ milestone, inView }: { milestone: Milestone; inView: boolean }) {
  return (
    <div
      className="glass-strong rounded-3xl p-8 border text-left max-w-[380px] transition-all duration-500 shadow-[0_10px_30px_rgba(0,0,0,0.2)]"
      style={{
        borderColor: inView ? `${milestone.color}35` : "rgba(255,255,255,0.06)",
        boxShadow: inView ? `0 15px 40px ${milestone.color}08` : "none",
      }}
    >
      <div className="flex items-center gap-2 mb-3">
        <span
          className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full border"
          style={{
            color: milestone.color,
            borderColor: `${milestone.color}25`,
            background: `${milestone.color}10`,
          }}
        >
          {milestone.year}
        </span>
        <span className="text-[9px] text-white/30 font-mono tracking-widest uppercase">
          {milestone.year === "Future" ? "Vision" : "Milestone"}
        </span>
      </div>
      <h3 className="font-display font-black text-white text-lg mb-2 leading-tight">
        {milestone.title}
      </h3>
      <p className="text-xs text-white/50 leading-relaxed font-light font-sans">
        {milestone.desc}
      </p>
    </div>
  );
}

export default function JourneySection() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll position of the timeline container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"],
  });

  // Smooth out drawing animation of line
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 18,
    restDelta: 0.001,
  });

  return (
    <section id="journey" className="relative py-48 overflow-hidden bg-[#03060f]/20" ref={containerRef}>
      {/* Background Lighting */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-[40%] left-[-10%] w-[600px] h-[600px] bg-emerald-950/10 rounded-full blur-[140px]" />
        <div className="absolute bottom-[20%] right-[-10%] w-[500px] h-[500px] bg-blue-950/10 rounded-full blur-[140px]" />
      </div>

      <motion.div
        initial={{ opacity: 0.7, filter: "blur(6px)", scale: 0.97 }}
        whileInView={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
        viewport={{ once: false, margin: "-120px" }}
        transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
        className="section-container relative z-10 w-full"
      >
        {/* Header */}
        <div className="text-center mb-36 max-w-2xl mx-auto">
          <RevealText>
            <h2 className="text-display font-display font-black text-white">
              The Journey <span className="gradient-text">Timeline</span>
            </h2>
          </RevealText>
          <FadeIn delay={0.2}>
            <p className="mt-4 text-white/40 text-lg">
              Tracing progress, competitions, hackathons, and systems engineering milestones. Scroll to trace path.
            </p>
          </FadeIn>
        </div>

        {/* Storytelling Timeline Content Wrapper */}
        <div className="relative max-w-4xl mx-auto flex flex-col gap-32 items-center">
          
          {/* BEZIER CONCENTRIC GLOWING SNAKE PATH (Desktop only) */}
          <div className="absolute left-[24px] lg:left-1/2 top-[32px] bottom-[32px] w-[1px] lg:w-[120px] -translate-x-1/2 pointer-events-none z-0">
            {/* Background Line Track */}
            <div className="absolute left-[0.5px] lg:left-1/2 top-0 bottom-0 w-[2px] bg-white/5 -translate-x-1/2" />
            
            {/* SVG Glowing drawing snake path */}
            <svg
              className="hidden lg:block absolute inset-0 w-full h-full text-white/5"
              viewBox="0 0 120 1000"
              preserveAspectRatio="none"
            >
              {/* Reference static path in background */}
              <path
                d="M 60 0 C 130 125, -10 125, 60 250 C 130 375, -10 375, 60 500 C 130 625, -10 625, 60 750 C 130 875, -10 875, 60 1000"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
              
              {/* Dynamic Animated path */}
              <motion.path
                d="M 60 0 C 130 125, -10 125, 60 250 C 130 375, -10 375, 60 500 C 130 625, -10 625, 60 750 C 130 875, -10 875, 60 1000"
                fill="none"
                stroke="url(#snakeGrad)"
                strokeWidth="4"
                style={{ pathLength: scaleY }}
                strokeLinecap="round"
              />
              
              <defs>
                <linearGradient id="snakeGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#3b82f6" />
                  <stop offset="50%" stopColor="#8b5cf6" />
                  <stop offset="100%" stopColor="#10b981" />
                </linearGradient>
              </defs>
            </svg>

            {/* Flat line fallback for mobile */}
            <motion.div
              className="lg:hidden absolute left-[0.5px] top-0 bottom-0 w-[2px] origin-top bg-gradient-to-b from-blue-500 via-purple-500 to-emerald-500"
              style={{ scaleY }}
            />
          </div>

          {/* Milestones Node Grid */}
          <div className="w-full flex flex-col gap-32 relative z-10 pl-12 lg:pl-0">
            {milestones.map((milestone, idx) => (
              <MilestoneNode key={idx} milestone={milestone} index={idx} />
            ))}
          </div>

        </div>
      </motion.div>
    </section>
  );
}
