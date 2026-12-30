export type ProjectTier = 1 | 2 | 3;

export interface Project {
  id: string;
  title: string;
  type: string;
  tier: ProjectTier;
  year?: string;
  shortDescription: string;
  technologies: string[];
  featuredImage: string;
  galleryImages?: string[];
  mobileImages?: string[];
  desktopImages?: string[];
  liveUrl?: string;
  designUrl?: string;
  githubUrl?: string;
  caseStudy?: {
    problem: string;
    solution: string;
    architecture?: string;
    impact: string;
    challenges?: string[];
  };
}

export const projects: Project[] = [
  {
    id: 'dblkk',
    title: 'DBLKK — Streetwear & Athletic Platform',
    type: 'E-Commerce & Digital Apparel Experience',
    tier: 1,
    year: 'October 2026',
    shortDescription:
      'A high-performance Egyptian streetwear and athletic lifestyle e-commerce platform built with Next.js, featuring Drop 01 releases, collection showcases, Run Pass community events, an interactive bag drawer, and cash-on-delivery checkout.',
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    featuredImage: '/projects/DBLKK/1.jpg',
    galleryImages: [
      '/projects/DBLKK/1.jpg',
      '/projects/DBLKK/2.jpg',
      '/projects/DBLKK/3.jpg',
      '/projects/DBLKK/4.jpg',
    ],
    liveUrl: 'https://dblkk-eg.vercel.app/',
    caseStudy: {
      problem:
        'Modern Egyptian streetwear brands require an agile, ultra-fast online shopping presence with dynamic inventory drops, frictionless mobile cart drawers, and local cash-on-delivery checkout workflows.',
      solution:
        'Architected a sleek, responsive e-commerce platform using Next.js with fluid Framer Motion interactions, real-time cart state management, and an elevated dark/light athletic visual identity.',
      architecture:
        'Engineered with Next.js App Router, React, TypeScript, Tailwind CSS, Framer Motion, Lucide icons, and Vercel Analytics.',
      impact:
        'Delivered a frictionless shopping experience with sub-second page transitions, high-conversion UI, and mobile-first checkout readiness across Egyptian governorates.',
    },
  },
  {
    id: 'dr-rasha-pharmacy',
    title: 'Dr. Rasha Pharmacy Platform',
    type: 'Healthcare E-Commerce & Telepharmacy Experience',
    tier: 1,
    year: 'October 2026',
    shortDescription:
      'A comprehensive 24/7 digital pharmacy and healthcare e-commerce platform featuring online prescription photo uploads, brand & category filtering, an interactive cart and wishlist drawer, and WhatsApp consultation.',
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    featuredImage: '/projects/Dr-Rasha-Pharmacy/1.jpg',
    galleryImages: [
      '/projects/Dr-Rasha-Pharmacy/1.jpg',
      '/projects/Dr-Rasha-Pharmacy/2.jpg',
      '/projects/Dr-Rasha-Pharmacy/3.jpg',
      '/projects/Dr-Rasha-Pharmacy/4.jpg',
      '/projects/Dr-Rasha-Pharmacy/5.jpg',
    ],
    liveUrl: 'https://dr-rasha-pharmacy.vercel.app/',
    caseStudy: {
      problem:
        'Patients face friction deciphering physical medical prescriptions, tracking availability of specialized medications, and ordering healthcare essentials swiftly from local pharmacies.',
      solution:
        'Engineered a full-featured digital pharmacy web application with direct prescription photo upload workflows, brand-based filtering, instant cart management, and 24/7 customer care channels.',
      architecture:
        'Built with Next.js App Router, React, TypeScript, Tailwind CSS, Framer Motion, responsive RTL Arabic typography, and modular catalog search components.',
      impact:
        'Simplified digital healthcare access for patients with instant prescription processing, transparent pricing, and rapid doorstep delivery coordination.',
    },
  },
  {
    id: 'aquasmart',
    title: 'AquaSmart AI',
    type: 'AI-Powered Fish Farm Management Platform',
    tier: 1,
    year: 'From Sep 2025 To Jul 2026',
    shortDescription:
      'An intelligent full-stack aquaculture platform for fish farms monitoring real-time pond water quality (pH, oxygen, ammonia, temperature), detecting anomalies via TensorFlow Lite, and providing Gemini AI diagnostics.',
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Firebase', 'Recharts'],
    featuredImage: '/projects/hero-aquasmart.png',
    galleryImages: [
      '/projects/hero-aquasmart.png',
      '/projects/AquaSmart/img1.png',
      '/projects/AquaSmart/img2.png',
      '/projects/AquaSmart/img3.png',
      '/projects/AquaSmart/img4.png',
      '/projects/AquaSmart/img5.png',
    ],
    mobileImages: [
      '/projects/AquaSmart/img phone 1.webp',
      '/projects/AquaSmart/img phone 2.webp',
    ],
    liveUrl: 'https://aquasmart-ai.vercel.app/',
    githubUrl: 'https://github.com/SayedNada74/aquasmart-ai',
    caseStudy: {
      problem:
        'Fish farms in Egypt risk sudden stock losses when pond water parameters (dissolved oxygen, pH, ammonia, temperature) drift outside safe thresholds without real-time alerts or diagnostic insights.',
      solution:
        'Engineered a decoupled aquaculture platform combining a Next.js analytics dashboard with Firebase Realtime Database, Python/TensorFlow Lite anomaly inference, Google Gemini AI diagnostics, automated PDF reports, and Telegram alerts.',
      architecture:
        'Built with Next.js, TypeScript, Tailwind CSS, Recharts, Three.js, Framer Motion, GSAP, and jsPDF on the frontend synced with Firebase Realtime Database and a Python TFLite AI worker.',
      impact:
        'Cut water-quality anomaly response times from hours to seconds with live pond telemetry, predictive AI alerts, and automated health reporting.',
    },
  },
  {
    id: 'sinai-tech-portal',
    title: 'Sinai Tech Portal (SU IT Guide)',
    type: 'Smart Academic Portal & GPA Planner',
    tier: 1,
    year: 'From Jul 2026 To Sep 2026',
    shortDescription:
      'A comprehensive bilingual academic platform for Sinai University IT & Computer Science students featuring a dynamic GPA calculator, study plan tracker, course prerequisites guide, academic bylaws, and career roadmaps.',
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'GSAP'],
    featuredImage: '/projects/hero-sinai-portal.png',
    galleryImages: [
      '/projects/hero-sinai-portal.png',
      '/projects/Sinai-Tech-Portal/image1.png',
      '/projects/Sinai-Tech-Portal/image2.png',
      '/projects/Sinai-Tech-Portal/image3.png',
      '/projects/Sinai-Tech-Portal/image4.png',
      '/projects/Sinai-Tech-Portal/image5.png',
    ],
    mobileImages: ['/projects/Sinai-Tech-Portal/img phone 1.webp'],
    liveUrl: 'https://sinai-tech-portal.vercel.app/',
    githubUrl: 'https://github.com/SayedNada74/sinai-tech-portal',
    caseStudy: {
      problem:
        'IT & Computer Science students lacked a unified digital portal to calculate GPA, navigate credit-hour prerequisites, track study plans, and review academic bylaws cleanly on mobile and desktop.',
      solution:
        'Architected a bilingual (Arabic/English) smart academic hub with Next.js, Supabase cloud sync & RLS security, interactive GPA planning, course prerequisite mapping, and career roadmaps.',
      architecture:
        'Built with Next.js App Router, React, TypeScript, Tailwind CSS v4, Supabase, GSAP, Framer Motion, and Jose JWT.',
      impact:
        'Elevated student engagement and centralized GPA calculation, study planning, and academic workflows into a single cohesive platform.',
    },
  },
  {
    id: 'grand-cafe',
    title: 'Grand Cafe Platform',
    type: 'Interactive Café Showcase & Digital Menu',
    tier: 1,
    year: 'August 2026',
    shortDescription:
      'An interactive digital menu and hospitality showcase for Grand Café in Ismailia, featuring indoor/outdoor seating toggles, signature hot & cold drinks galleries, study spaces, and event reservations.',
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Framer Motion'],
    featuredImage: '/projects/Grand Cafe/1.png',
    galleryImages: [
      '/projects/Grand Cafe/1.png',
      '/projects/Grand Cafe/2.png',
      '/projects/Grand Cafe/3.png',
      '/projects/Grand Cafe/4.png',
      '/projects/Grand Cafe/5.png',
      '/projects/Grand Cafe/6.png',
    ],
    mobileImages: ['/projects/Grand Cafe/img phone 1.webp'],
    liveUrl: 'https://grand-cafe.vercel.app/',
    githubUrl: 'https://github.com/SayedNada74/Grand-Cafe',
    caseStudy: {
      problem:
        'Local hospitality venues needed an inviting, mobile-first digital menu and interactive showcase highlighting drinks, ambiance, study zones, and reservation inquiries.',
      solution:
        'Engineered a warm Egyptian-Arabic interactive café showcase with indoor/outdoor seating previews, categorized signature drinks, fluid Framer Motion transitions, and responsive layouts.',
      architecture:
        'Built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, Lucide icons, and Vercel Analytics.',
      impact:
        'Elevated brand presence for Grand Café in Ismailia and made menu discovery and event booking effortless across mobile and desktop devices.',
    },
  },
  {
    id: 'athar',
    title: 'Athar (أَثَر) — Islamic Digital Sanctuary',
    type: 'Ad-Free Islamic Platform & PWA',
    tier: 1,
    year: 'November 2026',
    shortDescription:
      'An ad-free Islamic platform built as a Sadqah Jariyah featuring the 604-page Medina Mushaf with audio recitations, authenticated Hadith collections, Hisn al-Muslim (132 chapters), Asmaul Husna, Hijri calendar, and interactive Tasbih.',
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    featuredImage: '/projects/Athar/1.png',
    galleryImages: [
      '/projects/Athar/1.png',
      '/projects/Athar/2.png',
      '/projects/Athar/3.png',
      '/projects/Athar/4.png',
      '/projects/Athar/5.png',
    ],
    liveUrl: 'https://athar-official.vercel.app/',
    githubUrl: 'https://github.com/SayedNada74/-Athar-',
    caseStudy: {
      problem:
        'Many digital Quran and Adhkar websites suffer from intrusive advertisements, cluttered layouts, and heavy interfaces that distract users during worship and daily remembrance.',
      solution:
        'Engineered a calm, distraction-free Islamic platform with Next.js App Router featuring the complete 604-page Medina Mushaf, verified Hadith collections, Hisn al-Muslim (132 chapters), Ruqyah, Duas, and an interactive Tasbih counter with shareable image cards.',
      architecture:
        'Built with Next.js, React, TypeScript, Tailwind CSS, Framer Motion, html-to-image for shareable verse cards, PWA web manifest, and Vercel Analytics.',
      impact:
        'Delivered a zero-ad spiritual sanctuary with instant Arabic search, responsive typography (Cairo & Amiri), and seamless mobile/desktop accessibility.',
    },
  },
  {
    id: 'buildify-website',
    title: 'Buildify Digital Studio',
    type: 'Digital Studio & Product Engineering Agency',
    tier: 2,
    year: 'August 2026',
    shortDescription:
      'A bilingual digital studio and web engineering agency platform showcasing high-performance product development, mobile-first UX, SEO architecture, and interactive project case studies.',
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    featuredImage: '/projects/hero-buildify.png',
    galleryImages: [
      '/projects/hero-buildify.png',
      '/projects/Buildify Website/img1.png',
      '/projects/Buildify Website/img2.png',
      '/projects/Buildify Website/img3.png',
      '/projects/Buildify Website/img4.png',
    ],
    liveUrl: 'https://buildify-studio.vercel.app/',
    githubUrl: 'https://github.com/SayedNada74/Buildify',
  },
  {
    id: 'zakaria-yahia-portfolio',
    title: 'Zakaria Yahia — Visual Storytelling Portfolio',
    type: 'Mobile Street Photography & Cinema Portfolio',
    tier: 2,
    year: 'December 2026',
    shortDescription:
      'A bilingual (AR/EN) editorial portfolio for Egyptian mobile street photographer and video journalist Zakaria Yahia, featuring dark/light themes, interactive photo galleries, short documentary cinema reels, and commission booking.',
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    featuredImage: '/projects/zakaria-yahia-portfolio/1.png',
    galleryImages: [
      '/projects/zakaria-yahia-portfolio/1.png',
      '/projects/zakaria-yahia-portfolio/2.png',
      '/projects/zakaria-yahia-portfolio/3.png',
      '/projects/zakaria-yahia-portfolio/4.png',
      '/projects/zakaria-yahia-portfolio/5.png',
    ],
    liveUrl: 'https://zakaria-yahia-protfolio.vercel.app/',
    githubUrl: 'https://github.com/SayedNada74/Zakaria-Yahia-Protfolio',
  },
  {
    id: 'aquasmart-ui',
    title: 'AquaSmart App UI/UX',
    type: 'Mobile App Design System',
    tier: 3,
    year: 'December 2025',
    shortDescription:
      'Complete end-to-end mobile design system in Figma for the AquaSmart AI aquaculture ecosystem, featuring dark mode pond telemetry, sensor alerts, and AI diagnostic metrics.',
    technologies: ['Figma', 'Mobile UI', 'Prototyping', 'Design Tokens'],
    featuredImage: '/projects/hero-aquasmart-ui.png',
    galleryImages: [
      '/projects/hero-aquasmart-ui.png',
      '/projects/AquaSmart App UI/1.png',
      '/projects/AquaSmart App UI/2.png',
      '/projects/AquaSmart App UI/3.png',
      '/projects/AquaSmart App UI/4.png',
      '/projects/AquaSmart App UI/5.png',
      '/projects/AquaSmart App UI/6.png',
    ],
    designUrl: 'https://www.figma.com/design/1eeKfGbPhuLfHzFZf2gVUs/AquaSmart-App-UI',
  },
  {
    id: 'sinai-tech-portal-ui',
    title: 'Sinai Tech Portal UI Blueprint',
    type: 'Web Portal Design System',
    tier: 3,
    year: 'May 2026',
    shortDescription:
      'The foundational design blueprints and reusable Figma component library for Sinai Tech Portal.',
    technologies: ['Figma', 'Web Design', 'Design Systems'],
    featuredImage: '/projects/hero-sinai-portal-ui.png',
    galleryImages: [
      '/projects/hero-sinai-portal-ui.png',
      '/projects/Sinai-Tech-Portal UI/1.webp',
      '/projects/Sinai-Tech-Portal UI/2.webp',
      '/projects/Sinai-Tech-Portal UI/3.webp',
      '/projects/Sinai-Tech-Portal UI/4.webp',
      '/projects/Sinai-Tech-Portal UI/5.webp',
      '/projects/Sinai-Tech-Portal UI/6.webp',
      '/projects/Sinai-Tech-Portal UI/7.webp',
      '/projects/Sinai-Tech-Portal UI/8.webp',
    ],
    designUrl: 'https://www.figma.com/design/fhQGg86bQ5MVpPLNONXJ33/Sinai-Tech-Portal-UI',
  },
];
