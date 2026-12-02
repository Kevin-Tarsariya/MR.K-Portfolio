import type { PersonalInfo, ProfileData } from "@/types/profile.types";

export const personalInfo: PersonalInfo = {
  name: "Kevin Tarsariya",

  roles: [
    "Full Stack Developer",
    "MERN Stack Developer",
    "Cloud Computing Enthusiast",
    "React & Node.js Developer",
  ],

  bio: "Building scalable web applications and exploring cloud technologies to create modern, high-performance digital solutions.",

  email: "kevintarsariya913@gmail.com",
  location: "Surat, Gujarat, India",

  about: {
    long: "I am Kevin Tarsariya, currently pursuing a Master of Computer Applications (MCA) with a focus on Cloud Computing at MIT Art, Design and Technology University. With a Bachelor of Computer Applications (BCA) foundation, I specialize in full-stack web development using MongoDB, Express.js, React.js, Node.js, and RESTful APIs. I am also developing my expertise in cloud computing and AWS to build scalable, reliable, and efficient applications.",

    passion:
      "I am passionate about building intuitive user interfaces, developing robust backend systems, and exploring cloud infrastructure. My goal is to combine full-stack development and cloud technologies to create secure, scalable, and user-friendly web applications that solve real-world problems.",
  },

  social: {
    github: "https://github.com/Kevin-Tarsariya",
    linkedin: "https://linkedin.com/in/Kevin-Tarsariya",
  },
};

export const profileData: ProfileData = {
  brand: "Kevin Tarsariya",
  brandSubtitle: "Full Stack Developer Portfolio",
  name: personalInfo.name,
  title: personalInfo.roles[0],
  roles: personalInfo.roles,
  level: "Student / Fresher",
  course: "MCA",
  college: "MIT Art, Design and Technology University",
  location: personalInfo.location,
  tagline: "Building Digital Experiences Beyond Imagination.",
  heroGreeting: `Hello, I'm ${personalInfo.name}.`,
  heroDescription: personalInfo.bio,
  shortIntro: personalInfo.about.long,
  aboutTitle: "Beyond the Code",
  aboutIntro: personalInfo.about.long,
  aboutPassion: personalInfo.about.passion,
  aboutTraits: [
    {
      id: "developer-mindset",
      title: "Developer Mindset",
      description:
        "Focused on clean architecture, readable code, and structured problem breakdown from concept to working software.",
      icon: "code",
    },
    {
      id: "creative-problem-solving",
      title: "Creative Problem Solving",
      description:
        "Combining logical backend thinking with interactive frontend craft to design practical digital solutions.",
      icon: "sparkles",
    },
    {
      id: "continuous-learning",
      title: "Continuous Learning",
      description:
        "Actively sharpening core fundamentals across MERN stack development, RESTful APIs, Python, and cloud computing.",
      icon: "book",
    },
    {
      id: "technology-exploration",
      title: "Technology Exploration",
      description:
        "Exploring cloud infrastructure, AWS, and interactive 3D web experiences to build scalable modern applications.",
      icon: "compass",
    },
  ],
  professionalDirection: personalInfo.roles,
  email: personalInfo.email,
  github: personalInfo.social.github,
  linkedin: personalInfo.social.linkedin,
  resumePath: "/resume/Kevin_Tarsariya_Resume.pdf",
  resumeAvailable: false,
  resumeNote:
    "Resume PDF slot is configured at public/resume/Kevin_Tarsariya_Resume.pdf. Add your PDF file there to enable instant one-click download.",
};
