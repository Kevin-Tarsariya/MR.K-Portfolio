import type { SocialLink } from "@/types/profile.types";
import { profileData } from "./profile";

export const socialsData: SocialLink[] = [
  {
    id: "github",
    label: "GitHub",
    href: profileData.github,
    value: "github.com/Kevin-Tarsariya",
    icon: "github",
    external: true,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: profileData.linkedin,
    value: "linkedin.com/in/kevin-tarsariya",
    icon: "linkedin",
    external: true,
  },
  {
    id: "email",
    label: "Email",
    href: `mailto:${profileData.email}`,
    value: profileData.email,
    icon: "mail",
    external: false,
  },
];
