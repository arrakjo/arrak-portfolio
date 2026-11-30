import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/csr/ArrowUpRight";
import Image from "next/image";
import Section from "./Section";
import {
  highlights,
  sideProject,
  type Highlight,
  type HighlightMedia,
} from "./utils/work.utils";

const TAG = "border border-cream/30 px-2 py-1 font-mono text-label uppercase";
const META = "text-label uppercase text-cream/70";

const caseStudies = highlights.filter((item) => item.media);
const cards = highlights.filter((item) => !item.media);

export default function SelectedWork() {
  return (
    <Section id="work" label="Selected work" tone="dark">
      <h3 className="text-heading font-light mb-10">
        Highlights at Pipedrive.
      </h3>

      <ul>
        {caseStudies.map((item, index) => (
          <li
            key={item.title}
            className="grid gap-8 md:grid-cols-12 md:gap-12 md:items-center border-t border-cream/15 py-10 md:py-14"
          >
            <div
              className={`md:col-span-7 ${index % 2 === 1 ? "md:order-2" : ""}`}
            >
              {item.media && <MediaFrame media={item.media} />}
            </div>
            <div className="md:col-span-5 flex flex-col">
              <HighlightText item={item} />
            </div>
          </li>
        ))}
      </ul>

      <ul className="grid gap-6 md:grid-cols-2 mt-6">
        {cards.map((item) => (
          <li
            key={item.title}
            className="flex flex-col border border-cream/20 p-6"
          >
            <HighlightText item={item} />
          </li>
        ))}
      </ul>

      <p className="text-label text-cream/60 mt-6 mb-24">
        Images from Pipedrive&apos;s help centre.
      </p>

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

function HighlightText({ item }: { item: Highlight }) {
  return (
    <>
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
    </>
  );
}

// Light product recordings on a dark page: a soft outer frame, a rounded
// white inner surface and a shadow, so they sit on the page, not on top of it.
function MediaFrame({ media }: { media: HighlightMedia }) {
  const visibleHeight = media.cropHeight ?? media.height;

  return (
    <div className="rounded-xl border border-cream/12 bg-cream/5 p-1.5">
      <div
        className="overflow-hidden rounded-lg bg-white shadow-2xl shadow-black/50"
        style={{ aspectRatio: `${media.width} / ${visibleHeight}` }}
      >
        {/* Animated GIF: served as-is, the optimizer would drop the animation. */}
        <Image
          src={media.src}
          width={media.width}
          height={media.height}
          alt={media.alt}
          unoptimized
          className="block w-full h-full object-cover object-top"
        />
      </div>
    </div>
  );
}
