"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import ScrollIndicator from "./ScrollIndicator";

// Helper hook for counting up
function useCountUp(target: number, duration: number = 2000, isFloat: boolean = false) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!inView) return;
    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const val = progress * target;
      setCount(isFloat ? parseFloat(val.toFixed(2)) : Math.floor(val));
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };
    requestAnimationFrame(step);
  }, [inView, target, duration, isFloat]);

  return { count, ref };
}

// Matrix code snippets for LeetCode Card
const codeSnippets = [
  "dp[i] = dp[i-1] + dp[i-2]",
  "while (left < right) {",
  "  int mid = left + (right - left) / 2;",
  "TreeNode* buildTree(vector<int>& pre) {",
  "if (visited.find(node) == visited.end())",
  "adj[u].push_back({v, w});",
  "return max_val == INT_MIN ? -1 : max_val;",
];

export default function AchievementsSection() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  // Stats hooks
  const { count: lcCount, ref: lcRef } = useCountUp(600, 2000);
  const { count: hhCount, ref: hhRef } = useCountUp(3, 1500);
  const { count: dsaCount, ref: dsaRef } = useCountUp(1, 1200);
  const { count: sgpaCount, ref: sgpaRef } = useCountUp(9.03, 1800, true);

  return (
    <section id="achievements" className="relative pt-12 pb-32 md:pt-16 md:pb-40 overflow-hidden">
      {/* Background Lighting */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-[10%] right-[-10%] w-[500px] h-[500px] bg-blue-900/10 rounded-full blur-[130px]" />
        <div className="absolute bottom-[10%] left-[-10%] w-[500px] h-[500px] bg-purple-900/10 rounded-full blur-[130px]" />
      </div>

      <motion.div
        initial={{ opacity: 0.7, filter: "blur(6px)", scale: 0.97 }}
        whileInView={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
        viewport={{ once: false, margin: "-120px" }}
        transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
        className="section-container relative z-10"
      >
        {/* Header */}
        <div className="text-center mb-16 md:mb-20 max-w-2xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-display font-display font-black text-white"
          >
            Proof of <span className="gradient-text">Performance</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-white/40 text-lg"
          >
            Milestones unlocked through continuous engineering.
          </motion.p>
        </div>

        {/* Dynamic Achievements Display */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 xl:gap-8">

          {/* ACHIEVEMENT 1: LeetCode Matrix */}
          <div className="h-full">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              onMouseEnter={() => setHoveredCard(1)}
              onMouseLeave={() => setHoveredCard(null)}
              className="relative h-full min-h-[380px] rounded-[36px] glass border-2 border-white/15 p-8 sm:p-10 overflow-hidden group cursor-default flex flex-col justify-between gap-8"
              style={{
                boxShadow: hoveredCard === 1 ? "0 25px 60px rgba(245,158,11,0.12)" : "none",
                borderColor: hoveredCard === 1 ? "rgba(245,158,11,0.25)" : "rgba(255,255,255,0.08)",
                transition: "all 0.5s ease",
              }}
            >
            {/* Ambient amber back glow */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            {/* Matrix Code Snippets Floating Layer */}
            <div className="absolute inset-0 z-0 pointer-events-none opacity-20 group-hover:opacity-45 transition-opacity duration-500 overflow-hidden font-mono text-[9px] text-amber-500/60 leading-normal p-4">
              {codeSnippets.map((snippet, idx) => (
                <motion.div
                  key={idx}
                  className="absolute whitespace-nowrap"
                  initial={{ y: 340 + idx * 40 }}
                  animate={{ y: -50 }}
                  transition={{
                    duration: 8 + idx * 2,
                    repeat: Infinity,
                    ease: "linear",
                    delay: idx * 0.5,
                  }}
                  style={{ left: `${(idx * 15) % 65}%` }}
                >
                  {snippet}
                </motion.div>
              ))}
            </div>

            {/* Glowing active particles */}
            {hoveredCard === 1 && (
              <div className="absolute inset-0 pointer-events-none">
                {[...Array(6)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-1 h-1 rounded-full bg-amber-400"
                    initial={{ x: Math.random() * 220, y: 300, opacity: 0 }}
                    animate={{ y: 0, opacity: [0, 0.8, 0] }}
                    transition={{
                      duration: 2 + Math.random() * 2,
                      repeat: Infinity,
                      delay: i * 0.3,
                    }}
                  />
                ))}
              </div>
            )}

            {/* Content Top */}
            <div className="relative z-10 flex justify-between items-start w-full">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-2xl shadow-[0_0_15px_rgba(245,158,11,0.2)]">
                ⚡
              </div>
              <span className="text-[10px] font-mono text-amber-500/80 bg-amber-500/8 px-2 py-0.5 rounded-full border border-amber-500/15">
                Active Solved
              </span>
            </div>

            {/* Stats Counter & Info */}
            <div className="relative z-10 flex flex-col mt-auto w-full text-left" ref={lcRef}>
              <div className="text-4xl sm:text-5xl font-black font-display text-white mb-2 leading-none flex items-baseline">
                <span>{lcCount}</span>
                <span className="text-amber-500 text-2xl sm:text-3xl ml-1">+</span>
              </div>
              <h3 className="text-base sm:text-lg font-bold font-display text-white mb-1.5 leading-snug">LeetCode Problems</h3>
              <p className="text-xs text-white/50 font-sans font-light leading-relaxed max-w-[95%]">Mastering dynamic programming, trees, arrays, graphs.</p>
            </div>
          </motion.div>
        </div>


          {/* ACHIEVEMENT 2: 3D Hackathon Glass Shield */}
          <div className="h-full">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              onMouseEnter={() => setHoveredCard(2)}
              onMouseLeave={() => setHoveredCard(null)}
              className="relative h-full min-h-[380px] rounded-[36px] glass border-2 border-white/15 p-8 sm:p-10 overflow-hidden group cursor-default flex flex-col justify-between gap-8"
              style={{
                perspective: 1000,
                boxShadow: hoveredCard === 2 ? "0 25px 60px rgba(139,92,246,0.12)" : "none",
                borderColor: hoveredCard === 2 ? "rgba(139,92,246,0.25)" : "rgba(255,255,255,0.08)",
                transition: "all 0.5s ease",
              }}
            >
            {/* Ambient purple back glow */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            {/* Background 3D glass rotating ring */}
            <div className="absolute inset-0 flex items-center justify-center z-0 opacity-15 group-hover:opacity-30 transition-opacity duration-500">
              <motion.div
                className="w-48 h-48 rounded-full border-2 border-dashed border-purple-500/50"
                animate={{ rotate: 360 }}
                transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
              />
              <motion.div
                className="absolute w-36 h-36 rounded-full border border-double border-cyan-500/30"
                animate={{ rotate: -360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              />
            </div>

            {/* Content Top */}
            <div className="relative z-10 flex justify-between items-start w-full">
              <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-2xl shadow-[0_0_15px_rgba(139,92,246,0.2)]">
                🏆
              </div>
              <span className="text-[10px] font-mono text-purple-500/80 bg-purple-500/8 px-2 py-0.5 rounded-full border border-purple-500/15">
                Winner
              </span>
            </div>

            {/* Stats Counter & Info */}
            <div className="relative z-10 flex flex-col mt-auto w-full text-left" ref={hhRef}>
              <div className="text-4xl sm:text-5xl font-black font-display text-white mb-2 leading-none flex items-baseline">
                <span>{hhCount}</span>
                <span className="text-purple-400 text-2xl sm:text-3xl ml-1">×</span>
              </div>
              <h3 className="text-base sm:text-lg font-bold font-display text-white mb-1.5 leading-snug">Hackathon Champion</h3>
              <p className="text-xs text-white/50 font-sans font-light leading-relaxed max-w-[95%]">National & State level competitive engineering hackathons.</p>
            </div>
          </motion.div>
        </div>


          {/* ACHIEVEMENT 3: DSA Medal Swing */}
          <div className="h-full">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onMouseEnter={() => setHoveredCard(3)}
              onMouseLeave={() => setHoveredCard(null)}
              className="relative h-full min-h-[380px] rounded-[36px] glass border-2 border-white/15 p-8 sm:p-10 overflow-hidden group cursor-default flex flex-col justify-between gap-8"
              style={{
                boxShadow: hoveredCard === 3 ? "0 25px 60px rgba(59,130,246,0.12)" : "none",
                borderColor: hoveredCard === 3 ? "rgba(59,130,246,0.25)" : "rgba(255,255,255,0.08)",
                transition: "all 0.5s ease",
              }}
            >
            {/* Ambient blue back glow */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            {/* SVG Swing Medal */}
            <div className="absolute top-16 right-10 z-0">
              <motion.svg
                width="70"
                height="110"
                viewBox="0 0 70 110"
                fill="none"
                style={{ originX: "35px", originY: "0px" }}
                animate={hoveredCard === 3 ? { rotate: [0, 8, -8, 5, -5, 0] } : {}}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              >
                {/* Ribbon */}
                <path d="M20 0 L15 50 L35 45 Z" fill="#3b82f6" />
                <path d="M50 0 L55 50 L35 45 Z" fill="#2563eb" />
                <path d="M35 45 L20 0 L50 0 Z" fill="#1e40af" />

                {/* Gold Medallion Ring */}
                <circle cx="35" cy="75" r="22" fill="url(#goldGrad)" stroke="#fbbf24" strokeWidth="1.5" />
                <circle cx="35" cy="75" r="16" fill="#f59e0b" />

                {/* Ribbon Core */}
                <polygon points="30,70 35,63 40,70 37,70 37,85 33,85 33,70" fill="#ffffff" opacity="0.9" />

                <defs>
                  <radialGradient id="goldGrad" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(35 75) rotate(90) scale(22)">
                    <stop stopColor="#fbbf24" />
                    <stop offset="1" stopColor="#d97706" />
                  </radialGradient>
                </defs>
              </motion.svg>
            </div>

            {/* Content Top */}
            <div className="relative z-10 flex justify-between items-start w-full">
              <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-2xl shadow-[0_0_15px_rgba(59,130,246,0.2)]">
                🥇
              </div>
              <span className="text-[10px] font-mono text-blue-400 bg-blue-500/8 px-2 py-0.5 rounded-full border border-blue-500/15">
                First Place
              </span>
            </div>

            {/* Stats Counter & Info */}
            <div className="relative z-10 flex flex-col mt-auto w-full text-left" ref={dsaRef}>
              <div className="text-4xl sm:text-5xl font-black font-display text-white mb-2 leading-none flex items-baseline">
                <span>{dsaCount}</span>
                <span className="text-blue-500 text-2xl sm:text-3xl ml-1">st</span>
              </div>
              <h3 className="text-base sm:text-lg font-bold font-display text-white mb-1.5 leading-snug">DSA Competition</h3>
              <p className="text-xs text-white/50 font-sans font-light leading-relaxed max-w-[95%]">Inter-college algorithm coding sprint champion.</p>
            </div>
          </motion.div>
        </div>


          {/* ACHIEVEMENT 4: SGPA Luxury Sheet */}
          <div className="h-full">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
              onMouseEnter={() => setHoveredCard(4)}
              onMouseLeave={() => setHoveredCard(null)}
              className="relative h-full min-h-[380px] rounded-[36px] glass-strong border-2 border-white/15 p-8 sm:p-10 overflow-hidden group cursor-default flex flex-col justify-between bg-gradient-to-tr from-white/3 to-transparent gap-8"
              style={{
                boxShadow: hoveredCard === 4 ? "0 25px 60px rgba(52,211,153,0.12)" : "none",
                borderColor: hoveredCard === 4 ? "rgba(52,211,153,0.3)" : "rgba(255,255,255,0.12)",
                transition: "all 0.5s ease",
              }}
            >
            {/* Holographic shiny light line overlay */}
            <motion.div
              className="absolute inset-0 opacity-0 group-hover:opacity-40 pointer-events-none bg-gradient-to-r from-transparent via-cyan-400/25 to-transparent"
              style={{ x: "-100%", skewX: -25 }}
              animate={hoveredCard === 4 ? { x: ["100%", "200%"] } : { x: "-100%" }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
            />

            {/* Ambient green back glow */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            {/* Content Top */}
            <div className="relative z-10 flex justify-between items-start w-full">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-2xl shadow-[0_0_15px_rgba(52,211,153,0.2)]">
                🎓
              </div>
              <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/8 px-2 py-0.5 rounded-full border border-emerald-500/15">
                Certified 9.03
              </span>
            </div>

            {/* Stats Counter & Info */}
            <div className="relative z-10 flex flex-col mt-auto w-full text-left" ref={sgpaRef}>
              <div className="text-4xl sm:text-5xl font-black font-display text-white mb-2 leading-none flex items-baseline">
                <span>{sgpaCount.toFixed(2)}</span>
                <span className="text-emerald-400 text-sm sm:text-base ml-2 font-mono tracking-wider">GPA</span>
              </div>
              <h3 className="text-base sm:text-lg font-bold font-display text-white mb-1.5 leading-snug">Academic Rank</h3>
              <p className="text-xs text-white/50 font-sans font-light leading-relaxed max-w-[95%]">Consistently top tier at MMCOE.</p>
            </div>
          </motion.div>
        </div>

        </div>
      </motion.div>
    </section>
  );
}
