import { FilePdfIcon } from "@phosphor-icons/react/dist/csr/FilePdf";
import { LinkedinLogoIcon } from "@phosphor-icons/react/dist/csr/LinkedinLogo";
import { LINKEDIN_URL, RESUME_PDF_URL } from "./utils/resume.utils";

const VARIANTS: Record<ResumeButtonVariant, string> = {
  dark: "bg-ink text-cream hover:bg-ink-deep",
  light: "bg-cream text-ink hover:bg-white",
};

type ResumeButtonVariant = "dark" | "light";

type ResumeButtonProps = {
  variant?: ResumeButtonVariant;
  className?: string;
  /** Stretch to the container and use the short label (mobile menu). */
  fullWidth?: boolean;
};

export default function ResumeButton({
  variant = "dark",
  className = "",
  fullWidth = false,
}: ResumeButtonProps) {
  const hasPdf = Boolean(RESUME_PDF_URL);
  const Icon = hasPdf ? FilePdfIcon : LinkedinLogoIcon;
  // The PDF is on another origin, where browsers ignore `download`, so both
  // targets open in a new tab instead of navigating away from the site.
  const href = RESUME_PDF_URL ?? LINKEDIN_URL;

  const label = hasPdf
    ? fullWidth
      ? "Resume (PDF)"
      : "View resume (PDF)"
    : fullWidth
      ? "Resume on LinkedIn"
      : "View resume on LinkedIn";

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${fullWidth ? "w-full justify-center" : "w-fit"} flex items-center gap-2 whitespace-nowrap px-4 py-3 text-small uppercase transition-colors duration-150 ${VARIANTS[variant]} ${className}`}
    >
      <Icon size={20} aria-hidden="true" />
      {label}
    </a>
  );
}
