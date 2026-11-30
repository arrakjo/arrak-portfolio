export default function Footer() {
  return (
    <footer className="surface-light">
      <div className="page-container">
        <div className="flex flex-wrap items-center gap-x-2 border-t border-ink/15 py-8 text-small text-muted">
          <span>&copy; Joosep Arrak {new Date().getFullYear()}</span>
          <span aria-hidden="true">•</span>
          <a
            href="https://github.com/arrakjo/arrak-portfolio"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4 decoration-ink/30 hover:text-ink hover:decoration-ink transition-colors duration-150"
          >
            View source
          </a>
        </div>
      </div>
    </footer>
  );
}
