import Section from "./Section";
import { skills } from "./utils/skills.utils";

export default function Skills() {
  return (
    <Section id="skills" label="Skills" tone="dark">
      <dl className="border-t border-cream/15">
        {skills.map((group) => (
          <div
            key={group.title}
            className="grid gap-2 border-b border-cream/15 py-6 md:grid-cols-[12rem_1fr] md:gap-8"
          >
            <dt className="text-title font-light">{group.title}.</dt>
            <dd>
              <ul className="flex flex-wrap gap-x-5 gap-y-2 text-body text-cream/80 md:pt-1">
                {group.items.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
