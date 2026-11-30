import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  label: string;
  tone: "dark" | "light";
  children: ReactNode;
};

// Every content section shares one container (left edge, max width, gutter)
// and one vertical rhythm. The "/ Label" eyebrow is the section's heading.
export default function Section({ id, label, tone, children }: SectionProps) {
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`${tone === "dark" ? "surface-dark" : "surface-light"} py-24 md:py-36`}
    >
      <div className="page-container">
        <h2 id={headingId} className="text-small mb-8 md:mb-10">
          <span
            aria-hidden="true"
            className={tone === "dark" ? "text-cream/70" : "text-muted"}
          >
            /
          </span>{" "}
          {label}
        </h2>
        {children}
      </div>
    </section>
  );
}
