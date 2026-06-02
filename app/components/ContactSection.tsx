"use client";

import { motion } from "framer-motion";
import { FadeIn, RevealText } from "./AnimationUtils";
import ScrollIndicator from "./ScrollIndicator";
import { triggerHireMeModal } from "./HireMeModal";

const links = [
  {
    label: "Email",
    // value: "pkokate383@gmail.com",
    href: "mailto:pruthvirajkokate@gmail.com",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    color: "#3b82f6",
  },
  {
    label: "LinkedIn",
    // value: "linkedin.com/in/pruthvirajkokate",
    href: "https://www.linkedin.com/in/pruthviraj-kokate-8a71ab348",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
    color: "#0ea5e9",
  },
  {
    label: "GitHub",
    // value: "github.com/pruthvirajkokate",
    href: "https://github.com/pk-neural",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
      </svg>
    ),
    color: "#8b5cf6",
  },
  {
    label: "LeetCode",
    // value: "leetcode.com/pruthvirajkokate",
    href: "https://leetcode.com/u/Angrajkarna_coder/",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
      </svg>
    ),
    color: "#f97316",
  },
];

export default function ContactSection() {
  return (
    <section id="contact" className="relative pt-[200px] pb-52 overflow-hidden">
      {/* Background */}

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-violet-950/10 to-transparent pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[120px] bg-blue-900/15 pointer-events-none" />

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
            <h2 className="text-display font-display font-black text-white max-w-4xl mx-auto leading-none uppercase tracking-tighter">
              LET&apos;S BUILD THE <span className="gradient-text">FUTURE TOGETHER</span>
            </h2>
          </RevealText>
          <FadeIn delay={0.3}>
            <p className="mt-6 text-white/40 text-xl max-w-xl mx-auto leading-relaxed">
              Open to internships, collaborations, and building the future of AI.
              Let&apos;s connect.
            </p>
          </FadeIn>
        </div>

        {/* Links grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto mb-16">
          {links.map((link, i) => (
            <FadeIn key={link.label} delay={i * 0.1}>
              <motion.a
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                whileHover={{ y: -6, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="group relative block rounded-3xl glass border border-white/8 p-8 overflow-hidden transition-all duration-300 flex flex-col justify-center items-center text-center gap-4 min-h-[160px] w-full"
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement;
                  el.style.borderColor = `${link.color}40`;
                  el.style.boxShadow = `0 20px 60px ${link.color}20`;
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement;
                  el.style.borderColor = "rgba(255,255,255,0.08)";
                  el.style.boxShadow = "none";
                }}
              >
                {/* bg glow */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: `radial-gradient(circle at center, ${link.color}08, transparent 70%)` }}
                />

                {/* Icon */}
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 shadow-[0_0_15px_rgba(255,255,255,0.02)]"
                  style={{
                    background: `${link.color}12`,
                    color: link.color,
                    border: `1px solid ${link.color}20`,
                  }}
                >
                  {link.icon}
                </div>

                {/* Text */}
                <div className="flex flex-col items-center justify-center w-full text-center">
                  <span className="text-xs font-semibold text-white/60 group-hover:text-white uppercase tracking-[0.25em] font-mono leading-none transition-colors duration-300">
                    {link.label}
                  </span>
                </div>

                {/* Arrow */}
                <motion.div
                  className="absolute top-5 right-5 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-1.5 -translate-y-1.5 group-hover:translate-x-0 group-hover:translate-y-0"
                  style={{ color: link.color }}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7M17 7v10" />
                  </svg>
                </motion.div>
              </motion.a>
            </FadeIn>
          ))}
        </div>

        {/* CTA large button */}
        <FadeIn delay={0.5}>
          <div className="text-center">
            <motion.button
              onClick={triggerHireMeModal}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex items-center gap-8 px-10 py-5 rounded-full font-bold text-lg relative overflow-hidden group cursor-pointer text-white"
              style={{
                background: "linear-gradient(135deg, #3b82f6, #8b5cf6, #06b6d4)",
                boxShadow: "0 0 40px rgba(139,92,246,0.3)",
              }}
            >
              <motion.span
                className="absolute inset-0 rounded-full"
                animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                style={{
                  background:
                    "linear-gradient(270deg, #3b82f6, #8b5cf6, #06b6d4, #3b82f6)",
                  backgroundSize: "200% 200%",
                  opacity: 0.8,
                }}
              />
              <span className="relative z-10">Say Hello 👋</span>
              <svg className="w-5 h-5 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </motion.button>
          </div>
        </FadeIn>

        {/* Footer */}
        <FadeIn delay={0.7}>
          <div className="text-center mt-32 pt-8 border-t border-white/5">
            <p className="text-white/30 text-xs font-mono uppercase tracking-[0.2em]">
              Designed &amp; Developed by <span className="text-white font-black">Pruthviraj Kokate</span>
            </p>
            <p className="text-white/15 text-xs font-mono mt-2">
              Built with Next.js 15 · Framer Motion · Tailwind CSS · TypeScript
            </p>
          </div>
        </FadeIn>
      </motion.div>
    </section>
  );
}
