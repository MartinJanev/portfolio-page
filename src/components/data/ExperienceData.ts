import type { ExperienceItem } from "../../types/content";

export const experience: ExperienceItem[] = [
  {
    title: "BSc in Computer Science",
    kind: "education",
    org: "FCSE Skopje",
    start: "2023-10",
    end: "present",
    location: "Skopje, Macedonia",
    description:
      "Here I will gain problem-solving and critical thinking skills for tackling complex computational challenges. Specifically, I am getting prepared for careers in companies, research centers, and interdisciplinary projects, with a strong foundation for postgraduate studies and software development.",
    bullets: [
      "Continuously improving programming skills through practice and coursework",
      "Collaborated on team-based academic projects and presentations",
      "Engaged in self-directed learning to explore advanced topics",
      "Participated in study groups and peer tutoring",
      "Helped peers with understanding complex concepts and passing exams",
      "Starting to explore research opportunities in the fields taught in the faculty",
    ],
    tags: [
      "Computer Science",
      "Education",
      "Self-Directed Learning",
      "Peer Tutoring",
      "Collaboration",
    ],
    achievements: [
      "Maintaining a high GPA",
      "Participated in events and workshops to enhance learning",
      "Contributed to open-source projects",
      "Explored advanced topics in computer science and mathematics through independent research",
    ],
  },
  {
    title: "Machine Learning Researcher Internship",
    kind: "work",
    org: "Macedonian Academy of Sciences and Arts",
    start: "2026-09",
    end: "present",
    location: "Skopje, Macedonia",
    description:
      "As a Machine Learning Researcher Intern, I will contribute to cutting-edge projects advancing machine learning by exploring 3D large language model (LLM) vision models for medical imaging applications and developing innovative solutions.",
    bullets: [],
    tags: [
      "Machine Learning",
      "Research",
      "Innovation",
      "Vision Models",
      "Medical Imaging",
    ],
    achievements: [],
  },
  {
    title: "IT Team Member",
    org: "EESTEC",
    kind: "work",
    start: "2025-02",
    end: "2025-03",
    location: "Remote",
    description:
      "Responsible for creating, editing, and maintaining the EESTEC.net web page, which serves over 5000 members.",
    bullets: [],
    tags: ["Python", "TypeScript", "Next.js"],
    achievements: [],
  },
  {
    title: "Laboratory Teaching Assistant",
    org: "FCSE Skopje",
    kind: "work",
    start: "2026-10",
    end: "present",
    location: "Skopje, Macedonia",
    description:
      "Assisting students in laboratory sessions for the 'Computer Networks and Security' course, providing guidance and support to enhance their understanding of networking concepts and security practices.",
    bullets: [],
    tags: ["Teaching", "Networking", "Security"],
    achievements: [],
  },
];
