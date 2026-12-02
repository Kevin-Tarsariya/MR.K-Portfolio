export type SkillCategory =
  | "All"
  | "Frontend Development"
  | "Backend Development"
  | "Cloud Computing"
  | "Databases"
  | "Tools & DevOps"
  | "Professional & Soft Skills";

export interface SkillEntry {
  name: string;
  level: string;
}

export interface SkillGroup {
  category: Exclude<SkillCategory, "All">;
  subtitle: string;
  color: string;
  icon: string;
  skills: SkillEntry[];
}
