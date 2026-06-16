import ExperienceList, { ExperienceItem } from "./ExperienceList";

async function getExperiences(): Promise<ExperienceItem[]> {
  try {
    const res = await fetch("http://localhost:3001/api/experience", {
      next: { revalidate: 3600 },
    });
    if (!res.ok) throw new Error("API error");
    return res.json();
  } catch {
    return [];
  }
}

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
