import type { IconType } from "react-icons";

export interface ContactItem {
  label: string;
  href: string;
  icon: IconType;
}

export interface ExperienceItem {
  title: string;
  org?: string;
  start: string; // "YYYY-MM"
  end: string; // "YYYY-MM" or "present"
  description?: string;
  /** Sub-roles held within the same commitment, shown as one line. */
  roles?: string[];
  tags?: string[];
  /** External page for the role or event. */
  link?: string;
}

export interface ProjectItem {
  title: string;
  /** Category label shown above the title. */
  subtitle?: string;
  description: string;
  techs?: string[];
  link?: string | null;
  featured?: boolean;
  /** e.g. "In progress"; shown as a badge. Omit for finished work. */
  status?: string;
}

export interface ResearchItem {
  title: string;
  subtitle?: string;
  description: string;
  techs?: string[];
  /** Code repository. */
  link?: string | null;
  /** Direct link to a PDF/DOI, when one exists. */
  paperLink?: string | null;
  year?: string;
  venue?: string;
  status?: string;
  proceedings?: string;
  proceedingsLink?: string | null;
}

export type TechGroup = {
  label: string;
  items: string[];
};
