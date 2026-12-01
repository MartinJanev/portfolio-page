import type { ProjectItem } from "../../types/content";

export const projects: ProjectItem[] = [
  {
    title: "Platform for PhD studies",
    subtitle: "Web App",
    description:
      "A full-stack platform for managing doctoral admissions, with user roles, multiple language options, and rules for deadlines, mentor capacity, and valid application steps. It includes secure status tracking with role-based permissions and configurable eligibility requirements such as ECTS credits, GPA, and English proficiency.",
    techs: ["Java", "Spring Boot", "Docker"],
    link: "https://github.com/avonamolos/phd-admissions",
    featured: true,
  },
  {
    title: "Doc - Cleaner",
    subtitle: "Document Processing",
    description:
      "A tool for converting PDF documents to Markdown format, with support for preserving formatting and structure.",
    techs: ["Python", "Ollama", "IBM Docling", "Markdown", "FastAPI"],
    link: "https://github.com/MartinJanev/doc-cleaner",
    featured: true,
  },
  {
    title: "PyCheckers",
    subtitle: "Artificial Intelligence",
    description:
      "Python / PyGame English Checkers game, that uses AI (minimax and expectimax + alpha-beta pruning) for opponent modeling. It features an opening book from PDN files, FEN support, and standard rules including forced captures and multi-jumps.",
    techs: ["Python", "Pandas", "PyGame", "AI"],
    link: "https://github.com/MartinJanev/PyCheckers",
  },
  {
    title: "Endomondo Spark Analysis",
    subtitle: "Data Engineering",
    description:
      "A data engineering project that analyzes Endomondo workout data using Apache Spark, providing insights into user activity patterns and trends.",
    techs: ["Apache Spark", "Python", "PySpark", "Pandas"],
    link: "https://github.com/MartinJanev/endomondo_spark_analysis",
  },
  {
    title: "MoodLens",
    subtitle: "Computer Vision",
    description:
      "A Computer Vision project for Emotion Recognition in Pictures & Video. The job is to train a model to recognize happiness, sadness, anger, fear, or surprise in images and videos.",
    techs: ["OpenCV", "Python", "PyTorch", "Pandas", "NumPy", "Matplotlib"],
    link: "https://github.com/MartinJanev/MoodLens",
    featured: true,
  },
  // Hidden until ready: uncomment to show.
  // {
  //   title: "Early Sepsis Prediction",
  //   subtitle: "Data Engineering & ML",
  //   description:
  //     "An end-to-end ETL pipeline and PostgreSQL data warehouse over the PhysioNet/CinC 2019 ICU dataset (~40,000 patients): cleaning, a star schema, data-quality checks and a leakage-safe, ML-ready feature mart. Next step: interpretable models for early sepsis prediction.",
  //   techs: ["Python", "Polars", "dbt", "PostgreSQL", "Docker"],
  //   link: "https://github.com/borjannn/sepsis-prediction-data-pipeline",
  //   featured: true,
  //   status: "In progress",
  // },
  {
    title:
      "Bayesian Linear Regression with MCMC method in Parkinson's Telemonitoring",
    subtitle: "Probabilistic Modeling with Markov Chain",
    description:
      "Applied Bayesian linear regression using Markov Chain Monte Carlo (MCMC) to analyze and predict telemonitoring data in Parkinson's disease. The project demonstrates uncertainty quantification and parameter inference for clinical time-series data.",
    techs: ["Python", "MCMC", "Bayesian Statistics", "NumPyro"],
    link: "https://github.com/MartinJanev/MC_Regression",
  },
  {
    title:
      "Parallel Fraud Detection with Large-Scale Financial Relationship Graphs",
    subtitle: "Parallel Graph Processing",
    description:
      "This research explores the application of concurrent graph processing techniques to enhance fraud detection in large-scale financial relationship graphs. It proposes a novel approach leveraging distributed computing frameworks to efficiently analyze complex financial networks, identify suspicious patterns, and improve the accuracy of fraud detection algorithms.",
    techs: [
      "Graph Theory",
      "Concurrent Computing",
      "Python",
      "NetworkX",
      "Joblib",
      "Numba",
    ],
    link: "https://github.com/MartinJanev/FraudDetection",
  },
  // {
  //   title: "EventifyNow",
  //   subtitle: "Web App",
  //   description:
  //     "Event management system built with Angular & Firebase—create, RSVP, and manage events through a clean, responsive UI.",
  //   techs: ["Angular", "TypeScript", "Firebase", "CKEditor"],
  //   link: "https://github.com/MartinJanev/event-management-system",
  // },
];
