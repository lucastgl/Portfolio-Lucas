"use client";

import { motion } from "motion/react";

const stats = [
  { value: "4+", label: "Years of experience" },
  { value: "30+", label: "Projects shipped" },
  { value: "4", label: "Companies" },
  { value: "100%", label: "Remote-ready" },
];

export default function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-xs font-semibold text-[#22C55E] tracking-widest uppercase mb-4">
            About
          </p>
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#F8FAFC] leading-tight mb-6">
                Engineering depth,
                <br />
                product vision.
              </h2>
              <p className="text-[#94A3B8] leading-relaxed mb-4">
                I&apos;m a Full Stack Developer and Technical PM with 4+ years
                of experience delivering digital products at the intersection of
                engineering, data, and business.
              </p>
              <p className="text-[#94A3B8] leading-relaxed">
                I work hands-on across the full stack — TypeScript, React,
                Next.js, Nest.js, Node.js, and AWS. I also lead cross-functional
                teams in remote, agile environments, combining execution depth
                with product vision: I can architect a scalable backend, define
                a roadmap, align stakeholders, and ship.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="bg-[#1E293B] border border-[#475569]/40 rounded-xl p-6"
                >
                  <p className="text-3xl font-bold text-[#22C55E] mb-1">
                    {stat.value}
                  </p>
                  <p className="text-sm text-[#64748B]">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
