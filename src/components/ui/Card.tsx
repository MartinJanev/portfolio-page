import type { PropsWithChildren } from "react";

export default function Card({
  className = "",
  children,
}: PropsWithChildren<{ className?: string }>) {
  return (
    <div
      className={`rounded-xl p-5 ${className}`}
      style={{
        backgroundColor: "var(--card-bg-solid)",
        border: "1px solid var(--card-border)",
        boxShadow: "var(--card-shadow)",
      }}
    >
      {children}
    </div>
  );
}
