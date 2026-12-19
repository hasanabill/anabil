export const projects = [
  {
    title: "CareScape",
    category: "Healthcare platform",
    date: "January 2026",
    description:
      "A healthcare platform with separate workspaces for patients, doctors and administrators.",
    highlights: [
      "Patients describe symptoms through a guided AI intake and triage flow.",
      "Doctor recommendations lead directly to booking and appointment management.",
      "Doctors can draft clinical notes and issue e-prescriptions, while administrators review activity and analytics.",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "NextAuth", "MongoDB", "Mongoose", "OpenAI API", "Zod"],
  },
  {
    title: "Vector Power",
    category: "Renewable energy website",
    date: "March 2025",
    description:
      "A responsive website for a renewable energy company in Bangladesh.",
    highlights: [
      "Paired interactive 3D scenes with scroll-driven animation.",
      "Built a contact form that forwards project inquiries to the team.",
      "Organized the site around the company’s sustainability work.",
    ],
    technologies: ["Next.js", "React", "Tailwind CSS", "Framer Motion", "GSAP", "EmailJS", "Spline", "Lenis", "SplitType"],
  },
  {
    title: "Chinta",
    category: "Community social forum",
    date: "October 2024 — April 2026",
    description:
      "A community forum with threaded discussions, user profiles, follows and real-time direct messaging.",
    highlights: [
      "Built account creation, sign-in and profile editing with JWT authentication.",
      "Added topic discovery through categories, tags and community voting.",
      "Scoped Socket.IO events to individual conversations for live messaging.",
    ],
    technologies: ["Vite", "React", "Node.js", "Express", "Socket.IO", "MongoDB", "Mongoose", "JWT", "Tailwind CSS"],
  },
  {
    title: "AI Project Competition 2024",
    category: "Competition management",
    date: "November — December 2024",
    description:
      "A platform for managing AI project proposals at Daffodil International University.",
    highlights: [
      "Collected team registrations and competition details in one place.",
      "Created a dashboard for organizers to verify team information.",
      "Structured proposal submission and review for administrators.",
    ],
    technologies: ["Vite", "React", "Node.js", "Express", "MySQL", "Tailwind CSS"],
  },
  {
    title: "Shounen Manufacturer",
    category: "Wholesale commerce",
    date: "April 2022",
    description:
      "A wholesale manufacturing application with role-based admin access, inventory tracking and order management.",
    highlights: [
      "Built backend services for accounts, inventory, shopping carts and reviews.",
      "Implemented the storefront with React and React Query.",
      "Separated server modules and centralized API configuration and client error handling.",
    ],
    technologies: ["React", "React Query", "Node.js", "Express", "MongoDB"],
  },
];
