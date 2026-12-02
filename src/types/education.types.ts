export interface ExperienceEntry {
  id: string;
  title: string;
  company: string;
  date: string;
  description: string;
}

export interface EducationEntry {
  id: string;
  degree: string;
  institution: string;
  date: string;
  description: string;
}

export interface JourneyMilestone {
  id: string;
  phase: string;
  title: string;
  description: string;
  highlights: string[];
  icon: "terminal" | "layers" | "globe" | "cpu" | "cloud" | "folder" | "puzzle" | "box";
}
