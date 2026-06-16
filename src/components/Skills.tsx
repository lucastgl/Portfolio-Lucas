"use client";

import { motion } from "motion/react";

const categories = [
  {
    label: "Frontend",
    skills: ["React", "Next.js", "TypeScript", "Tailwind", "Redux", "Zustand", "Styled-components"],
  },
  {
    label: "Backend",
    skills: ["Nest.js", "Node.js", "REST APIs", "Microservices", "Java", "Spring Boot"],
  },
  {
    label: "Data & AI",
    skills: ["AWS DynamoDB", "AWS Glue", "AWS Athena", "AWS Cognito", "Supabase", "pgvector", "LLMs", "AI Agents"],
  },
  {
    label: "Databases",
    skills: ["MySQL", "PostgreSQL", "DynamoDB", "Supabase"],
  },
  {
    label: "Testing",
    skills: ["Jest","React Testing Library", "Postman", "DataDog", "Sentry"],
  },
  {
    label: "PM & Process",
    skills: ["Scrum", "Agile", "PMI", "Jira", "Notion", "Backlog Management", "Technical Documentation"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 bg-[#0B1120]">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-xs font-semibold text-[#22C55E] tracking-widest uppercase mb-4">
            Skills
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#F8FAFC] mb-12">
            Technical toolkit
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.label}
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
      </div>
    </section>
  );
}
