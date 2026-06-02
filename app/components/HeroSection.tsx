"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { triggerHireMeModal } from "./HireMeModal";

const roles = [
  "AI/ML Enthusiast",
  "Data Science Learner",
  "Frontend Developer",
  "DSA Problem Solver",
];

export default function HeroSection() {
  const [currentRole, setCurrentRole] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Typewriter effect logic
  useEffect(() => {
    const role = roles[currentRole];
    if (!isDeleting) {
      if (displayText.length < role.length) {
        timeoutRef.current = setTimeout(() => {
          setDisplayText(role.slice(0, displayText.length + 1));
        }, 70);
      } else {
        timeoutRef.current = setTimeout(() => setIsDeleting(true), 2500);
      }
    } else {
      if (displayText.length > 0) {
        timeoutRef.current = setTimeout(() => {
          setDisplayText(displayText.slice(0, -1));
        }, 40);
      } else {
        setIsDeleting(false);
        setCurrentRole((prev) => (prev + 1) % roles.length);
      }
    }
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [displayText, isDeleting, currentRole]);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden py-32 md:py-40"
    >
      {/* Cinematic slowly moving gradient background blobs */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <motion.div
          className="absolute w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[140px]"
          animate={{
            x: [0, 80, -50, 0],
            y: [0, -60, 40, 0],
            scale: [1, 1.15, 0.9, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{ top: "-10%", left: "-10%" }}
        />
        <motion.div
          className="absolute w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[140px]"
          animate={{
            x: [0, -70, 60, 0],
            y: [0, 80, -50, 0],
            scale: [1, 0.9, 1.1, 1],
          }}
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 3,
          }}
          style={{ bottom: "5%", right: "-5%" }}
        />
      </div>

      <div className="section-container relative z-10 w-full">
        {/* Asymmetric layout: Left 45% (Portrait) vs Right 55% (Typography) */}
        <div className="grid grid-cols-1 lg:grid-cols-[45%_55%] gap-20 lg:gap-12 items-center">

          {/* LEFT SIDE: Portrait + Floating Glass Cards (45% Width) */}
          <div className="flex justify-center lg:justify-start items-center relative order-2 lg:order-1 select-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-[280px] h-[360px] sm:w-[350px] sm:h-[450px] md:w-[380px] md:h-[480px] z-10"
            >
              {/* Infinite ambient neon pulsing background glow */}
              <motion.div
                animate={{
                  opacity: [0.4, 0.7, 0.4],
                  scale: [0.98, 1.02, 0.98],
                }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-[-20px] rounded-[36px] bg-gradient-to-tr from-blue-500/20 via-indigo-500/10 to-purple-500/20 blur-2xl pointer-events-none"
              />

              {/* Infinite gentle floating frame container */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="w-full h-full relative"
              >
                {/* Glowing neon border ring (Thin, crisp electric blue to violet) */}
                <div className="absolute inset-0 rounded-[32px] p-[1.5px] bg-gradient-to-tr from-blue-400 via-indigo-400 to-purple-400 shadow-[0_20px_50px_rgba(59,130,246,0.22)]">
                  <div className="absolute inset-0 rounded-[32px] bg-[#020408]/90 -z-10" />
                </div>

                {/* Glassmorphic image frame */}
                <div className="absolute inset-[5px] rounded-[27px] overflow-hidden glass-strong shadow-inner">
                  <Image
                    src="/pruthvi2.jpeg"

                    alt="Pruthviraj Kokate"
                    fill
                    sizes="(max-width: 768px) 280px, 380px"
                    className="object-cover object-center filter contrast-[1.08] brightness-[0.98] saturate-[1.02]"
                    priority
                  />

                  {/* Subtle color overlay balancing white/green shirt with blue neon theme */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#020408]/90 via-transparent to-transparent opacity-85" />
                  <div className="absolute inset-0 bg-gradient-to-bl from-purple-500/5 via-transparent to-blue-500/10 mix-blend-color-add pointer-events-none" />
                  <div className="absolute inset-0 ring-1 ring-white/10 rounded-[27px] pointer-events-none" />
                </div>

                {/* FLOATING GLASS CARD 1 (Top-Left): 600+ Problems Solved */}
                <motion.div
                  initial={{ opacity: 0, x: -20, y: -15 }}
                  animate={{ opacity: 1, x: 0, y: 0 }}
                  transition={{ duration: 1.2, delay: 0.8, ease: "easeOut" }}
                  style={{ transform: `translateY(${useScrollFloating(3.5, 0)}px)` }}
                  className="absolute -top-6 -left-6 sm:-top-8 sm:-left-12 glass-strong border border-white/12 rounded-2xl px-4 py-3 shadow-[0_20px_40px_rgba(59,130,246,0.15)] flex items-center gap-3 backdrop-blur-md z-20 pointer-events-auto"
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-lg shadow-[0_0_15px_rgba(59,130,246,0.3)]">
                    ⚡
                  </div>
                  <div>
                    <div className="text-sm font-black font-display text-white">600+ Problems</div>
                    <div className="text-[10px] text-white/50 font-mono tracking-wider uppercase">Solved on LeetCode</div>
                  </div>
                </motion.div>

                {/* FLOATING GLASS CARD 2 (Bottom-Right): 3× Hackathon Winner */}
                <motion.div
                  initial={{ opacity: 0, x: 20, y: 15 }}
                  animate={{ opacity: 1, x: 0, y: 0 }}
                  transition={{ duration: 1.2, delay: 1.1, ease: "easeOut" }}
                  style={{ transform: `translateY(${useScrollFloating(4.2, 1.5)}px)` }}
                  className="absolute -bottom-6 -right-6 sm:-bottom-8 sm:-right-8 glass-strong border border-white/12 rounded-2xl px-4 py-3 shadow-[0_20px_40px_rgba(139,92,246,0.15)] flex items-center gap-3 backdrop-blur-md z-20 pointer-events-auto"
                >
                  <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-lg shadow-[0_0_15px_rgba(139,92,246,0.3)]">
                    🏆
                  </div>
                  <div>
                    <div className="text-sm font-black font-display gradient-text-blue">3× Winner</div>
                    <div className="text-[10px] text-white/50 font-mono tracking-wider uppercase">Hackathons Champion</div>
                  </div>
                </motion.div>

                {/* FLOATING GLASS CARD 3 (Center-Left): AI/ML Enthusiast */}
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 1.2, delay: 1.4, ease: "easeOut" }}
                  style={{ transform: `translateY(${useScrollFloating(3.8, 0.7)}px)` }}
                  className="absolute top-[60%] -left-8 sm:-left-16 glass-strong border border-white/12 rounded-2xl px-4 py-3 shadow-[0_20px_40px_rgba(6,182,212,0.15)] flex items-center gap-3 backdrop-blur-md z-20 pointer-events-auto"
                >
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-lg shadow-[0_0_15px_rgba(6,182,212,0.3)]">
                    🤖
                  </div>
                  <div>
                    <div className="text-sm font-black font-display text-white">AI / ML</div>
                    <div className="text-[10px] text-white/50 font-mono tracking-wider uppercase">Enthusiast & Learner</div>
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>

          {/* RIGHT SIDE: Massive Typography + Storytelling Details (55% Width) */}
          <div className="flex flex-col order-1 lg:order-2 text-left z-10 lg:pl-16">

            {/* Huge Name Typography with slide-from-right animation */}
            <div className="flex flex-col leading-none tracking-tighter mb-12 select-none">
              <div className="overflow-hidden">
                <motion.h1
                  initial={{ x: "100%", opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.7 }}
                  className="font-display font-black text-[clamp(2.8rem,7vw,6.5rem)] text-white font-stretch-110"
                >
                  PRUTHVIRAJ
                </motion.h1>
              </div>
              <div className="overflow-hidden mt-3">
                <motion.h1
                  initial={{ x: "100%", opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.85 }}
                  className="font-display font-black text-[clamp(2.8rem,7vw,6.5rem)] gradient-text font-stretch-110"
                >
                  KOKATE
                </motion.h1>
              </div>
            </div>

            {/* Subtitle / Animated Typewriter Role */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.1 }}
              className="min-h-[2.5rem] flex items-center mb-8"
            >
              <span className="text-xl md:text-2xl font-light text-white/80 font-mono tracking-wide">
                🚀 <span className="text-blue-400 font-medium">{displayText}</span>
                <span className="inline-block w-[3px] h-6 bg-purple-400 ml-1.5 animate-pulse align-middle" />
              </span>
            </motion.div>

            {/* Description Paragraph */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.3 }}
              className="text-white/50 text-base md:text-lg leading-relaxed mb-14 max-w-xl font-light"
            >
              Computer Science Engineering student at <span className="text-white font-medium">MMCOE Pune</span>.
              Passionate about building technologies that combine robust Software Engineering with cutting-edge
              Artificial Intelligence to solve real-world complexities.
            </motion.p>

            {/* Action CTAs */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 1.5 }}
              className="flex flex-wrap gap-5"
            >
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary flex items-center gap-2 group shadow-[0_10px_20px_rgba(59,130,246,0.15)]"
              >
                View Projects
                <svg
                  className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform duration-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </motion.a>
              <motion.button
                onClick={triggerHireMeModal}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="btn-ghost flex items-center gap-2 group cursor-pointer text-white"
              >
                Contact Me
                <svg
                  className="w-4 h-4 transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform duration-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                  />
                </svg>
              </motion.button>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}

// Custom hook to handle high-performance organic micro-floating using requestAnimationFrame / pure CSS
function useScrollFloating(duration: number, delay: number) {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    let start: number | null = null;
    let animId: number;

    const animate = (timestamp: number) => {
      if (!start) start = timestamp;
      const progress = timestamp - start;
      const delayMs = delay * 1000;

      if (progress > delayMs) {
        const time = (progress - delayMs) / 1000;
        const value = Math.sin((time * 2 * Math.PI) / duration) * 8; // move up to 8px
        setOffset(value);
      }
      animId = requestAnimationFrame(animate);
    };

    animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, [duration, delay]);

  return offset;
}
