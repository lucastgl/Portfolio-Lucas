"use client";

import { motion } from "motion/react";

const principles = [
  {
    letter: "S",
    name: "Single Responsibility",
    color: "text-blue-400",
    bg: "bg-blue-500/10 border-blue-500/20",
    description:
      "Each class has exactly one reason to change.",
    evidence: [
      { label: "ExperienceController", detail: "only handles HTTP — no business logic" },
      { label: "GetExperiencesUseCase", detail: "only orchestrates the data flow" },
      { label: "InMemoryExperienceRepository", detail: "only provides data access" },
      { label: "ExperienceResponseDto", detail: "only maps entities to API shape" },
    ],
  },
  {
    letter: "O",
    name: "Open / Closed",
    color: "text-emerald-400",
    bg: "bg-emerald-500/10 border-emerald-500/20",
    description:
      "Open for extension, closed for modification.",
    evidence: [
      { label: "Adding a DB", detail: "requires a new TypeOrmExperienceRepository class" },
      { label: "Zero modifications", detail: "to Controller, UseCase, or Entity" },
      { label: "The module", detail: "wires the new class with one line change" },
    ],
  },
  {
    letter: "L",
    name: "Liskov Substitution",
    color: "text-violet-400",
    bg: "bg-violet-500/10 border-violet-500/20",
    description:
      "Derived classes must be substitutable for their abstractions.",
    evidence: [
      { label: "InMemoryExperienceRepository", detail: "implements ExperienceRepository" },
      { label: "TypeOrmExperienceRepository", detail: "will implement the same interface" },
      { label: "GetExperiencesUseCase", detail: "works identically with either implementation" },
    ],
  },
  {
    letter: "I",
    name: "Interface Segregation",
    color: "text-amber-400",
    bg: "bg-amber-500/10 border-amber-500/20",
    description:
      "Clients should not depend on interfaces they don't use.",
    evidence: [
      { label: "ExperienceRepository", detail: "only exposes findAll() — no write operations" },
      { label: "SkillsRepository", detail: "separate interface, not merged with ExperienceRepository" },
      { label: "Symbol DI tokens", detail: "EXPERIENCE_REPOSITORY and SKILLS_REPOSITORY are isolated" },
    ],
  },
  {
    letter: "D",
    name: "Dependency Inversion",
    color: "text-rose-400",
    bg: "bg-rose-500/10 border-rose-500/20",
    description:
      "High-level modules depend on abstractions, not implementations.",
    evidence: [
      { label: "@Inject(EXPERIENCE_REPOSITORY)", detail: "injects the interface, not the class" },
      { label: "GetExperiencesUseCase", detail: "never imports InMemoryExperienceRepository" },
      { label: "NestJS DI container", detail: "resolves the concrete class at runtime" },
    ],
  },
];

const layers = [
  {
    name: "Domain",
    color: "border-emerald-500/40 bg-emerald-500/5",
    label: "text-emerald-400",
    items: ["experience.entity.ts", "skill-category.entity.ts", "experience.repository.ts (interface)", "skills.repository.ts (interface)"],
    desc: "Pure TypeScript. No NestJS decorators, no DB drivers, no HTTP. The core business rules.",
  },
  {
    name: "Application",
    color: "border-amber-500/40 bg-amber-500/5",
    label: "text-amber-400",
    items: ["get-experiences.use-case.ts", "get-skills.use-case.ts"],
    desc: "Orchestrates domain objects. Depends only on Domain. Could run in any framework.",
  },
  {
    name: "Infrastructure",
    color: "border-orange-500/40 bg-orange-500/5",
    label: "text-orange-400",
    items: ["in-memory-experience.repository.ts", "in-memory-skills.repository.ts"],
    desc: "Implements domain interfaces with concrete tech. The only layer that changes when switching databases.",
  },
  {
    name: "Presentation",
    color: "border-blue-500/40 bg-blue-500/5",
    label: "text-blue-400",
    items: ["experience.controller.ts", "skills.controller.ts", "experience-response.dto.ts", "skills-response.dto.ts"],
    desc: "HTTP layer. Translates between requests and the application layer. Never contains business logic.",
  },
];

export default function SolidSection() {
  return (
    <div className="space-y-16">
      {/* SOLID */}
      <div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mb-8"
        >
          <p className="text-xs font-semibold text-[#22C55E] tracking-widest uppercase mb-2">Design Principles</p>
          <h3 className="text-2xl font-bold text-white">
            SOLID — applied to this project
          </h3>
        </motion.div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
          {principles.map((p, i) => (
            <motion.div
              key={p.letter}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className={`border rounded-xl p-5 ${p.bg}`}
            >
              <div className="flex items-center gap-3 mb-3">
                <span className={`text-3xl font-black ${p.color}`}>{p.letter}</span>
                <div>
                  <p className="text-sm font-semibold text-white leading-tight">{p.name}</p>
                  <p className="text-[10px] text-slate-500 mt-0.5">{p.description}</p>
                </div>
              </div>
              <ul className="space-y-1.5">
                {p.evidence.map((e) => (
                  <li key={e.label} className="flex gap-2 text-xs text-slate-400">
                    <span className="text-[#22C55E] shrink-0 mt-0.5">›</span>
                    <span>
                      <code className="text-slate-300 font-mono text-[10px]">{e.label}</code>
                      {" "}— {e.detail}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Clean Architecture Layers */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
      >
        <p className="text-xs font-semibold text-[#22C55E] tracking-widest uppercase mb-2">Clean Architecture</p>
        <h3 className="text-2xl font-bold text-white mb-8">
          Four layers, zero coupling
        </h3>

        <div className="grid sm:grid-cols-2 gap-4">
          {layers.map((layer, i) => (
            <motion.div
              key={layer.name}
              initial={{ opacity: 0, x: i % 2 === 0 ? -16 : 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className={`border rounded-xl p-5 ${layer.color}`}
            >
              <p className={`text-xs font-bold tracking-widest uppercase mb-1 ${layer.label}`}>
                {layer.name}
              </p>
              <p className="text-xs text-slate-500 mb-3 leading-relaxed">{layer.desc}</p>
              <div className="flex flex-col gap-1">
                {layer.items.map((item) => (
                  <span key={item} className="text-[10px] text-slate-400 font-mono bg-black/20 px-2 py-0.5 rounded">
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
