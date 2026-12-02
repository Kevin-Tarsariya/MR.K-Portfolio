export type ProjectStatus = "Completed" | "Live" | "In Progress";

export type ProjectCategory = "All" | "Web" | "React js";

export interface ProjectGalleryItem {
  src: string;
  alt: string;
  caption?: string;
}

export interface ProjectGithubLinks {
  frontend?: string;
  backend?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  shortDescription: string;
  detailedExplanation: string;
  category: Exclude<ProjectCategory, "All">;
  technologies: string[];
  status: ProjectStatus;
  previewImage: string;
  gallery: ProjectGalleryItem[];
  github: ProjectGithubLinks;
  liveUrl?: string;
  featured: boolean;
}
