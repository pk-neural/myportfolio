"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FadeIn, RevealText } from "./AnimationUtils";
import ScrollIndicator from "./ScrollIndicator";

interface Skill {
  name: string;
  icon: string;
  color: string;
  desc: string;
}

const innerOrbitSkills: Skill[] = [
  { name: "Python", icon: "🐍", color: "#3b82f6", desc: "Core language for AI/ML pipelines, rapid scripting, automation, and model training." },
  { name: "React", icon: "⚛️", color: "#06b6d4", desc: "Component-driven UI library for building modular, high-performance web applications." },
  { name: "Next.js", icon: "▲", color: "#ffffff", desc: "Production framework with SSR, static optimization, routing, and modern web speed." },
  { name: "Machine Learning", icon: "🤖", color: "#f97316", desc: "Designing neural networks, training predictive algorithms, and analytics." },
  { name: "Generative AI", icon: "✨", color: "#a78bfa", desc: "Engineering prompts, building LLM agents, RAG setups, and Vector database flows." },
];

const outerOrbitSkills: Skill[] = [
  { name: "C++", icon: "⚙️", color: "#8b5cf6", desc: "High-performance systems programming and rapid algorithmic coding on LeetCode." },
  { name: "JavaScript", icon: "🟨", color: "#f59e0b", desc: "Dynamic web scripting, creating interactive UI components, and full-stack scripts." },
  { name: "SQL", icon: "🗄️", color: "#34d399", desc: "Relational database querying, structured data management, and storage optimization." },
  { name: "Data Science", icon: "📊", color: "#60a5fa", desc: "Statistical modeling, processing complex pipelines, and extracting actionable data." },
  { name: "Problem Solving", icon: "🔥", color: "#ef4444", desc: "Applying advanced Data Structures & Algorithms to solve hard engineering hurdles." },
];

export default function SkillsSection() {
  const [mounted, setMounted] = useState(false);
  const [hoveredSkill, setHoveredSkill] = useState<Skill | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isPaused = hoveredSkill !== null;

  return (
    <section id="skills" className="relative py-44 overflow-hidden bg-[#020408]/20">
      {/* Dynamic Keyframes for CSS Orbiting */}
      <style>{`
        @keyframes orbit-normal {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes orbit-reverse {
          from { transform: rotate(0deg); }
          to { transform: rotate(-360deg); }
        }
        .orbit-container-normal {
          animation: orbit-normal 35s linear infinite;
        }
        .orbit-container-reverse {
          animation: orbit-reverse 45s linear infinite;
        }
        .orbit-icon-normal {
          animation: orbit-reverse 35s linear infinite;
        }
        .orbit-icon-reverse {
          animation: orbit-normal 45s linear infinite;
        }
      `}</style>

      {/* Background Atmosphere */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-blue-900/10 rounded-full blur-[140px]" />
        <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-purple-900/10 rounded-full blur-[140px]" />
      </div>

      <motion.div
        initial={{ opacity: 0.7, filter: "blur(6px)", scale: 0.97 }}
        whileInView={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
        viewport={{ once: false, margin: "-120px" }}
        transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
        className="section-container relative z-10"
      >
        {/* Header */}
        <div className="text-center mb-28 max-w-2xl mx-auto">
          <RevealText>
            <h2 className="text-display font-display font-black text-white">
              Skill <span className="gradient-text">Ecosystem</span>
            </h2>
          </RevealText>
          <FadeIn delay={0.2}>
            <p className="mt-4 text-white/40 text-lg">
              Concentric orbital ecosystem mapped to software engineering and AI specialties. Hover over any node to inspect capabilities.
            </p>
          </FadeIn>
        </div>

        {/* Orbit Visualization */}
        <FadeIn delay={0.4}>
          <div className="flex justify-center items-center py-16 relative">
            <div className="relative w-[340px] h-[340px] sm:w-[500px] sm:h-[500px] lg:w-[560px] lg:h-[560px] flex items-center justify-center select-none">
              
              {/* INNER ORBIT RING PATH */}
              <div
                className="absolute rounded-full border border-white/5 pointer-events-none"
                style={{
                  width: "240px",
                  height: "240px",
                }}
              />

              {/* OUTER ORBIT RING PATH */}
              <div
                className="absolute rounded-full border border-white/5 pointer-events-none"
                style={{
                  width: "440px",
                  height: "440px",
                }}
              />

              {/* INNER ORBIT RINGS WITH NODES */}
              {mounted && (
                <div
                  className="absolute inset-0 flex items-center justify-center orbit-container-normal"
                  style={{ animationPlayState: isPaused ? "paused" : "running" }}
                >
                  {innerOrbitSkills.map((skill, index) => {
                    const angle = (360 / innerOrbitSkills.length) * index * (Math.PI / 180);
                    const radius = 120; // half of 240px
                    const x = Math.cos(angle) * radius;
                    const y = Math.sin(angle) * radius;

                    return (
                      <motion.div
                        key={skill.name}
                        className="absolute"
                        style={{
                          left: `calc(50% + ${x}px - 28px)`,
                          top: `calc(50% + ${y}px - 28px)`,
                        }}
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: index * 0.1, duration: 0.6 }}
                      >
                        <div
                          className="orbit-icon-normal"
                          style={{ animationPlayState: isPaused ? "paused" : "running" }}
                        >
                          <motion.div
                            whileHover={{ scale: 1.25, zIndex: 10 }}
                            onMouseEnter={() => setHoveredSkill(skill)}
                            onMouseLeave={() => setHoveredSkill(null)}
                            className="w-14 h-14 rounded-full glass border flex flex-col items-center justify-center cursor-pointer group transition-all duration-300 shadow-[0_0_15px_rgba(255,255,255,0.02)]"
                            style={{
                              borderColor: hoveredSkill?.name === skill.name ? skill.color : "rgba(255,255,255,0.08)",
                              boxShadow: hoveredSkill?.name === skill.name 
                                ? `0 0 25px ${skill.color}50, 0 0 45px ${skill.color}25`
                                : "0 0 15px rgba(255,255,255,0.02)",
                            }}
                          >
                            <span className="text-xl group-hover:scale-110 transition-transform duration-300">{skill.icon}</span>
                            <span className="text-[8px] font-mono text-white/50 mt-0.5 leading-none font-medium">
                              {skill.name === "Machine Learning" ? "ML" : skill.name === "Generative AI" ? "GenAI" : skill.name}
                            </span>
                          </motion.div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              )}

              {/* OUTER ORBIT RINGS WITH NODES */}
              {mounted && (
                <div
                  className="absolute inset-0 flex items-center justify-center orbit-container-reverse"
                  style={{ animationPlayState: isPaused ? "paused" : "running" }}
                >
                  {outerOrbitSkills.map((skill, index) => {
                    const angle = (360 / outerOrbitSkills.length) * index * (Math.PI / 180);
                    const radius = 220; // half of 440px
                    const x = Math.cos(angle) * radius;
                    const y = Math.sin(angle) * radius;

                    return (
                      <motion.div
                        key={skill.name}
                        className="absolute"
                        style={{
                          left: `calc(50% + ${x}px - 28px)`,
                          top: `calc(50% + ${y}px - 28px)`,
                        }}
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.5 + index * 0.1, duration: 0.6 }}
                      >
                        <div
                          className="orbit-icon-reverse"
                          style={{ animationPlayState: isPaused ? "paused" : "running" }}
                        >
                          <motion.div
                            whileHover={{ scale: 1.25, zIndex: 10 }}
                            onMouseEnter={() => setHoveredSkill(skill)}
                            onMouseLeave={() => setHoveredSkill(null)}
                            className="w-14 h-14 rounded-full glass border flex flex-col items-center justify-center cursor-pointer group transition-all duration-300 shadow-[0_0_15px_rgba(255,255,255,0.02)]"
                            style={{
                              borderColor: hoveredSkill?.name === skill.name ? skill.color : "rgba(255,255,255,0.08)",
                              boxShadow: hoveredSkill?.name === skill.name 
                                ? `0 0 25px ${skill.color}50, 0 0 45px ${skill.color}25`
                                : "0 0 15px rgba(255,255,255,0.02)",
                            }}
                          >
                            <span className="text-xl group-hover:scale-110 transition-transform duration-300">{skill.icon}</span>
                            <span className="text-[8px] font-mono text-white/50 mt-0.5 leading-none font-medium">
                              {skill.name === "Problem Solving" ? "DSA" : skill.name === "Data Science" ? "DataSci" : skill.name}
                            </span>
                          </motion.div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              )}

              {/* DYNAMIC CENTER CIRCLE: AI + SOFTWARE ENGINEER OR ACTIVE SKILL DETAILS */}
              <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
                <div
                  className="w-44 h-44 rounded-full flex flex-col items-center justify-center text-center p-6 glass-strong relative"
                  style={{
                    border: hoveredSkill ? `1px solid ${hoveredSkill.color}50` : "1px solid rgba(255,255,255,0.12)",
                    boxShadow: hoveredSkill 
                      ? `0 0 40px ${hoveredSkill.color}20, inset 0 0 20px ${hoveredSkill.color}10` 
                      : "0 0 35px rgba(255,255,255,0.05)",
                    transition: "all 0.5s ease",
                  }}
                >
                  <AnimatePresence mode="wait">
                    {!hoveredSkill ? (
                      <motion.div
                        key="center-idle"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.3 }}
                        className="flex flex-col items-center justify-center"
                      >
                        <span className="text-2xl mb-2 animate-bounce">💻</span>
                        <span className="text-sm font-black font-display text-white tracking-tight leading-tight">
                          AI + SOFTWARE
                        </span>
                        <span className="text-[10px] font-mono text-blue-400 tracking-[0.2em] font-semibold mt-1">
                          ENGINEER
                        </span>
                      </motion.div>
                    ) : (
                      <motion.div
                        key={hoveredSkill.name}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.25 }}
                        className="flex flex-col items-center justify-center"
                      >
                        <span className="text-2xl mb-1.5">{hoveredSkill.icon}</span>
                        <span
                          className="text-xs font-black font-display uppercase tracking-widest leading-none mb-1.5"
                          style={{ color: hoveredSkill.color }}
                        >
                          {hoveredSkill.name}
                        </span>
                        <p className="text-[9px] text-white/60 leading-normal font-sans font-light">
                          {hoveredSkill.desc}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

            </div>
          </div>
        </FadeIn>

        {/* Skill Pills Footer (Horizontal Listing) */}
        <FadeIn delay={0.6}>
          <div className="mt-16 flex flex-wrap gap-3 justify-center max-w-4xl mx-auto">
            {[...innerOrbitSkills, ...outerOrbitSkills].map((skill, i) => (
              <motion.div
                key={skill.name}
                whileHover={{ scale: 1.08, y: -2 }}
                onMouseEnter={() => setMounted(true)} // dummy
                className="flex items-center gap-2.5 px-4 py-2 rounded-full glass border text-xs font-medium text-white/70 cursor-default transition-all duration-300"
                style={{
                  borderColor: hoveredSkill?.name === skill.name ? skill.color : "rgba(255,255,255,0.06)",
                  background: hoveredSkill?.name === skill.name ? `${skill.color}08` : "rgba(255,255,255,0.02)",
                  color: hoveredSkill?.name === skill.name ? "#ffffff" : "rgba(255,255,255,0.7)",
                }}
              >
                <span>{skill.icon}</span>
                <span>{skill.name}</span>
              </motion.div>
            ))}
          </div>
        </FadeIn>
      </motion.div>
    </section>
  );
}
