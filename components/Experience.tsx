import ResumeButton from "./ResumeButton";
import Section from "./Section";
import type { Employment } from "./utils/employment.utils";

type ExperienceProps = {
  employmentData: Employment[];
};

function Experience({ employmentData }: ExperienceProps) {
  return (
    <Section id="experience" label="Experience" tone="light">
      <ol>
        {employmentData.map((item, index) => {
          const isLast = index === employmentData.length - 1;
          return (
            <li key={item.id} className="relative pl-8 pb-10 last:pb-0">
              {/* Connector runs from this dot to the next, so the line is
                  continuous and ends exactly on the first and last dots. */}
              {!isLast && (
                <span
                  aria-hidden="true"
                  className="absolute left-[5px] top-4 h-full w-px bg-ink/25"
                />
              )}
              <span
                aria-hidden="true"
                className="absolute left-0 top-2.5 size-[11px] rounded-full bg-ink ring-4 ring-cream"
              />
              <h3 className="text-title font-light">{item.position}</h3>
              <p className="text-small mt-1">
                {item.company}
                <span aria-hidden="true" className="mx-2 text-muted">
                  —
                </span>
                <span className="text-muted tabular-nums">
                  {item.start} – {item.end}
                </span>
              </p>
            </li>
          );
        })}
      </ol>

      <ResumeButton className="mt-14" />
    </Section>
  );
}

export default Experience;
