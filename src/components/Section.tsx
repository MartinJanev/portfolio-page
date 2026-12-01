import type { PropsWithChildren } from "react";

export default function Section({
  id,
  title,
  children,
}: PropsWithChildren<{ id: string; title: string }>) {
  return (
    <section id={id} className="scroll-mt-12 py-12 lg:py-16">
      <h2
        className="mb-8 text-sm font-semibold uppercase tracking-widest"
        style={{ color: "var(--text-primary)" }}
      >
        {title}
      </h2>
      {children}
    </section>
  );
}
