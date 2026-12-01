import type { ResearchItem } from "../../types/content";

/**
 * TODO(Martin): `year` and `venue` are intentionally absent — I did not want to
 * invent publication dates or venues. Fill them in and the rows will render
 * them beside the status automatically. Same for `paperLink` (PDF/DOI).
 */
export const research: ResearchItem[] = [
  {
    title:
      "Comparison of MI-based and Classical Feature Selection Methods in ML processes",
    subtitle: "Information Theory in Machine Learning",
    description:
      "Empirical comparison of MI-based and classical feature selection methods on large-scale tabular datasets using logistic regression and gradient boosting. Evaluated performance, stability, and computational cost, showing MI-based methods are competitive but offer no systematic advantages over classical baselines.",
    techs: ["Python", "PyTorch", "CUDA", "Scikit-learn", "Pandas", "NumPy"],
    link: "https://github.com/MartinJanev/MI-FS-Paper",
    status: "Student Paper",
    proceedings:
      "23rd International Conference on Informatics and Information Technologies (CIIT)",
    proceedingsLink:
      "https://ciit.finki.ukim.mk/proceedings/ciit-2026-proceedings.pdf",
  },
  {
    title: "Spiking Neural Networks for Formal Language Processing",
    subtitle: "Neural Networks and Formal Languages",
    description:
      "Exploring the application of spiking neural networks in formal language recognition tasks. We compare the performance of spiking neural networks with traditional recurrent neural networks on various formal language benchmarks, analyzing their capabilities in terms of learning efficiency, generalization, and computational requirements.",
    techs: [
      "Neural Networks",
      "Formal Languages",
      "Python",
      "PyTorch",
      "NumPy",
    ],
    link: "https://github.com/MartinJanev/SNN",
    status: "Standard Paper",
  },
  // Hidden until ready: uncomment to show.
  // {
  //   title: "MafiaLab: LLM Agents in Social Deduction Games",
  //   subtitle: "Large Language Models",
  //   description:
  //     "An independent, open-source reimplementation of the Mini-Mafia benchmark from the paper Deceive, Detect, and Disclose. It measures how well large language models deceive, spot lies, and share information when they play against each other.",
  //   techs: ["Python", "Ollama", "Pydantic"],
  //   link: "https://github.com/MartinJanev/MafiaLab",
  //   status: "Paper in progress",
  // },
  // {
  //   title: "Internal Inference Steering",
  //   subtitle: "Large Language Models",
  //   description:
  //     "Steering an LLM to answer in a precisely chosen natural language by intervening in the internal layers of its architecture, rather than through the prompt.",
  //   techs: ["Python", "PyTorch"],
  //   link: null,
  //   status: "Upcoming paper",
  // },
  // Planned, not shown yet:
  // - Paper from the MANU Machine Learning Researcher internship (3D vision-language models for medical imaging).
  // - Research Methodologies course paper on AI hallucination detection
  //   (drafts in ~/Documents/4 година/7 семестар/Методологија на инстражување).
];
