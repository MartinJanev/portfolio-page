import Section from "../Section";
import Card from "../ui/Card";
import ExtLink from "../ui/ExtLink";
import Tag, { TagList } from "../ui/Tag";
import { projects } from "../data/ProjectData";
import type { ProjectItem } from "../../types/content";

const CodeLink = ({ link }: Pick<ProjectItem, "link">) =>
  link ? (
    <ExtLink href={link}>Code</ExtLink>
  ) : (
    <span style={{ color: "var(--text-muted)" }}>Coming soon</span>
  );

export const Projects = () => {
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);

  return (
    <Section id="projects" title="Projects">
      <ul className="space-y-5">
        {featured.map((p) => (
          <li key={p.title}>
            <Card>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    {p.status && <Tag>{p.status}</Tag>}
                    {p.subtitle && (
                      <p
                        className="text-xs font-medium uppercase tracking-wide"
                        style={{ color: "var(--text-muted)" }}
                      >
                        {p.subtitle}
                      </p>
                    )}
                  </div>
                  <h3
                    className="mt-1 font-semibold"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {p.title}
                  </h3>
                </div>
                <span className="shrink-0 text-sm">
                  <CodeLink link={p.link} />
                </span>
              </div>
              <p
                className="mt-3 text-sm leading-relaxed"
                style={{ color: "var(--text-secondary)" }}
              >
                {p.description}
              </p>
              <TagList items={p.techs} />
            </Card>
          </li>
        ))}
      </ul>

      {others.length > 0 && (
        <>
          <h3
            className="mt-10 mb-2 text-sm font-semibold"
            style={{ color: "var(--text-primary)" }}
          >
            Other projects
          </h3>
          <ul className="text-sm">
            {others.map((p) => (
              <li
                key={p.title}
                className="flex items-baseline justify-between gap-4 border-b py-3"
                style={{ borderColor: "var(--border-color)" }}
              >
                <span>
                  <span style={{ color: "var(--text-primary)" }}>
                    {p.title}
                  </span>
                  {p.subtitle && (
                    <span style={{ color: "var(--text-muted)" }}>
                      {" "}
                      · {p.subtitle}
                    </span>
                  )}
                </span>
                <CodeLink link={p.link} />
              </li>
            ))}
          </ul>
        </>
      )}
    </Section>
  );
};
