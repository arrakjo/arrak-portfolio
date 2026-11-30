import { ArrowRightIcon } from "@phosphor-icons/react/dist/csr/ArrowRight";

// Bars behind the hero. Positions are percentages of the
// hero, so the pattern scales to any screen without tiling.
const TIMELINE_BARS = [
  { top: 14, left: 56, width: 18, delay: 0 },
  { top: 22, left: 66, width: 26, delay: 120 },
  { top: 30, left: 60, width: 12, delay: 240 },
  { top: 38, left: 74, width: 20, delay: 360 },
  { top: 46, left: 68, width: 30, delay: 480 },
  { top: 54, left: 82, width: 14, delay: 600, highlight: true },
  { top: 70, left: 50, width: 22, delay: 720 },
  { top: 78, left: 62, width: 34, delay: 840 },
  { top: 86, left: 40, width: 16, delay: 960 },
];

function TimelineBackground() {
  return (
    <div
      className="absolute inset-0 pointer-events-none opacity-70 md:opacity-100"
      aria-hidden="true"
    >
      {TIMELINE_BARS.map((bar) => (
        <div
          key={bar.top}
          className="absolute inset-x-0"
          style={{ top: `${bar.top}%` }}
        >
          {/* Row rule fades in from the left so it never crosses the copy. */}
          <div className="h-px bg-linear-to-r from-transparent via-cream/10 to-cream/10" />
          <div
            className={`timeline-bar absolute top-2 h-2 md:h-3 rounded-full ${
              bar.highlight ? "bg-accent/70" : "bg-cream/15"
            }`}
            style={{
              left: `${bar.left}%`,
              width: `${bar.width}%`,
              animationDelay: `${bar.delay}ms`,
            }}
          />
        </div>
      ))}
    </div>
  );
}

export default function HomeScreen() {
  return (
    <section
      id="home"
      aria-label="Introduction"
      className="surface-dark relative flex items-center min-h-svh overflow-hidden pt-32 pb-24"
    >
      <TimelineBackground />

      <div className="page-container relative">
        <p className="font-mono text-label uppercase text-cream/70">
          Idea · Experiment · Release
        </p>

        <h1 className="mt-8 text-display font-light tracking-tight">
          Joosep Arrak
        </h1>

        <p className="mt-8 text-title md:text-heading font-normal">
          Software Engineer.{" "}
          <span className="font-light text-cream/80">
            Frontend &amp; AI-native.
          </span>
        </p>

        <p className="mt-6 max-w-xl text-body md:text-lead font-light text-cream/80">
          I build product features end to end, across frontend and backend, and
          lead the projects that ship them. Most recently I took a Gantt
          timeline from a fake door test to release for all users in about two
          months.
        </p>

        <div className="flex flex-wrap items-center gap-x-8 gap-y-4 mt-10">
          <a
            href="#work"
            className="group flex items-center gap-2 px-4 py-3 text-small uppercase border border-cream hover:bg-cream hover:text-ink transition-colors duration-150"
          >
            See my work
            <ArrowRightIcon
              size={18}
              aria-hidden="true"
              className="transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transition-none"
            />
          </a>
          <a
            href="#contact"
            className="text-small uppercase underline underline-offset-4 decoration-cream/40 hover:decoration-cream transition-colors duration-150"
          >
            Get in touch
          </a>
        </div>
      </div>
    </section>
  );
}
