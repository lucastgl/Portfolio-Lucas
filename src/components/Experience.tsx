import { getExperiences } from "@/lib/api/experience";
import ExperienceList from "./ExperienceList";

export default async function Experience() {
  const jobs = await getExperiences();

  return (
    <section id="experience" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <p className="text-xs font-semibold text-[#22C55E] tracking-widest uppercase mb-4">
          Experience
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-[#F8FAFC] mb-12">
          Where I&apos;ve worked
        </h2>
        <ExperienceList jobs={jobs} />
      </div>
    </section>
  );
}
