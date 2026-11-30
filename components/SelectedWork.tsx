import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/csr/ArrowUpRight";
import Section from "./Section";
import { highlights, sideProject } from "./utils/work.utils";

const TAG = "border border-cream/30 px-2 py-1 font-mono text-label uppercase";
const META = "text-label uppercase text-cream/70";

export default function SelectedWork() {
  return (
    <Section id="work" label="Selected work" tone="dark">
      <h3 className="text-heading font-light mb-10">
        Highlights at Pipedrive.
      </h3>

      <ul className="grid gap-6 md:grid-cols-2 mb-24">
        {highlights.map((item) => (
          <li
            key={item.title}
            className="flex flex-col border border-cream/20 p-6"
          >
            <span className={`w-fit ${TAG}`}>{item.tag}</span>
            <h4 className="text-title font-light mt-6">{item.title}</h4>
            <p className={`${META} mt-1`}>{item.role}</p>
            <p className="text-small font-light text-cream/80 mt-4">
              {item.summary}
            </p>
            <a
              href={item.link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-fit flex items-center gap-1 mt-auto pt-6 text-small underline underline-offset-4 decoration-cream/40 hover:decoration-cream transition-colors duration-150"
            >
              Help centre: {item.link.label}
              <ArrowUpRightIcon size={16} aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>

      <h3 className="text-heading font-light mb-10">Side project.</h3>

      <div className="flex flex-col md:flex-row md:items-center gap-8 md:gap-16 border border-cream/20 p-6 md:p-8">
        <div className="grow">
          <div className="flex items-center gap-4">
            <span className={TAG}>{sideProject.tag}</span>
            <span className="font-mono text-label text-cream/70">
              {sideProject.years}
            </span>
          </div>
          <h4 className="text-title font-light mt-6">{sideProject.title}</h4>
          <p className={`${META} mt-1`}>{sideProject.role}</p>
          <p className="text-small font-light text-cream/80 mt-4 max-w-2xl">
            {sideProject.summary}
          </p>
        </div>
        <div className="shrink-0">
          <p className="text-heading font-light tabular-nums">
            {sideProject.stat.value}
          </p>
          <p className={`${META} mt-2`}>{sideProject.stat.label}</p>
        </div>
      </div>
    </Section>
  );
}
