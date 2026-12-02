import type { SkillCategory, SkillGroup } from "@/types/skill.types";

export const skillCategories: SkillCategory[] = [
  "All",
  "Frontend Development",
  "Backend Development",
  "Cloud Computing",
  "Databases",
  "Tools & DevOps",
  "Professional & Soft Skills",
];

export const skillsData: SkillGroup[] = [
  {
    category: "Frontend Development",
    subtitle: "Modern interfaces & responsive UI",
    color: "from-blue-500 via-cyan-400 to-teal-400",
    icon: "FaReact",
    skills: [
      { name: "React.js", level: "Advanced" },
      { name: "JavaScript (ES6+)", level: "Advanced" },
      { name: "Tailwind CSS", level: "Advanced" },
      { name: "HTML5 & CSS3", level: "Advanced" },
      { name: "Angular", level: "Intermediate" },
      { name: "Bootstrap", level: "Intermediate" },
    ],
  },
  {
    category: "Backend Development",
    subtitle: "Server logic, APIs & microservices",
    color: "from-emerald-500 via-green-400 to-teal-400",
    icon: "FaNodeJs",
    skills: [
      { name: "Node.js", level: "Advanced" },
      { name: "Express.js", level: "Advanced" },
      { name: "RESTful APIs", level: "Advanced" },
      { name: "JWT Authentication", level: "Advanced" },
      { name: "Python", level: "Intermediate" },
    ],
  },
  {
    category: "Cloud Computing",
    subtitle: "Cloud architecture & virtualization (MCA Specialization)",
    color: "from-sky-500 via-blue-500 to-indigo-500",
    icon: "FaCloud",
    skills: [
      { name: "Cloud Architecture & Services", level: "MCA Core" },
      { name: "AWS Basics (EC2, S3)", level: "Foundational" },
      { name: "Virtualization & Containers", level: "Intermediate" },
      { name: "Serverless & Cloud Deployment", level: "Intermediate" },
      { name: "Cloud Security & IAM Basics", level: "Conceptual" },
      { name: "Vercel & Netlify Deployment", level: "Advanced" },
    ],
  },
  {
    category: "Databases",
    subtitle: "Data modeling & database management",
    color: "from-violet-500 via-purple-400 to-indigo-400",
    icon: "FaDatabase",
    skills: [
      { name: "MongoDB", level: "Advanced" },
      { name: "Mongoose ODM", level: "Advanced" },
      { name: "SQL", level: "Intermediate" },
      { name: "MySQL", level: "Intermediate" },
    ],
  },
  {
    category: "Tools & DevOps",
    subtitle: "Version control & workflows",
    color: "from-pink-500 via-rose-400 to-red-400",
    icon: "FaGitAlt",
    skills: [
      { name: "Git & GitHub", level: "Advanced" },
      { name: "Postman API Testing", level: "Advanced" },
      { name: "VS Code", level: "Advanced" },
      { name: "Vite & NPM", level: "Advanced" },
    ],
  },
  {
    category: "Professional & Soft Skills",
    subtitle: "Collaboration & execution",
    color: "from-amber-400 via-orange-400 to-amber-500",
    icon: "FaUsers",
    skills: [
      { name: "Problem Solving", level: "Core" },
      { name: "Team Collaboration", level: "Core" },
      { name: "Technical Communication", level: "Core" },
      { name: "Continuous Self-Learning", level: "Core" },
    ],
  },
];
