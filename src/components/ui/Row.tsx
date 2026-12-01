import type { PropsWithChildren, ReactNode } from "react";

/** A dated entry: date column on the left from `sm` up, stacked above on phones. */
export default function Row({
  when,
  title,
  children,
}: PropsWithChildren<{ when: string; title: ReactNode }>) {
  return (
    <li className="grid gap-1 sm:grid-cols-[9.5rem_1fr] sm:gap-6">
      <p
        className="pt-0.5 text-xs font-medium uppercase tracking-wide tabular-nums"
        style={{ color: "var(--text-muted)" }}
      >
        {when}
      </p>
      <div>
        <h3 className="font-semibold" style={{ color: "var(--text-primary)" }}>
          {title}
        </h3>
        {children}
      </div>
    </li>
  );
}
