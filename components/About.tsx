import Image from "next/image";
import ResumeButton from "./ResumeButton";
import Section from "./Section";

// Source is 1502x1446; `sizes` lets the browser pick a 2x file on retina.
const PHOTO = {
  src: "https://eu-central-1.graphassets.com/AvcERQJfuQROEUI5hY2lcz/cmvux40ce1lh607ticmky4ojh",
  alt: "Joosep Arrak smiling outdoors, with green hills and a lake behind him",
  width: 1502,
  height: 1446,
};

export default function About() {
  return (
    <Section id="about" label="About me" tone="light">
      <div className="grid items-center gap-16 lg:grid-cols-2">
        <div>
          <div className="space-y-5 md:space-y-6 text-title font-light">
            <p>
              I&apos;m from <span className="font-medium">Estonia</span>,
              <br />
              working remotely.
            </p>
            <p>
              <span className="font-medium">Software Engineer</span>,
              <br />
              frontend first.
            </p>
            <p>
              Building with
              <br />
              <span className="font-medium">React, TypeScript & Node.js</span>.
            </p>
            <p>
              <span className="font-medium">AI-native</span>: using Claude Code
              &
              <br />
              AI-tooling to plan, build and review.
            </p>
            <p>Self-taught.</p>
          </div>

          {/* Round crop, only on smaller screens */}
          <Image
            {...PHOTO}
            alt={PHOTO.alt}
            sizes="154px"
            className="mt-10 size-[154px] rounded-full object-cover lg:hidden"
          />

          <ResumeButton className="mt-10 md:mt-14" />
        </div>

        {/* Full photo, only on larger screens */}
        <div className="hidden lg:flex justify-center">
          <Image
            {...PHOTO}
            alt={PHOTO.alt}
            sizes="387px"
            className="w-[387px] h-auto"
          />
        </div>
      </div>
    </Section>
  );
}
