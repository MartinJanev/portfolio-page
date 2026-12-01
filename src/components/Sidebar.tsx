import { useState } from "react";
import { FaCheck, FaEnvelope } from "react-icons/fa";
import useScrollSpy from "../hooks/useScrollSpy";
import { ThemeToggle } from "./ThemeToggle";
import avatarJpg from "../assets/MartinJanev.jpg";
import avatarWebp from "../assets/MartinJanev.webp";
import {
  contactData,
  cvDownloadName,
  cvUrl,
  portfolioEmail,
} from "./data/ContactData";

// Each id must match a <Section id> in App, or scroll-spy never highlights it.
const links = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "research", label: "Research" },
  { id: "projects", label: "Projects" },
  { id: "volunteering", label: "Volunteering" },
];
const ids = links.map((l) => l.id);

const buttonStyle = {
  border: "1px solid var(--border-color)",
  color: "var(--text-primary)",
};

export const Sidebar = () => {
  const active = useScrollSpy(ids, "0px 0px -55% 0px");
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "failed">(
    "idle",
  );

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(portfolioEmail);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("failed");
    }
    setTimeout(() => setCopyStatus("idle"), 1500);
  }

  return (
    <header className="pt-16 pb-4 lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-80 lg:shrink-0 lg:flex-col lg:justify-between lg:py-20">
      <div>
        <picture>
          <source srcSet={avatarWebp} type="image/webp" />
          <img
            src={avatarJpg}
            alt="Martin Janev"
            width={80}
            height={80}
            fetchPriority="high"
            className="h-20 w-20 rounded-full object-cover lg:h-28 lg:w-28"
          />
        </picture>
        <h1
          className="mt-5 text-4xl font-bold tracking-tight"
          style={{ color: "var(--text-primary)" }}
        >
          Martin Janev
        </h1>
        <p
          className="mt-3 leading-relaxed"
          style={{ color: "var(--text-secondary)" }}
        >
          Computer Science student at FCSE Skopje and Machine Learning
          Researcher Intern, working on interpretable ML for healthcare.
        </p>
        <p
          className="mt-4 inline-flex items-center gap-2 text-sm font-medium"
          style={{ color: "var(--accent-green)" }}
        >
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-green-500"
          />
          Open to job opportunities
        </p>

        <nav aria-label="Sections" className="mt-12 hidden lg:block">
          <ul className="space-y-1">
            {links.map(({ id, label }) => {
              const isActive = active === id;
              return (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    aria-current={isActive ? "page" : undefined}
                    className="group flex items-center gap-3 py-1.5 text-xs font-semibold uppercase tracking-widest transition-colors"
                    style={{
                      color: isActive
                        ? "var(--text-primary)"
                        : "var(--text-muted)",
                    }}
                  >
                    <span
                      aria-hidden="true"
                      className={`h-px transition-all group-hover:w-14 ${isActive ? "w-14" : "w-8"}`}
                      style={{ backgroundColor: "currentColor" }}
                    />
                    {label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      <div className="mt-8">
        <div className="flex flex-wrap gap-3 text-sm font-medium">
          <a
            href={cvUrl}
            download={cvDownloadName}
            className="rounded-lg bg-green-600 px-4 py-2 text-white transition hover:bg-green-500"
          >
            Download CV
          </a>
          <button
            type="button"
            onClick={copyEmail}
            aria-live="polite"
            className="inline-flex items-center gap-2 rounded-lg px-4 py-2 transition hover:bg-white/5"
            style={buttonStyle}
          >
            {copyStatus === "copied" ? (
              <>
                <FaCheck className="text-green-500" /> Copied!
              </>
            ) : copyStatus === "failed" ? (
              "Copy failed"
            ) : (
              <>
                <FaEnvelope /> Copy email
              </>
            )}
          </button>
        </div>
        <div className="mt-6 flex items-center gap-5">
          {contactData.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              title={label}
              className="transition-colors hover:text-[var(--accent-green)]"
              style={{ color: "var(--text-secondary)" }}
            >
              <Icon size={22} />
            </a>
          ))}
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
};
