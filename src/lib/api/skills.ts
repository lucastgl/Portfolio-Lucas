import type { SkillCategory } from "@/components/SkillsGrid";
import { apiFetch } from "./client";

export function getSkills(): Promise<SkillCategory[]> {
  return apiFetch<SkillCategory[]>("/api/skills", {
    next: { revalidate: 3600 },
  } as RequestInit);
}
