"use client";

import { motion } from "motion/react";

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  country: string;
  format: string;
  highlights: string[];
  stack: string[];
  current: boolean;
}

export default function ExperienceList({ jobs }: { jobs: ExperienceItem[] }) {
  return (
    <div className="space-y-6">
      {jobs.map((job, i) => (
        <motion.div
          key={job.id}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45, delay: i * 0.08 }}
          whileHover={{ y: -2 }}
          className="group bg-[#1E293B] border border-[#475569]/40 hover:border-[#22C55E]/40 rounded-2xl p-6 md:p-8 transition-colors duration-300 cursor-default"
        >
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-5">
            <div>
              <div className="flex items-center gap-3 mb-1">
                <h3 className="text-lg font-semibold text-[#F8FAFC]">
                  {job.role}
                </h3>
                {job.current && (
                  <span className="text-xs px-2 py-0.5 rounded-full bg-[#22C55E]/15 text-[#22C55E] font-medium border border-[#22C55E]/20">
                    Current
                  </span>
                )}
              </div>
              <p className="text-[#22C55E] font-medium text-sm">{job.company}</p>
            </div>
            <div className="text-right shrink-0">
              <p className="text-sm text-[#94A3B8]">{job.period}</p>
              <p className="text-xs text-[#64748B] mt-0.5">
                {job.country} · {job.format}
              </p>
            </div>
          </div>

          <ul className="space-y-2 mb-6">
            {job.highlights.map((h, j) => (
              <li
                key={j}
                className="flex gap-3 text-sm text-[#94A3B8] leading-relaxed items-center"
              >
                <span className="text-[#22C55E] shrink-0">›</span>
                {h}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-2">
            {job.stack.map((tech) => (
              <span
                key={tech}
                className="text-xs px-2.5 py-1 rounded-md bg-[#0F172A] border border-[#475569]/50 text-[#64748B] font-mono"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
