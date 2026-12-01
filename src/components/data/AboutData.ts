import type { TechGroup } from "../../types/content";

export const aboutBio: string[] = [
  "I'm a fourth-year Computer Science student at FCSE Skopje, originally from Shtip. I'm drawn to problems where a good model can actually make a difference for someone, which is why so much of my work has ended up in healthcare, from early sepsis warning to Parkinson's telemonitoring. I care as much about why a model works as whether it does, so I lean towards interpretable methods and honest comparisons over impressive-looking numbers.",
  "I'm currently a <strong>Machine Learning Researcher Intern</strong> at the Macedonian Academy of Sciences and Arts, where I'm working with 3D vision-language models for medical imaging.",
  "Outside of that, years in scouting and student organisations taught me to lead teams and share knowledge, and I spend my free time reading, running, playing tennis, gaming and traveling.",
];

export const techGroups: TechGroup[] = [
  {
    label: "Languages",
    items: ["Python", "Java", "C++", "SQL", "TypeScript"],
  },
  {
    label: "Machine Learning & Data",
    items: [
      "PyTorch",
      "Scikit-learn",
      "Hugging Face",
      "Ollama",
      "Pandas",
      "NumPy",
      "Apache Spark",
    ],
  },
  {
    label: "Web & Infrastructure",
    items: ["Spring Boot", "FastAPI", "Angular", "Docker", "PostgreSQL"],
  },
];
