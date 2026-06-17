import type { ExperienceItem } from "@/components/ExperienceList";
import { apiFetch } from "./client";

export function getExperiences(): Promise<ExperienceItem[]> {
  return apiFetch<ExperienceItem[]>("/api/experience", {
    next: { revalidate: 3600 },
  } as RequestInit);
}
