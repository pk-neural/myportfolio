"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Dispatch globally to open the modal
export function triggerHireMeModal() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("open-hire-me-modal"));
  }
}

export default function HireMeModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    org: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    window.addEventListener("open-hire-me-modal", handleOpen);
    return () => window.removeEventListener("open-hire-me-modal", handleOpen);
  }, []);

  // Prevent scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const copyEmail = () => {
    navigator.clipboard.writeText("pruthvirajkokate@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      alert("Please fill in the required fields.");
      return;
    }
    setStatus("sending");

    // Simulate high-performance submission
    setTimeout(() => {
      setStatus("success");
      setTimeout(() => {
        setIsOpen(false);
        setStatus("idle");
        setFormData({ name: "", email: "", phone: "", org: "", subject: "", message: "" });
      }, 2000);
    }, 1500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 overflow-y-auto">
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/70 backdrop-blur-xl z-0"
          />

          {/* Glowing Ambient Light in the background of Modal */}
          <div className="absolute w-[450px] h-[450px] bg-blue-600/10 rounded-full blur-[100px] pointer-events-none z-10" />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 30 }}
            transition={{ type: "spring", damping: 25, stiffness: 220 }}
            className="relative w-full max-w-2xl bg-[rgba(10,15,30,0.7)] backdrop-blur-2xl border border-white/10 rounded-[32px] overflow-hidden shadow-[0_30px_70px_rgba(0,0,0,0.5),0_0_50px_rgba(59,130,246,0.15)] z-20 flex flex-col max-h-[90vh]"
          >
            {/* Header Area */}
            <div className="p-6 md:p-8 flex items-start justify-between border-b border-white/5 relative z-10">
              <div>
                <h3 className="text-2xl md:text-3xl font-display font-black text-white leading-none uppercase tracking-tight">
                  <span className="gradient-text">WORK TOGETHER</span>
                </h3>
                <p className="text-white/50 text-xs md:text-sm mt-3 leading-relaxed max-w-lg font-light">
                  Interested in internships, collaborations, AI projects, frontend development, or innovative software solutions? Let&apos;s connect.
                </p>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="w-10 h-10 rounded-full bg-white/5 border border-white/5 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-all duration-300"
                aria-label="Close modal"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Scrollable Form Body */}
            <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6 custom-scrollbar relative z-10">
              <form onSubmit={handleSend} className="grid grid-cols-1 md:grid-cols-2 gap-4">

                {/* Full Name */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-mono uppercase tracking-wider text-white/40">Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="Pruthviraj Kokate"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl bg-white/5 border border-white/8 text-white text-sm placeholder-white/20 focus:outline-none focus:border-blue-500/50 transition-colors"
                  />
                </div>

                {/* Email Address */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-mono uppercase tracking-wider text-white/40">Email Address *</label>
                  <input
                    type="email"
                    required
                    placeholder="name@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl bg-white/5 border border-white/8 text-white text-sm placeholder-white/20 focus:outline-none focus:border-blue-500/50 transition-colors"
                  />
                </div>

                {/* Phone Number */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-mono uppercase tracking-wider text-white/40">Phone Number</label>
                  <input
                    type="tel"
                    placeholder="+91 XXXXX XXXXX"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl bg-white/5 border border-white/8 text-white text-sm placeholder-white/20 focus:outline-none focus:border-blue-500/50 transition-colors"
                  />
                </div>

                {/* Organization */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-mono uppercase tracking-wider text-white/40">Organization / Company</label>
                  <input
                    type="text"
                    placeholder="MMCOE / TechCorp"
                    value={formData.org}
                    onChange={(e) => setFormData({ ...formData, org: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl bg-white/5 border border-white/8 text-white text-sm placeholder-white/20 focus:outline-none focus:border-blue-500/50 transition-colors"
                  />
                </div>

                {/* Subject */}
                <div className="flex flex-col gap-1.5 md:col-span-2">
                  <label className="text-[11px] font-mono uppercase tracking-wider text-white/40">Subject</label>
                  <input
                    type="text"
                    placeholder="AI Internship Opportunities / Collaboration Project"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl bg-white/5 border border-white/8 text-white text-sm placeholder-white/20 focus:outline-none focus:border-blue-500/50 transition-colors"
                  />
                </div>

                {/* Message */}
                <div className="flex flex-col gap-1.5 md:col-span-2">
                  <label className="text-[11px] font-mono uppercase tracking-wider text-white/40">Message *</label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Hi Pruthviraj, I noticed your portfolio and achievements..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl bg-white/5 border border-white/8 text-white text-sm placeholder-white/20 focus:outline-none focus:border-blue-500/50 transition-colors resize-none"
                  />
                </div>

                {/* Status Indicator */}
                <div className="md:col-span-2 flex items-center justify-between pt-2">
                  <button
                    type="submit"
                    disabled={status !== "idle"}
                    className="px-6 py-3 rounded-2xl font-semibold bg-gradient-to-r from-blue-600 to-indigo-600 hover:shadow-lg hover:shadow-blue-500/20 text-white text-sm flex items-center gap-2 group transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {status === "idle" && (
                      <>
                        Send Message
                        <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                      </>
                    )}
                    {status === "sending" && (
                      <>
                        Sending...
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      </>
                    )}
                    {status === "success" && (
                      <>
                        Message Sent!
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </>
                    )}
                  </button>

                  {/* Resume PDF Download button */}
                  <a
                    href="/resume.pdf"
                    download="Pruthviraj_Kokate_Resume.pdf"
                    className="px-5 py-3 rounded-2xl font-mono text-xs text-white/60 hover:text-white bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/10 flex items-center gap-2 transition-all duration-300"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    Download Resume
                  </a>
                </div>
              </form>

              {/* Quick Connect & Links Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-6 border-t border-white/5">

                {/* Quick Copy Email Button */}
                <button
                  onClick={copyEmail}
                  className="w-full flex items-center justify-between px-4 py-3.5 rounded-2xl bg-white/3 hover:bg-white/5 border border-white/5 hover:border-white/8 text-left transition-all duration-300"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-[10px] font-mono uppercase tracking-wider text-white/30">Quick Email</p>
                      <p className="text-xs text-white/80 font-sans mt-0.5">pruthvirajkokate@gmail.com</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono text-blue-400 px-2 py-0.5 bg-blue-500/10 border border-blue-500/20 rounded-md">
                    {copied ? "Copied" : "Copy"}
                  </span>
                </button>

                {/* Social links grid */}
                <div className="flex gap-2">
                  {/* LinkedIn */}
                  <a
                    href="https://linkedin.com/in/pruthvirajkokate"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex flex-col justify-center items-center p-2 rounded-2xl bg-white/3 hover:bg-[#0077b5]/10 border border-white/5 hover:border-[#0077b5]/20 group transition-all duration-300"
                  >
                    <svg className="w-5 h-5 text-white/40 group-hover:text-[#0077b5] transition-colors" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                    </svg>
                    <span className="text-[9px] font-mono uppercase tracking-wider text-white/20 mt-1">LinkedIn</span>
                  </a>

                  {/* GitHub */}
                  <a
                    href="https://github.com/pruthvirajkokate"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex flex-col justify-center items-center p-2 rounded-2xl bg-white/3 hover:bg-white/10 border border-white/5 hover:border-white/10 group transition-all duration-300"
                  >
                    <svg className="w-5 h-5 text-white/40 group-hover:text-white transition-colors" fill="currentColor" viewBox="0 0 24 24">
                      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
                    </svg>
                    <span className="text-[9px] font-mono uppercase tracking-wider text-white/20 mt-1">GitHub</span>
                  </a>

                  {/* LeetCode */}
                  <a
                    href="https://leetcode.com/pruthvirajkokate"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex flex-col justify-center items-center p-2 rounded-2xl bg-white/3 hover:bg-[#ffa116]/10 border border-white/5 hover:border-[#ffa116]/20 group transition-all duration-300"
                  >
                    <svg className="w-5 h-5 text-white/40 group-hover:text-[#ffa116] transition-colors" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M16.102 17.93l-2.69-2.69c-.43-.43-.43-1.129 0-1.559l4.577-4.577c.43-.43 1.129-.43 1.559 0l2.69 2.69c.43.43.43 1.129 0 1.559l-4.577 4.577c-.43.43-1.129.43-1.559 0zm-7.683-1.559c-.43.43-1.129.43-1.559 0L4.17 13.68c-.43-.43-.43-1.129 0-1.559l4.577-4.577c.43-.43 1.129-.43 1.559 0l2.69 2.69c.43.43.43 1.129 0 1.559l-4.577 4.577zm1.189-9.15l2.69 2.69c.43.43.43 1.129 0 1.559l-4.577 4.577c-.43.43-1.129.43-1.559 0L3.473 13.36c-.43-.43-.43-1.129 0-1.559l4.577-4.577c.43-.43 1.129-.43 1.559 0z" />
                    </svg>
                    <span className="text-[9px] font-mono uppercase tracking-wider text-white/20 mt-1">LeetCode</span>
                  </a>
                </div>

              </div>
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
