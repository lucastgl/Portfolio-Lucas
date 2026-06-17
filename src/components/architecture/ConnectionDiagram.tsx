"use client";

import { motion } from "motion/react";

function FrontendIcon() {
  return (
    <svg viewBox="0 0 64 64" width="44" height="44" fill="none">
      <rect x="8" y="28" width="48" height="28" rx="3" fill="#1E293B" stroke="#475569" strokeWidth="1.5" />
      <polygon points="32,4 56,28 8,28" fill="#22C55E" opacity="0.85" />
      <rect x="26" y="46" width="12" height="10" fill="#0F172A" />
      <rect x="18" y="56" width="28" height="3" rx="1.5" fill="#475569" />
      <rect x="24" y="34" width="16" height="2" rx="1" fill="#475569" />
      <rect x="20" y="38" width="24" height="2" rx="1" fill="#334155" />
    </svg>
  );
}

function BackendIcon() {
  return (
    <svg viewBox="0 0 64 64" width="44" height="44" fill="none">
      <rect x="8" y="12" width="48" height="40" rx="4" fill="#1E293B" stroke="#475569" strokeWidth="1.5" />
      <rect x="14" y="18" width="36" height="4" rx="2" fill="#22C55E" opacity="0.6" />
      <rect x="14" y="26" width="28" height="2" rx="1" fill="#334155" />
      <rect x="14" y="30" width="22" height="2" rx="1" fill="#334155" />
      <rect x="14" y="34" width="26" height="2" rx="1" fill="#334155" />
      <circle cx="46" cy="44" r="5" fill="#22C55E" opacity="0.8" />
      <path d="M43.5 44l2 2 4-4" stroke="#0F172A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function InMemoryIcon() {
  return (
    <svg viewBox="0 0 40 40" width="32" height="32" fill="none">
      <rect x="4" y="4" width="32" height="32" rx="4" fill="#1E293B" stroke="#475569" strokeWidth="1.5" />
      <path d="M10 14h20M10 20h14M10 26h16" stroke="#475569" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function DatabaseIcon() {
  return (
    <svg viewBox="0 0 64 64" width="40" height="40" fill="none">
      <ellipse cx="32" cy="16" rx="20" ry="8" fill="#1E293B" stroke="#334155" strokeWidth="1.5" />
      <path d="M12 16v12c0 4.4 9 8 20 8s20-3.6 20-8V16" fill="#141E2E" stroke="#334155" strokeWidth="1.5" />
      <path d="M12 28v12c0 4.4 9 8 20 8s20-3.6 20-8V28" fill="#0F1A2B" stroke="#334155" strokeWidth="1.5" />
      <ellipse cx="32" cy="40" rx="20" ry="8" fill="none" stroke="#334155" strokeWidth="1.5" />
    </svg>
  );
}

function AnimatedArrow({ label, sublabel, reverse = false }: { label: string; sublabel?: string; reverse?: boolean }) {
  return (
    <div className="flex flex-col items-center gap-1 px-2 min-w-[120px]">
      {sublabel && <span className="text-[10px] text-slate-500 font-mono">{sublabel}</span>}
      <div className="relative flex items-center w-28 h-4">
        <div className="h-px bg-gradient-to-r from-transparent via-[#22C55E] to-transparent w-full" />
        <motion.div
          className="absolute w-2 h-2 rounded-full bg-[#22C55E] shadow-[0_0_6px_#22C55E]"
          animate={{ left: reverse ? ["100%", "0%"] : ["0%", "100%"] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: "linear" }}
          style={{ top: "50%", transform: "translateY(-50%)" }}
        />
        <div className={`absolute ${reverse ? "left-0 rotate-180" : "right-0"} text-[#22C55E] text-[10px] leading-none`}>
          ▶
        </div>
      </div>
      <span className="text-[10px] text-[#22C55E] font-mono font-medium text-center">{label}</span>
    </div>
  );
}

function DashedArrow({ label }: { label?: string }) {
  return (
    <div className="flex flex-col items-center gap-1 px-2 min-w-[80px]">
      <div className="relative flex items-center w-16 h-4">
        <div className="h-px w-full border-t-2 border-dashed border-slate-700" />
        <div className="absolute right-0 text-slate-700 text-[10px] leading-none">▶</div>
      </div>
      {label && <span className="text-[10px] font-mono text-slate-600">{label}</span>}
    </div>
  );
}

export default function ConnectionDiagram() {
  return (
    <div className="space-y-20">
      {/* Current v1.0 */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-3 mb-8">
          <span className="w-2 h-2 rounded-full bg-[#22C55E] shrink-0" />
          <span className="text-xs font-semibold text-[#22C55E] tracking-widest uppercase">
            Current Architecture · v1.0
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4">
          {/* Frontend */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="bg-[#1E293B] border border-[#475569]/50 rounded-2xl p-5 w-44 text-center"
          >
            <div className="flex justify-center mb-3">
              <FrontendIcon />
            </div>
            <p className="text-sm font-semibold text-white">Next.js 16</p>
            <p className="text-[10px] text-slate-400 mt-0.5 mb-3">Server + Client Components</p>
            <div className="flex flex-col gap-1.5">
              <span className="text-[10px] px-2 py-0.5 rounded bg-violet-500/15 text-violet-300 border border-violet-500/20">Server Components</span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-blue-500/15 text-blue-300 border border-blue-500/20">Framer Motion</span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-indigo-500/15 text-indigo-300 border border-indigo-500/20">ISR · revalidate 3600</span>
            </div>
          </motion.div>

          {/* Arrows */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="flex flex-col gap-3"
          >
            <AnimatedArrow label="GET /api/experience" sublabel="request →" />
            <AnimatedArrow label="GET /api/skills" sublabel="← JSON response" reverse />
          </motion.div>

          {/* Backend */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="bg-[#1E293B] border border-[#475569]/50 rounded-2xl p-5 w-44 text-center"
          >
            <div className="flex justify-center mb-3">
              <BackendIcon />
            </div>
            <p className="text-sm font-semibold text-white">NestJS</p>
            <p className="text-[10px] text-slate-400 mt-0.5 mb-3">Clean Architecture</p>
            <div className="flex flex-col gap-1.5">
              <span className="text-[10px] px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/20">Domain Layer</span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-orange-500/15 text-orange-300 border border-orange-500/20">Use Cases</span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-slate-500/15 text-slate-300 border border-slate-500/20">In-Memory Repo</span>
            </div>
          </motion.div>

          {/* Arrow to data */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
          >
            <DashedArrow label="reads" />
          </motion.div>

          {/* In-Memory */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.4 }}
            className="bg-[#0B1120] border border-slate-700/50 border-dashed rounded-2xl p-4 w-36 text-center"
          >
            <div className="flex justify-center mb-2">
              <InMemoryIcon />
            </div>
            <p className="text-xs font-medium text-slate-400">In-Memory</p>
            <p className="text-[10px] text-slate-600 mt-0.5">TypeScript array</p>
          </motion.div>
        </div>
      </motion.div>

      {/* V2.0 */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="border border-slate-800 rounded-2xl p-8 bg-[#0B1120]/50"
      >
        <div className="flex items-center gap-3 mb-2">
          <span className="w-2 h-2 rounded-full bg-slate-600 shrink-0" />
          <span className="text-xs font-semibold text-slate-500 tracking-widest uppercase">Planned · v2.0</span>
          <span className="text-[10px] px-2 py-0.5 rounded-full border border-slate-700 text-slate-600 font-medium">
            Coming soon
          </span>
        </div>

        <p className="text-xs text-slate-600 mb-8 ml-5 leading-relaxed max-w-lg">
          Only one line changes in <code className="text-slate-500 font-mono">experience.module.ts</code>:{" "}
          <code className="text-slate-500 font-mono">useClass: InMemoryExperienceRepository</code> becomes{" "}
          <code className="text-slate-500 font-mono">useClass: TypeOrmExperienceRepository</code>.
          Domain, application, and presentation layers remain untouched.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 opacity-45">
          <div className="bg-[#0B1120] border border-slate-800 rounded-2xl p-4 w-36 text-center">
            <div className="flex justify-center mb-2">
              <DatabaseIcon />
            </div>
            <p className="text-xs font-medium text-slate-600">PostgreSQL</p>
            <p className="text-[10px] text-slate-700 mt-0.5">TypeORM</p>
          </div>

          <DashedArrow label="query" />

          <div className="bg-[#0B1120] border border-slate-800 rounded-2xl p-4 w-40 text-center">
            <div className="flex justify-center mb-2">
              <BackendIcon />
            </div>
            <p className="text-xs font-medium text-slate-600">NestJS</p>
            <p className="text-[10px] text-slate-700 mt-0.5">Same Clean Arch</p>
          </div>

          <DashedArrow label="HTTP" />

          <div className="bg-[#0B1120] border border-slate-800 rounded-2xl p-4 w-40 text-center">
            <div className="flex justify-center mb-2">
              <FrontendIcon />
            </div>
            <p className="text-xs font-medium text-slate-600">Next.js</p>
            <p className="text-[10px] text-slate-700 mt-0.5">Same components</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
