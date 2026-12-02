# Kevin Tarsariya — Interactive 3D Developer Portfolio

A modern, interactive 3D developer portfolio for **Kevin Tarsariya (Mr.K)** — **Full Stack & MERN Stack Developer** pursuing **MCA (Cloud Computing)** at **MIT Art, Design and Technology University (MIT-ADT)**.

Built with **Next.js App Router**, **TypeScript**, **Tailwind CSS**, **Three.js**, **React Three Fiber**, **GSAP ScrollTrigger**, **Lenis**, and **Framer Motion**.

---

## Features

- **Scroll-Driven 3D Character Storytelling**:
  - Persistent full-viewport 3D stage (`ScrollCharacterExperience.tsx`) powered by React Three Fiber & Drei.
  - Semi-realistic anime-inspired 3D developer character (`RealisticAnimeCharacter.tsx`) with natural breathing, blinking, and global cursor-tracking for **head, upper body, and eye gaze**.
  - Supports external rigged `.glb`/`.gltf` models via `threeConfig.ts`.
  - Coordinated 6-stage GSAP `ScrollTrigger` + `Lenis` timeline (`scrollStoryState.ts`) transitioning from Hero (60/40 split) → Centered Facial Close-Up → Skills Orbit → Zoom-Out & Exit.
- **Custom Personal Branding**:
  - Square geometric **K** logo (`PersonalLogo.tsx`) and matching SVG favicon (`src/app/icon.svg`).
  - Scroll-reactive floating navbar that hides on scroll down and reappears on scroll up.
- **Interactive UI & 3D Hover Cards**:
  - Custom trailing cursor effect (`CustomCursor.tsx`) with interactive hover expansion.
  - Pointer-based 3D perspective tilt cards (`Interactive3DCard.tsx`) across About, Skills, Projects, Experience & Education, and Contact.
- **Portfolio Sections**:
  - **Hero**: Left-aligned introduction with typewriter role loop, CTAs, and social/location links.
  - **About**: Background, vision, highlight stats, and developer mindset cards.
  - **Skills**: 6 categorized skill groups (Frontend, Backend, Cloud Computing, Databases, Tools & DevOps, Soft Skills) with category filtering.
  - **Projects**: 8 real projects with category filtering, 6-per-page pagination, detail modal, Frontend/Backend GitHub links, and live demo links.
  - **Experience & Education**: Internship experience at Yesquest and academic timeline (MCA – Cloud Computing, BCA, 12th).
  - **Contact**: EmailJS-powered contact form with validation, loading, success, and error states.
  - **Resume**: Header button opens `/resume/Kevin_Tarsariya_Resume.pdf` in a new tab; hero button provides direct download.

---

## Tech Stack

- **Core**: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4
- **3D Graphics**: Three.js, `@react-three/fiber`, `@react-three/drei`
- **Animation**: GSAP + ScrollTrigger, Framer Motion, Lenis
- **Icons & Validation**: Lucide React, Zod
- **Contact Delivery**: EmailJS REST API

---

## Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Create `.env.local` in the root directory:
```env
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
```

### 3. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Production Build
```bash
npm run build
npm run start
```

---

## Customization

- **Personal Info & Socials**: `src/data/profile.ts`, `src/data/socials.ts`
- **Skills**: `src/data/skills.ts`
- **Projects**: `src/data/projects.ts`
- **Experience & Education**: `src/data/education.ts`
- **3D Scene & Scroll Keyframes**: `src/data/threeConfig.ts`, `src/lib/scrollStoryState.ts`
- **Resume PDF**: Replace `public/resume/Kevin_Tarsariya_Resume.pdf`
- **Custom 3D Character (`.glb`)**: Place your rigged `.glb` at `public/models/character/developer.glb` and set `useGltfIfAvailable: true` in `src/data/threeConfig.ts`

---

## Contact

- **Email**: [kevintarsariya913@gmail.com](mailto:kevintarsariya913@gmail.com)
- **GitHub**: [github.com/Kevin-Tarsariya](https://github.com/Kevin-Tarsariya)
- **LinkedIn**: [linkedin.com/in/kevin-tarsariya](https://www.linkedin.com/in/kevin-tarsariya/)
- **Location**: Surat, Gujarat, India
