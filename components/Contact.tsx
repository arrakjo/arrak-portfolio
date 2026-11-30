import { AtIcon } from "@phosphor-icons/react/dist/csr/At";
import { GithubLogoIcon } from "@phosphor-icons/react/dist/csr/GithubLogo";
import { LinkedinLogoIcon } from "@phosphor-icons/react/dist/csr/LinkedinLogo";
import Image from "next/image";
import Section from "./Section";

// Source is 1502x1446; `sizes` lets the browser pick a 2x file on retina.
const PHOTO = {
  src: "https://eu-central-1.graphassets.com/AvcERQJfuQROEUI5hY2lcz/cmvux40ce1lh607ticmky4ojh",
  alt: "Joosep Arrak smiling outdoors, with green hills and a lake behind him",
  width: 1502,
  height: 1446,
};

const LINKS = [
  {
    href: "mailto:jooseparrak@gmail.com",
    label: "jooseparrak@gmail.com",
    Icon: AtIcon,
    external: false,
  },
  {
    href: "https://linkedin.com/in/jooseparrak",
    label: "linkedin.com/in/jooseparrak",
    Icon: LinkedinLogoIcon,
    external: true,
  },
  {
    href: "https://github.com/arrakjo",
    label: "github.com/arrakjo",
    Icon: GithubLogoIcon,
    external: true,
  },
];

export default function Contact() {
  return (
    <Section id="contact" label="Contact" tone="light">
      <div className="grid items-center gap-16 lg:grid-cols-2">
        <div>
          <div className="flex items-center justify-between gap-6">
            <p className="text-heading font-light">Say hello!</p>
            {/* Round crop, only on smaller screens */}
            <Image
              {...PHOTO}
              alt={PHOTO.alt}
              sizes="96px"
              className="size-20 sm:size-24 shrink-0 rounded-full object-cover lg:hidden"
            />
          </div>

          <ul className="mt-8 space-y-4 text-body">
            {LINKS.map(({ href, label, Icon, external }) => (
              <li key={href} className="flex items-center gap-4">
                <Icon size={24} aria-hidden="true" className="shrink-0" />
                <a
                  href={href}
                  {...(external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="underline underline-offset-4 decoration-ink/30 hover:decoration-ink transition-colors duration-150"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <div className="pt-16">
            <p className="text-lead font-light">
              I&apos;ve built this page using
            </p>
            <p className="font-mono text-label uppercase text-muted mt-2">
              Next.js / Tailwind / GraphQL / Hygraph / Vercel
            </p>
          </div>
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
