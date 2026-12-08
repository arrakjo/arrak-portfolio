import { AtIcon } from "@phosphor-icons/react/dist/csr/At";
import { GithubLogoIcon } from "@phosphor-icons/react/dist/csr/GithubLogo";
import { LinkedinLogoIcon } from "@phosphor-icons/react/dist/csr/LinkedinLogo";
import Section from "./Section";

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
      <p className="text-heading font-light">Say hello!</p>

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
        <p className="text-lead font-light">I&apos;ve built this page using</p>
        <p className="font-mono text-label uppercase text-muted mt-2">
          Next.js / Tailwind / GraphQL / Hygraph / Vercel
        </p>
      </div>
    </Section>
  );
}
