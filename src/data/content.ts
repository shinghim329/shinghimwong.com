// Edit this file to update your portfolio content.

export const profile = {
  name: "Shinghim Wong",
  title: "Your Title Here (e.g. Software Engineer)",
  location: "City, Country",
  bio: "Write a short bio here. Talk about who you are, what you do, and what you're passionate about. Two to three sentences is usually enough.",
  email: "you@shinghimwong.com",
  resumeUrl: "/resume.pdf",
  social: [
    { label: "GitHub", url: "https://github.com/your-username" },
    { label: "LinkedIn", url: "https://linkedin.com/in/your-username" },
    { label: "Twitter", url: "https://twitter.com/your-username" },
  ],
};

export type Project = {
  title: string;
  description: string;
  tags: string[];
  link?: string;
  repo?: string;
};

export const projects: Project[] = [
  {
    title: "Project One",
    description:
      "A short description of this project — what it does, what problem it solves, and any notable technical details.",
    tags: ["Next.js", "TypeScript", "Tailwind"],
    link: "https://example.com",
    repo: "https://github.com/your-username/project-one",
  },
  {
    title: "Project Two",
    description:
      "A short description of this project — what it does, what problem it solves, and any notable technical details.",
    tags: ["Python", "FastAPI"],
    repo: "https://github.com/your-username/project-two",
  },
  {
    title: "Project Three",
    description:
      "A short description of this project — what it does, what problem it solves, and any notable technical details.",
    tags: ["React", "Node.js"],
    link: "https://example.com",
  },
];

export type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  description: string;
};

export const experience: ExperienceItem[] = [
  {
    role: "Job Title",
    company: "Company Name",
    period: "2024 — Present",
    description:
      "Brief description of your role and key accomplishments in this position.",
  },
  {
    role: "Job Title",
    company: "Company Name",
    period: "2022 — 2024",
    description:
      "Brief description of your role and key accomplishments in this position.",
  },
  {
    role: "Degree / Program",
    company: "School Name",
    period: "2018 — 2022",
    description: "Brief description of your studies, honors, or focus area.",
  },
];
