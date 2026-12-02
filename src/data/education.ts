import type {
  EducationEntry,
  ExperienceEntry,
  JourneyMilestone,
} from "@/types/education.types";

export const experiences: ExperienceEntry[] = [
  {
    id: "yesquest-mern-intern",
    title: "MERN Stack Developer Intern",
    company: "Yesquest",
    date: "01/01/2025 To 31/05/2026 - 6 months",
    description:
      "Worked on a full-stack Learning Management System (LMS) using MongoDB, Express.js, React.js, and Node.js. Developed responsive UI components, integrated REST APIs, and implemented authentication features.",
  },
];

export const education: EducationEntry[] = [
  {
    id: "mca-cloud-computing",
    degree: "Master of Computer Applications (MCA) – Cloud Computing",
    institution: "MIT Art, Design and Technology University",
    date: "2026 - 2028",
    description:
      "Focused on cloud computing, Python programming, and web technologies, including full-stack development, REST APIs, cloud infrastructure, and scalable web application deployment.",
  },
  {
    id: "bca-vivekanand",
    degree: "Bachelor of Computer Applications (BCA)",
    institution:
      "Vivekanand College for Advanced Computer and Information Science",
    date: "2023 - 2026",
    description:
      "Focused on web development, programming fundamentals, and software engineering. Actively working on MERN stack projects and real-world applications.",
  },
  {
    id: "hsc-gujarat",
    degree: "Higher Secondary Education (12th)",
    institution: "Gujarat State Board",
    date: "2021 - 2023",
    description:
      "Completed higher secondary education with focus on commerce and computer fundamentals.",
  },
];

export const journeyMilestones: JourneyMilestone[] = [
  {
    id: "programming-foundation",
    phase: "01 // Foundation",
    title: "BCA & Programming Knowledge",
    description:
      "Built core programming logic, computer science fundamentals, and structured problem-solving habits during BCA.",
    highlights: ["JavaScript", "Python", "Logic & Algorithms"],
    icon: "terminal",
  },
  {
    id: "web-fundamentals",
    phase: "02 // Web Core",
    title: "HTML, CSS & Responsive UI",
    description:
      "Learned semantic HTML and modern CSS to structure accessible, responsive web layouts across desktop and mobile.",
    highlights: ["HTML5", "CSS3", "Responsive Design"],
    icon: "globe",
  },
  {
    id: "mern-stack-learning",
    phase: "03 // Full Stack",
    title: "MERN Stack & RESTful APIs",
    description:
      "Specialized in MongoDB, Express.js, React.js, Node.js, and RESTful APIs to build end-to-end web applications.",
    highlights: ["MongoDB", "Express.js", "React.js", "Node.js"],
    icon: "layers",
  },
  {
    id: "internship-experience",
    phase: "04 // Industry",
    title: "MERN Stack Developer Intern @ Yesquest",
    description:
      "Contributed to a full-stack Learning Management System (LMS) with responsive UI, REST API integration, and authentication.",
    highlights: ["LMS Platform", "REST APIs", "Authentication"],
    icon: "folder",
  },
  {
    id: "cloud-computing",
    phase: "05 // Infrastructure",
    title: "Cloud Computing & AWS",
    description:
      "Pursuing MCA (Cloud Computing) at MIT Art, Design and Technology University with a focus on cloud infrastructure, AWS, and scalable systems.",
    highlights: ["Cloud Computing", "AWS", "Scalable Systems"],
    icon: "cloud",
  },
  {
    id: "interactive-3d-web",
    phase: "06 // Frontier",
    title: "Interactive 3D Web Development",
    description:
      "Bringing Three.js, React Three Fiber, and motion design together to craft immersive web experiences like ORANGE DIMENSION.",
    highlights: ["Three.js", "React Three Fiber", "Motion Design"],
    icon: "box",
  },
];
