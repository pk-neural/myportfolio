"use client";

import { motion } from "framer-motion";

interface ScrollIndicatorProps {
  text: string;
}

export default function ScrollIndicator({ text }: ScrollIndicatorProps) {
  return (
    <div className="w-full flex flex-col items-center justify-center py-28 lg:py-32 select-none pointer-events-none relative z-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, margin: "-120px" }}
        transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col items-center gap-4"
      >
        {/* Indicator Text */}
        <span className="text-[10px] text-white/30 font-mono tracking-[0.3em] uppercase flex items-center gap-1.5 mb-1">
          <span className="text-[12px] text-blue-400 font-light leading-none animate-bounce">↓</span>
          {text}
        </span>
        
        {/* Vertical Line Track (Height: 80px) */}
        <div className="w-[1.5px] h-20 bg-white/5 relative overflow-hidden rounded-full shadow-[0_0_15px_rgba(255,255,255,0.05)]">
          {/* Inner animated glowing line - White to Electric Blue Gradient */}
          <motion.div
            className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-white via-blue-400 to-cyan-400"
            initial={{ y: "-100%" }}
            whileInView={{ y: "0%" }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          />

          {/* Glowing dot moving downward repeatedly */}
          <motion.div
            className="absolute left-1/2 -translate-x-1/2 w-[3px] h-[3px] rounded-full bg-white shadow-[0_0_8px_#3b82f6,0_0_15px_#06b6d4]"
            animate={{
              y: ["0px", "80px"],
              opacity: [0, 1, 1, 0],
            }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </div>
      </motion.div>
    </div>
  );
}
