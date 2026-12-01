import Section from "../Section";
import { aboutBio, techGroups } from "../data/AboutData";

export const About = () => (
  <Section id="about" title="About">
    <div className="space-y-4">
      {aboutBio.map((paragraph) => (
        <p
          key={paragraph.slice(0, 32)}
          className="leading-relaxed [&_strong]:font-semibold [&_strong]:text-[var(--text-primary)]"
          style={{ color: "var(--text-secondary)" }}
          dangerouslySetInnerHTML={{ __html: paragraph }}
        />
      ))}
    </div>
    <dl className="mt-8 space-y-2 text-sm">
      {techGroups.map((group) => (
        <div key={group.label} className="sm:flex sm:gap-4">
          <dt
            className="font-medium sm:w-48 sm:shrink-0"
            style={{ color: "var(--text-primary)" }}
          >
            {group.label}
          </dt>
          <dd style={{ color: "var(--text-secondary)" }}>
            {group.items.join(", ")}
          </dd>
        </div>
      ))}
    </dl>
  </Section>
);
