import Image from "next/image";
import ResumeButton from "./ResumeButton";
import Section from "./Section";

const PHOTO_ALT =
  "Joosep Arrak singing into a microphone while playing an acoustic guitar, in black and white";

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
            src="https://ik.imagekit.io/c0wz4am8etl/Arrak_Portfolio/Live_alt.png"
            alt={PHOTO_ALT}
            width={154}
            height={154}
            className="mt-10 lg:hidden"
          />

          <ResumeButton className="mt-10 md:mt-14" />
        </div>

        {/* Full photo, only on larger screens */}
        <div className="hidden lg:flex justify-center">
          <Image
            src="https://ik.imagekit.io/c0wz4am8etl/Arrak_Portfolio/Live.jpg"
            alt={PHOTO_ALT}
            width={387}
            height={580}
            sizes="387px"
          />
        </div>
      </div>
    </Section>
  );
}
