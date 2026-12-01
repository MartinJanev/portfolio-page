import Section from "../Section";
import Row from "../ui/Row";
import { TagList } from "../ui/Tag";
import { experience } from "../data/ExperienceData";
import { fmtRange } from "../../utils/fmtRange";
import { sortByRecency } from "../../utils/sortByRecency";

export const Experience = () => (
  <Section id="experience" title="Experience">
    <ol className="space-y-10">
      {sortByRecency(experience).map((it) => (
        <Row
          key={`${it.title}-${it.start}`}
          when={fmtRange(it.start, it.end)}
          title={
            <>
              {it.title}
              {it.org && (
                <span
                  className="font-normal"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {" "}
                  · {it.org}
                </span>
              )}
            </>
          }
        >
          {it.description && (
            <p
              className="mt-2 text-sm leading-relaxed"
              style={{ color: "var(--text-secondary)" }}
            >
              {it.description}
            </p>
          )}
          <TagList items={it.tags} />
        </Row>
      ))}
    </ol>
  </Section>
);
