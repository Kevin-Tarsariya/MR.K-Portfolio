export interface PersonalInfo {
  name: string;
  roles: string[];
  bio: string;
  email: string;
  location: string;
  about: {
    long: string;
    passion: string;
  };
  social: {
    github: string;
    linkedin: string;
  };
}

export interface ProfileData {
  brand: string;
  brandSubtitle: string;
  name: string;
  title: string;
  roles: string[];
  level: string;
  course: string;
  college: string;
  location: string;
  tagline: string;
  heroGreeting: string;
  heroDescription: string;
  shortIntro: string;
  aboutTitle: string;
  aboutIntro: string;
  aboutPassion: string;
  aboutTraits: AboutTrait[];
  professionalDirection: string[];
  email: string;
  github: string;
  linkedin: string;
  resumePath: string;
  resumeAvailable: boolean;
  resumeNote: string;
}

export interface AboutTrait {
  id: string;
  title: string;
  description: string;
  icon: "code" | "sparkles" | "book" | "compass";
}

export interface SocialLink {
  id: string;
  label: string;
  href: string;
  value: string;
  icon: "github" | "linkedin" | "mail";
  external: boolean;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
}
