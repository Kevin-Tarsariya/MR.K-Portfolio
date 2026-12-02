import type { ProjectCategory, ProjectItem } from "@/types/project.types";

export const projectCategories: ProjectCategory[] = ["All", "Web", "React js"];

function normalizeUrl(url?: string): string | undefined {
  if (!url || url === "#" || url === "/" || url.trim() === "") {
    return undefined;
  }
  return url.trim();
}

export const projectsData: ProjectItem[] = [
  {
    id: "1",
    title: "Learning Management System (LMS) - Brainera",
    category: "Web",
    shortDescription:
      "Full-stack LMS platform with course management, authentication, quizzes, and student dashboard.",
    detailedExplanation:
      "A comprehensive full-stack Learning Management System built with React.js, Node.js, Express.js, and MongoDB. Features JWT-based authentication, structured course management, interactive quizzes, and a dedicated student dashboard styled with Tailwind CSS.",
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "Tailwind CSS",
    ],
    status: "Live",
    previewImage:
      "https://res.cloudinary.com/dd8btq4l2/image/upload/v1775630576/Screenshot_2026-04-08_121207_efebvf.png",
    gallery: [
      {
        src: "https://res.cloudinary.com/dd8btq4l2/image/upload/v1775630576/Screenshot_2026-04-08_121207_efebvf.png",
        alt: "Learning Management System (LMS) - Brainera screenshot",
      },
    ],
    github: {
      frontend: normalizeUrl("https://github.com/Kevin-Tarsariya/Brainera_Client"),
      backend: normalizeUrl("https://github.com/Kevin-Tarsariya/Brainera_Server"),
    },
    liveUrl: normalizeUrl("https://brainera-lms.vercel.app/"),
    featured: true,
  },
  {
    id: "2",
    title: "Bookora (MERN Stack)",
    category: "Web",
    shortDescription:
      "Full-stack online book store with user authentication, book browsing, cart system, and order management. Built using MERN stack with secure APIs and responsive UI.",
    detailedExplanation:
      "An end-to-end MERN stack e-commerce bookstore featuring secure JWT authentication, dynamic book browsing, shopping cart management, and order workflows backed by Express.js and MongoDB.",
    technologies: [
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
      "JWT",
      "Tailwind CSS",
    ],
    status: "Live",
    previewImage:
      "https://res.cloudinary.com/dd8btq4l2/image/upload/v1775656427/fe46ee43-1e4a-4f15-bc7d-139260fcb8c0.png",
    gallery: [
      {
        src: "https://res.cloudinary.com/dd8btq4l2/image/upload/v1775656427/fe46ee43-1e4a-4f15-bc7d-139260fcb8c0.png",
        alt: "Bookora (MERN Stack) screenshot",
      },
    ],
    github: {
      frontend: normalizeUrl("https://github.com/Kevin-Tarsariya/Bookora_frontend"),
      backend: normalizeUrl("https://github.com/Kevin-Tarsariya/Bookora_Backend"),
    },
    liveUrl: normalizeUrl("https://bookora-frontend-pied.vercel.app/"),
    featured: true,
  },
  {
    id: "3",
    title: "PulseTalk - Polished Real-Time Chat App",
    category: "Web",
    shortDescription:
      "Polished full-stack real-time chat application featuring instant messaging, responsive modern UI, Lucide icons, Express backend, and deployed on Render with Cloudflare CDN.",
    detailedExplanation:
      "Real-time messaging web application built with React, Node.js, and Express. Designed with a responsive modern UI, Lucide icons, and deployed on Render with Cloudflare CDN.",
    technologies: [
      "React",
      "Node.js",
      "Express",
      "Lucide",
      "Cloudflare",
      "Render",
    ],
    status: "Live",
    previewImage:
      "https://res.cloudinary.com/dd8btq4l2/image/upload/v1791987538/0e326a79-f9d3-4f88-8a31-2644881de2a4.png",
    gallery: [
      {
        src: "https://res.cloudinary.com/dd8btq4l2/image/upload/v1791987538/0e326a79-f9d3-4f88-8a31-2644881de2a4.png",
        alt: "PulseTalk - Polished Real-Time Chat App screenshot",
      },
    ],
    github: {
      frontend: normalizeUrl("https://github.com/Kevin-Tarsariya/Pulsetalk-Frontend"),
      backend: normalizeUrl("https://github.com/Kevin-Tarsariya/Pulsetalk-Backend"),
    },
    liveUrl: normalizeUrl("https://pulsetalk-frontend.onrender.com/"),
    featured: true,
  },
  {
    id: "4",
    title: "We Love PDF - Comprehensive PDF Utility Platform",
    category: "Web",
    shortDescription:
      "Full-featured PDF processing suite supporting PDF merging, manipulation, conversions, background queues, and secure user management built with React, Express, MongoDB, and Redis/BullMQ.",
    detailedExplanation:
      "Comprehensive PDF utility platform supporting merging, manipulation, and conversions powered by pdf-lib, Redis, and BullMQ background queues, with Redux Toolkit state management, Framer Motion animations, Zod validation, and JWT authentication.",
    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Redis",
      "BullMQ",
      "pdf-lib",
      "Redux Toolkit",
      "Tailwind CSS",
      "Framer Motion",
      "Zod",
      "JWT",
    ],
    status: "Live",
    previewImage:
      "https://res.cloudinary.com/dd8btq4l2/image/upload/v1791987698/99ea732e-43a5-467f-9e91-154de9ca329f.png",
    gallery: [
      {
        src: "https://res.cloudinary.com/dd8btq4l2/image/upload/v1791987698/99ea732e-43a5-467f-9e91-154de9ca329f.png",
        alt: "We Love PDF screenshot",
      },
    ],
    github: {
      frontend: normalizeUrl("https://github.com/Kevin-Tarsariya/we-love-pdf.git"),
      backend: normalizeUrl(""),
    },
    liveUrl: normalizeUrl("https://we-love-pdf-com.vercel.app/"),
    featured: true,
  },
  {
    id: "5",
    title: "Portfolio Website",
    category: "Web",
    shortDescription:
      "Modern responsive portfolio with animations, project filters, and resume download feature.",
    detailedExplanation:
      "A modern responsive developer portfolio built with React.js, Tailwind CSS, and Framer Motion featuring smooth animations, category project filters, and resume download support.",
    technologies: ["React.js", "Tailwind CSS", "Framer Motion"],
    status: "Completed",
    previewImage:
      "https://res.cloudinary.com/dd8btq4l2/image/upload/v1791989245/0a9e0e62-dc05-4a0f-a3c3-ade3543b5b1f.png",
    gallery: [
      {
        src: "https://res.cloudinary.com/dd8btq4l2/image/upload/v1791989245/0a9e0e62-dc05-4a0f-a3c3-ade3543b5b1f.png",
        alt: "Portfolio Website screenshot",
      },
    ],
    github: {
      frontend: normalizeUrl("/"),
      backend: normalizeUrl(""),
    },
    liveUrl: normalizeUrl("#"),
    featured: false,
  },
  {
    id: "6",
    title: "Online E-Commerce Store - KStore",
    category: "Web",
    shortDescription:
      "E-commerce platform Kstore is an online shopping site developed in HTML, CSS, and JavaScript.",
    detailedExplanation:
      "Responsive online shopping storefront built from scratch with semantic HTML, custom CSS layouts, and interactive JavaScript.",
    technologies: ["HTML", "CSS", "JavaScript"],
    status: "Live",
    previewImage:
      "https://res.cloudinary.com/dd8btq4l2/image/upload/v1775669824/7c18913e-0212-428a-bc12-0ef5d949ecfe.png",
    gallery: [
      {
        src: "https://res.cloudinary.com/dd8btq4l2/image/upload/v1775669824/7c18913e-0212-428a-bc12-0ef5d949ecfe.png",
        alt: "Online E-Commerce Store - KStore screenshot",
      },
    ],
    github: {
      frontend: normalizeUrl("https://github.com/Kevin-Tarsariya/kstore-full-Website"),
      backend: normalizeUrl(""),
    },
    liveUrl: normalizeUrl("https://kworld-kstore.netlify.app/"),
    featured: false,
  },
  {
    id: "7",
    title: "Online Book Store (Angular Version)",
    category: "Web",
    shortDescription:
      "Angular-based online bookstore with dynamic UI, routing, and REST API integration. Features include book listing, search functionality, user login, and cart system.",
    detailedExplanation:
      "Online bookstore built with Angular, TypeScript, and Bootstrap connected to a Node.js, Express.js, and MongoDB backend with dynamic routing, search, authentication, and cart management.",
    technologies: [
      "Angular",
      "TypeScript",
      "Bootstrap",
      "Node.js",
      "Express.js",
      "MongoDB",
    ],
    status: "Completed",
    previewImage:
      "https://res.cloudinary.com/dd8btq4l2/image/upload/v1775656388/8081067d-2635-4fbb-93ef-4db6273632e3.png",
    gallery: [
      {
        src: "https://res.cloudinary.com/dd8btq4l2/image/upload/v1775656388/8081067d-2635-4fbb-93ef-4db6273632e3.png",
        alt: "Online Book Store (Angular Version) screenshot",
      },
    ],
    github: {
      frontend: normalizeUrl("#"),
      backend: normalizeUrl("#"),
    },
    liveUrl: normalizeUrl("#"),
    featured: false,
  },
  {
    id: "8",
    title: "Textutils",
    category: "React js",
    shortDescription:
      "Textutils is a modern and responsive text utility web application built with React and Bootstrap. It allows users to quickly perform common text operations such as case conversion, word/character counting, and clearing text — all in a clean, user-friendly interface.",
    detailedExplanation:
      "Clean and responsive React.js text utility tool with Bootstrap styling for instant case conversion, word and character counting, and text cleanup.",
    technologies: ["React.js", "Bootstrap", "JavaScript"],
    status: "Live",
    previewImage:
      "https://res.cloudinary.com/dd8btq4l2/image/upload/v1775670673/c462e33e-87b8-4a00-a28f-26dae98ba17c.png",
    gallery: [
      {
        src: "https://res.cloudinary.com/dd8btq4l2/image/upload/v1775670673/c462e33e-87b8-4a00-a28f-26dae98ba17c.png",
        alt: "Textutils screenshot",
      },
    ],
    github: {
      frontend: normalizeUrl("https://github.com/Kevin-Tarsariya/TextUtils"),
      backend: normalizeUrl(""),
    },
    liveUrl: normalizeUrl("https://kworld-textutils.netlify.app/"),
    featured: false,
  },
];
