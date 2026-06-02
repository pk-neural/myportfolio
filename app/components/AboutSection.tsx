"use client";

import { motion } from "framer-motion";
import { FadeIn, RevealText } from "./AnimationUtils";
import ScrollIndicator from "./ScrollIndicator";

interface Competency {
  title: string;
  desc: string;
  emoji: string;
  color: string;
  light: string;
}

const competencies: Competency[] = [
  {
    title: "AI/ML Engineer",
    desc: "  Adept at deep vision classifiers, spatial hazard predictors.",
    emoji: "🧠",
    color: "#3b82f6",
    light: "rgba(59, 130, 246, 0.15)",
  },
  {
    title: "Full-Stack Craftsman",
    desc: "  Passionate in high-performance Next.js systems,framer-motion micro-interactions.",
    emoji: "⚡",
    color: "#8b5cf6",
    light: "rgba(139, 92, 246, 0.15)",
  },
  {
    title: "Competitive Solver",
    desc: "\u00A0600+ LeetCode problems solved. Strong command over data structures.",
    emoji: "💻",
    color: "#f59e0b",
    light: "rgba(245, 158, 11, 0.15)",
  },
  {
    title: "The Visionary",
    desc: "  Dedicated to learning in Generative AI, Large Language Models,& RAG systems.",
    emoji: "🚀",
    color: "#34d399",
    light: "rgba(52, 211, 153, 0.15)",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="relative py-44 md:py-56 overflow-hidden bg-[#03060f]/40">
      {/* Background radial spotlights */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-[20%] left-[10%] w-[500px] h-[500px] bg-purple-900/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[20%] right-[10%] w-[500px] h-[500px] bg-blue-900/10 rounded-full blur-[120px]" />
      </div>

      <motion.div
        initial={{ opacity: 0.7, filter: "blur(6px)", scale: 0.97 }}
        whileInView={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
        viewport={{ once: false, margin: "-120px" }}
        transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
        className="section-container relative z-10"
      >
        {/* Section Header */}
        <div className="mb-24 text-left max-w-4xl">
          <RevealText>
            <h2 className="text-display font-display font-black text-white leading-tight mb-8">
              Fusing Code, Intelligence, <br />
              <span className="gradient-text">&amp; Real-World Problem Solving</span>
            </h2>
          </RevealText>
        </div>

        {/* Storytelling Core Text (Large Typography Showcase) */}
        <div className="grid grid-cols-1 lg:grid-cols-[60%_40%] gap-16 lg:gap-28 mb-32 items-start">
          <FadeIn delay={0.2}>
            <p className="text-xl md:text-2xl font-light text-white/80 leading-relaxed font-sans">
              I am a <span className="text-white font-semibold">Computer Science Engineering student at MMCOE Pune</span>,
              deeply dedicated to the convergence of <span className="text-blue-400 font-semibold">Artificial Intelligence</span>,
              <span className="text-purple-400 font-semibold"> Machine Learning</span>, and high-performance Web Architecture.
              <br /><br />
              I believe that technology shouldn't just exist in code repositories; it must create meaningful,
              impactful solutions that solve complex, real-world problems. Whether building neural network-driven verification pipelines or crafting ultra-fast web frontends, my goal is to design premium digital experiences that scale.
            </p>
          </FadeIn>

          <FadeIn delay={0.4}>
            <div className="glass rounded-[32px] border border-white/8 p-8 relative overflow-hidden group">
              <div className="absolute -top-12 -right-12 w-32 h-32 bg-blue-600/10 rounded-full blur-2xl group-hover:bg-blue-600/20 transition-all duration-500" />
              {/* <h4 className="text-xs font-mono tracking-widest text-blue-400 uppercase mb-4">Core Philosophy</h4> */}
              <div className="text-lg font-medium text-white leading-relaxed mb-6 font-display italic">
                "Simple logic solves problems,but cinematic execution connects them with humans."
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center font-bold text-sm text-white/80">
                  PK
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">Pruthviraj Kokate</div>
                  <div className="text-xs text-white/40 font-mono">Software & AI Engineer</div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* 4 Competency Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {competencies.map((comp, idx) => (
            <motion.div
              key={comp.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="h-full"
            >
              <div
                className="group relative rounded-3xl p-8 md:p-12 glass border border-white/8 hover:border-white/20 transition-all duration-500 h-full flex flex-col justify-between gap-8 overflow-hidden cursor-default"
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.boxShadow = `0 20px 50px ${comp.color}15, 0 0 0 1px ${comp.color}20`;
                  (e.currentTarget as HTMLDivElement).style.borderColor = `${comp.color}30`;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
                  (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(255,255,255,0.08)";
                }}
              >
                {/* Spotlight hover gradient */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: `radial-gradient(circle at 10% 10%, ${comp.light} 0%, transparent 60%)`,
                  }}
                />

                <div>
                  {/* Emoji Block */}
                  <motion.div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl mb-6 bg-white/4 border border-white/8 transition-transform duration-500 group-hover:scale-110"
                    style={{ borderColor: "rgba(255,255,255,0.08)" }}
                  >
                    {comp.emoji}
                  </motion.div>

                  {/* Title */}
                  <h3 className="text-xl font-display font-bold text-white mb-3 group-hover:text-white transition-colors duration-300">
                    {comp.title}
                  </h3>

                  {/* Description */}
                  <p className="text-white/50 text-sm leading-relaxed font-light">
                    {comp.desc}
                  </p>
                </div>

                {/* Floating Glow Indicator bar */}
                <div
                  className="w-10 h-0.5 rounded-full opacity-30 group-hover:w-full group-hover:opacity-100 transition-all duration-500"
                  style={{ background: comp.color }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
