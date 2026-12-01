import Section from "../Section";
import Row from "../ui/Row";
import ExtLink from "../ui/ExtLink";
import { volunteeringRoles } from "../data/VolunteeringData";
import { fmtRange } from "../../utils/fmtRange";
import { sortByRecency } from "../../utils/sortByRecency";

const muted = { color: "var(--text-secondary)" };

export const Volunteering = () => {
  const sorted = sortByRecency(volunteeringRoles);
  const ongoing = sorted.filter((r) => r.start !== r.end);
  const events = sorted.filter((r) => r.start === r.end);

  return (
    <Section id="volunteering" title="Volunteering">
      <ol className="space-y-10">
        {ongoing.map((r) => (
          <Row
            key={`${r.title}-${r.start}`}
            when={fmtRange(r.start, r.end)}
            title={
              <>
                {r.title}
                {r.org && r.org !== r.title && (
                  <span className="font-normal" style={muted}>
                    {" "}
                    · {r.org}
                  </span>
                )}
              </>
            }
          >
            {r.roles && (
              <p
                className="mt-1 text-sm"
                style={{ color: "var(--text-primary)" }}
              >
                {r.roles.join(" · ")}
              </p>
            )}
            {r.description && (
              <p className="mt-2 text-sm leading-relaxed" style={muted}>
                {r.description}
              </p>
            )}
          </Row>
        ))}

        {events.length > 0 && (
          <Row
            when={`${events[events.length - 1].start.slice(0, 4)} — Present`}
            title="Event volunteering"
          >
            <ul className="mt-2 space-y-2 text-sm">
              {events.map((e) => (
                <li key={`${e.title}-${e.start}`} style={muted}>
                  {e.link ? (
                    <ExtLink href={e.link}>{e.title}</ExtLink>
                  ) : (
                    e.title
                  )}
                  {e.description && <> — {e.description}</>}
                </li>
              ))}
            </ul>
          </Row>
        )}
      </ol>
    </Section>
  );
};
