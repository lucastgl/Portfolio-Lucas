"use client";

import { motion } from "motion/react";

export interface SkillCategory {
  id: string;
  label: string;
  skills: string[];
}

export default function SkillsGrid({ categories }: { categories: SkillCategory[] }) {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {categories.map((cat, i) => (
        <motion.div
          key={cat.id}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.4, delay: i * 0.07 }}
          className="bg-[#1E293B] border border-[#475569]/40 rounded-xl p-6"
        >
          <h3 className="text-xs font-semibold text-[#22C55E] tracking-widest uppercase mb-4">
            {cat.label}
          </h3>
          <div className="flex flex-wrap gap-2">
            {cat.skills.map((skill) => (
              <span
                key={skill}
                className="text-xs px-2.5 py-1 rounded-md bg-[#0F172A] border border-[#475569]/40 text-[#94A3B8] font-mono"
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
