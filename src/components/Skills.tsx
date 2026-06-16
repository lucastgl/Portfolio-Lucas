import { getSkills } from "@/lib/api/skills";
import SkillsGrid from "./SkillsGrid";

export default async function Skills() {
  const categories = await getSkills();

  return (
    <section id="skills" className="py-24 px-6 bg-[#0B1120]">
      <div className="max-w-5xl mx-auto">
        <p className="text-xs font-semibold text-[#22C55E] tracking-widest uppercase mb-4">
          Skills
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-[#F8FAFC] mb-12">
          Technical toolkit
        </h2>
        <SkillsGrid categories={categories} />
      </div>
    </section>
  );
}
