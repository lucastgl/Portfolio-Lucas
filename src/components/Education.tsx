"use client";

import { motion } from "motion/react";

const education = [
  {
    degree: "B.S. in Information Systems",
    institution: "UADE",
    period: "2024 – Present",
    status: "In progress",
  },
  {
    degree: "Electronic Engineering (incomplete)",
    institution: "UTN",
    period: "2018 – 2021",
    status: null,
  },
];

export default function Education() {
  return (
    <section id="education" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-xs font-semibold text-[#22C55E] tracking-widest uppercase mb-4">
            Education
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#F8FAFC] mb-12">
            Academic background
          </h2>
        </motion.div>

        <div className="space-y-4">
          {education.map((edu, i) => (
            <motion.div
              key={edu.institution}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="flex flex-col sm:flex-row sm:items-center justify-between bg-[#1E293B] border border-[#475569]/40 rounded-xl px-6 py-5 gap-2"
            >
              <div>
                <div className="flex items-center gap-3 mb-0.5">
                  <h3 className="font-semibold text-[#F8FAFC]">{edu.degree}</h3>
                  {edu.status && (
                    <span className="text-xs px-2 py-0.5 rounded-full bg-[#22C55E]/15 text-[#22C55E] border border-[#22C55E]/20 font-medium">
                      {edu.status}
                    </span>
                  )}
                </div>
                <p className="text-sm text-[#22C55E]">{edu.institution}</p>
              </div>
              <p className="text-sm text-[#64748B] shrink-0">{edu.period}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
