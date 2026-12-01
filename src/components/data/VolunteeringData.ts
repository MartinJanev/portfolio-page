import type { ExperienceItem } from "../../types/content";

/**
 * Entries with start === end are one-off events and render grouped under
 * "Event volunteering". Details come from public/martin-janev.pdf.
 */
export const volunteeringRoles: ExperienceItem[] = [
  {
    title: "EESTEC LC Skopje",
    start: "2023-10",
    end: "present",
    roles: [
      "Workshop Speaker at Back to Basics",
      "Head of Logistics at EESTEC Academy Robotics",
    ],
    description:
      "Running workshops and event logistics for the local EESTEC committee, alongside student community building.",
  },
  {
    title: "Volunteer at SIM",
    org: "Scout Association of Macedonia",
    start: "2020-01",
    end: "present",
    description:
      "Volunteering in various scouting activities and events, promoting youth engagement, community service and development throught many workshops, activities and events.",
  },
  {
    title: "Scout Member",
    org: "Equinox Scout Shtip",
    start: "2018-09",
    end: "present",
    description:
      "Contributed to a community of scouts in organizing events, developing leadership skills, and promoting informal education among youth.",
  },
  {
    title: "What The Stack",
    start: "2026-09",
    end: "2026-09",
    description:
      "Front-of-house and registration for the What The Stack conference.",
    link: "https://wts.sh",
  },
  {
    title: "AI Tech Summit",
    start: "2026-09",
    end: "2026-09",
    description:
      "Logistics and technical support for the AI Tech Summit and its student hackathon.",
    link: "https://techsummit.ai/",
  },
  {
    title: "Startup Revolution AI Summit",
    start: "2026-10",
    end: "2026-10",
    description:
      "Stage support and logistics for the Startup Revolution AI Summit, a conference focused on AI and entrepreneurship.",
    link: "https://startuprevolution.ai/",
  },
  {
    title: "DevFest Skopje",
    start: "2024-11", // TODO(Martin): confirm month
    end: "2024-11",
    description: "Responsible for the conference's VibeLounge.",
    link: "https://devfestskopje.com/",
  },
];
