import type { PropsWithChildren } from "react";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";

export default function ExtLink({
  href,
  children,
}: PropsWithChildren<{ href: string }>) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 font-medium underline-offset-4 hover:underline"
      style={{ color: "var(--accent-green)" }}
    >
      {children}
      <FaArrowUpRightFromSquare aria-hidden="true" size={10} />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}
