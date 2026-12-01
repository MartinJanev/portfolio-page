import Section from "../Section";
import Card from "../ui/Card";
import ExtLink from "../ui/ExtLink";
import Tag, { TagList } from "../ui/Tag";
import { research } from "../data/ResearchData";

export const Research = () => (
  <Section id="research" title="Research">
    <ul className="space-y-5">
      {research.map((r) => {
        const meta = [r.subtitle, r.venue, r.year].filter(Boolean).join(" · ");
        return (
          <li key={r.title}>
            <Card>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                {r.status && <Tag>{r.status}</Tag>}
                {meta && (
                  <span
                    className="text-xs"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {meta}
                  </span>
                )}
              </div>
              <h3
                className="mt-3 font-semibold leading-snug"
                style={{ color: "var(--text-primary)" }}
              >
                {r.title}
              </h3>
              {r.proceedings && (
                <p
                  className="mt-1 text-sm"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Published in{" "}
                  {r.proceedingsLink ? (
                    <ExtLink href={r.proceedingsLink}>{r.proceedings}</ExtLink>
                  ) : (
                    r.proceedings
                  )}
                </p>
              )}
              <p
                className="mt-3 text-sm leading-relaxed"
                style={{ color: "var(--text-secondary)" }}
              >
                {r.description}
              </p>
              <TagList items={r.techs} />
              <div className="mt-4 flex flex-wrap gap-5 text-sm">
                {r.paperLink && <ExtLink href={r.paperLink}>Paper</ExtLink>}
                {r.link ? (
                  <ExtLink href={r.link}>Code</ExtLink>
                ) : (
                  <span style={{ color: "var(--text-muted)" }}>
                    Code coming soon
                  </span>
                )}
              </div>
            </Card>
          </li>
        );
      })}
    </ul>
  </Section>
);
