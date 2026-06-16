"use client";

import { motion } from "motion/react";

const jobs = [
  {
    role: "Tech Lead & Project Coordinator",
    company: "Tuki",
    period: "Sep 2024 – Present",
    location: "Argentina · Remote",
    highlights: [
      "Led architecture improvements and sprint coordination, defining technical direction across the engineering team.",
      "Planned and deployed a semantic search engine using vector embeddings (Supabase pgvector).",
      "Automated workflows with AI agents, reducing manual overhead and improving operational efficiency.",
      "Coordinated critical AWS integrations: DynamoDB, Glue, Athena, Cognito.",
      "Defined reusable frontend component standards to accelerate delivery timelines.",
    ],
    stack: ["TypeScript", "Nest.js", "React", "Next.js", "AWS", "Supabase", "DynamoDB", "LLMs"],
    current: true,
  },
  {
    role: "Full Stack Developer",
    company: "Multitravel.com",
    period: "Sep 2023 – Sep 2024",
    location: "Argentina · Hybrid",
    highlights: [
      "Coordinated regular release cycles in a Scrum team, managing stakeholder expectations.",
      "Led integration of external supplier APIs and microservice development.",
      "Introduced reusable component architecture that reduced new feature development time by ~30%.",
      "Deployed Strapi on AWS to centralize content management.",
      "Implemented Jest test suite to reduce regression risk.",
    ],
    stack: ["TypeScript", "Nest.js", "React", "Next.js", "MySQL", "Strapi", "AWS", "Zustand"],
    current: false,
  },
  {
    role: "Full Stack Developer",
    company: "Luxury Presence",
    period: "Dec 2022 – Sep 2023",
    location: "United States · Remote",
    highlights: [
      "Delivered 30+ pixel-perfect websites using Next.js, coordinating with international teams.",
      "Acted as technical point of contact between clients and the development team.",
      "Customized UX to match luxury brand identities with high design precision.",
    ],
    stack: ["TypeScript", "React", "Next.js", "Java", "Spring Boot", "Styled-components"],
    current: false,
  },
  {
    role: "Full Stack Developer",
    company: "Farmacity",
    period: "Oct 2020 – Jan 2023",
    location: "Buenos Aires · Remote",
    highlights: [
      "Built 20+ responsive pages using React.js with integrated tracking scripts.",
      "Created modular templates to accelerate campaign launch times.",
      "Developed microservices for supplier API connectivity.",
    ],
    stack: ["TypeScript", "React", "Java", "Spring Boot", "Styled-components"],
    current: false,
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-xs font-semibold text-[#22C55E] tracking-widest uppercase mb-4">
            Experience
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#F8FAFC] mb-12">
            Where I&apos;ve worked
          </h2>
        </motion.div>

        <div className="space-y-6">
          {jobs.map((job, i) => (
            <motion.div
              key={`${job.company}-${i}`}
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
                  <p className="text-xs text-[#64748B] mt-0.5">{job.location}</p>
                </div>
              </div>

              <ul className="space-y-2 mb-6">
                {job.highlights.map((h, j) => (
                  <li key={j} className="flex gap-3 text-sm text-[#94A3B8] leading-relaxed items-center">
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
      </div>
    </section>
  );
}
