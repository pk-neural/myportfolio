"use client";

import { motion } from "framer-motion";
import { FadeIn, RevealText, StaggerContainer, staggerItem } from "./AnimationUtils";
import ScrollIndicator from "./ScrollIndicator";

const certs = [
  {
    title: "AI & Machine Learning",
    issuer: "IIT Indore × Intellipaat",
    desc: "Comprehensive program covering ML algorithms, deep learning, neural networks, NLP, and computer vision.",
    icon: "🤖",
    color: "#3b82f6",
    gradient: "from-blue-600/15 to-violet-600/5",
    badge: "IIT Certified",
    year: "2024",
  },
  {
    title: "Full Stack Development",
    issuer: "Fundamentals Certification",
    desc: "End-to-end web development including React, Node.js, databases, REST APIs, and modern deployment practices.",
    icon: "💻",
    color: "#34d399",
    gradient: "from-emerald-600/15 to-cyan-600/5",
    badge: "Verified",
    year: "2023",
  },
  {
    title: "Data Science & Gen AI",
    issuer: "Continuous Learning",
    desc: "Ongoing upskilling in Data Science pipelines, LLMs, prompt engineering, RAG systems, and Generative AI.",
    icon: "✨",
    color: "#a78bfa",
    gradient: "from-violet-600/15 to-purple-600/5",
    badge: "Active Learner",
    year: "2025",
  },
];

export default function CertificationsSection() {
  return (
    <section id="certifications" className="relative py-44 overflow-hidden">
      {/* Background */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-900/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-violet-900/10 rounded-full blur-[100px] pointer-events-none" />



      <motion.div
        initial={{ opacity: 0.7, filter: "blur(6px)", scale: 0.97 }}
        whileInView={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
        viewport={{ once: false, margin: "-120px" }}
        transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
        className="section-container relative z-10"
      >
        {/* Header */}
        <div className="text-center mb-28">
          <RevealText>
            <h2 className="text-display font-display font-black text-white">
              Certified &amp;{" "}
              <span className="gradient-text">Verified</span>
            </h2>
          </RevealText>
          <FadeIn delay={0.3}>
            <p className="mt-4 text-white/40 text-lg max-w-xl mx-auto">
              Credentials that validate my commitment to continuous learning.
            </p>
          </FadeIn>
        </div>

        {/* Cards */}
        <StaggerContainer className="grid md:grid-cols-3 gap-8 lg:gap-10" staggerDelay={0.15}>
          {certs.map((cert) => (
            <motion.div key={cert.title} variants={staggerItem} className="h-full">
              <motion.div
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className={"relative h-full rounded-[40px] glass border-2 border-white/15 p-10 sm:p-12 overflow-hidden group cursor-default flex flex-col justify-between gap-10 bg-gradient-to-br " + cert.gradient}
                style={{
                  boxShadow: `0 0 0 1px rgba(255,255,255,0.05)`,
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.boxShadow = `0 20px 60px ${cert.color}20, 0 0 0 1px ${cert.color}25`;
                  (e.currentTarget as HTMLDivElement).style.borderColor = `${cert.color}30`;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.boxShadow = `0 0 0 1px rgba(255,255,255,0.05)`;
                  (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(255,255,255,0.08)";
                }}
              >
                {/* Top accent bar */}
                <div
                  className="absolute top-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: `linear-gradient(to right, transparent, ${cert.color}, transparent)` }}
                />

                {/* Year badge */}
                <div className="flex items-center justify-between mb-4 w-full pt-4 px-2">
                  <span
                    className="text-xs font-mono px-3 py-1 rounded-full font-bold"
                    style={{
                      color: cert.color,
                      background: `${cert.color}15`,
                      border: `1px solid ${cert.color}30`,
                    }}
                  >
                    {cert.badge}
                  </span>
                  <span className="text-xs text-white/30 font-mono">{cert.year}</span>
                </div>

                {/* Content block grouped at the bottom */}
                <div className="flex flex-col mt-auto w-full">
                  {/* Icon */}
                  <motion.div
                    className="text-5xl mb-4"
                    animate={{ y: [0, -4, 0] }}
                    transition={{ duration: 3 + Math.random(), repeat: Infinity, ease: "easeInOut" }}
                  >
                    {cert.icon}
                  </motion.div>

                  {/* Content */}
                  <h3 className="font-display font-bold text-xl text-white mb-1.5">{cert.title}</h3>
                  <div
                    className="text-xs font-mono font-medium mb-3"
                    style={{ color: cert.color }}
                  >
                    {cert.issuer}
                  </div>
                  <p className="text-sm text-white/50 leading-relaxed font-sans font-light">{cert.desc}</p>
                </div>

                {/* Corner glow */}
                <div
                  className="absolute bottom-0 right-0 w-32 h-32 rounded-full blur-2xl opacity-0 group-hover:opacity-30 transition-opacity duration-500"
                  style={{ background: cert.color }}
                />
              </motion.div>
            </motion.div>
          ))}
        </StaggerContainer>
      </motion.div>
    </section>
  );
}
