"use client";

import { motion, type Transition } from "motion/react";

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay, ease: "easeOut" } satisfies Transition,
});

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden">
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(#F8FAFC 1px, transparent 1px), linear-gradient(90deg, #F8FAFC 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-[#22C55E]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-3xl w-full text-center">
        <motion.p {...fadeUp(0.1)} className="text-sm font-medium text-[#22C55E] tracking-widest uppercase mb-6">
          Every system can be improved when examined critically.
        </motion.p>

        <motion.h1 {...fadeUp(0.2)} className="text-5xl md:text-7xl font-bold tracking-tight text-[#F8FAFC] leading-[1.05] mb-4">
          Lucas
          <br />
          <span className="text-[#22C55E]">García Lauman</span>
        </motion.h1>

        <motion.p {...fadeUp(0.35)} className="text-lg md:text-xl text-[#94A3B8] font-light mt-6 mb-4">
          Full Stack Developer · Tech Lead · Technical PM
        </motion.p>

        <motion.p {...fadeUp(0.45)} className="text-base text-[#64748B] max-w-xl mx-auto leading-relaxed mb-10">
          4+ years building digital products at the intersection of engineering,
          data, and business. TypeScript, React, Next.js, Nest.js, AWS.
        </motion.p>

        <motion.div {...fadeUp(0.55)} className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#experience"
            className="px-8 py-3 rounded-full bg-[#22C55E] text-[#0F172A] font-semibold text-sm hover:bg-[#16A34A] transition-colors duration-200 cursor-pointer"
          >
            View Experience
          </a>
          <a
            href="#contact"
            className="px-8 py-3 rounded-full border border-[#475569] text-[#F8FAFC] font-medium text-sm hover:border-[#22C55E] hover:text-[#22C55E] transition-all duration-200 cursor-pointer"
          >
            Contact Me
          </a>
        </motion.div>

        <motion.div
          {...fadeUp(0.65)}
          className="flex items-center justify-center gap-2 mt-10 text-sm text-[#64748B]"
        >
          <span className="w-2 h-2 rounded-full bg-[#22C55E] animate-pulse" />
          Argentina · Remote / Hybrid
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-[#475569] tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-8 bg-gradient-to-b from-[#475569] to-transparent"
        />
      </motion.div>
    </section>
  );
}
