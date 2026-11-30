import { ListIcon } from "@phosphor-icons/react/dist/csr/List";
import { XIcon } from "@phosphor-icons/react/dist/csr/X";
import { useCallback, useEffect, useRef, useState } from "react";
import type { KeyboardEvent as ReactKeyboardEvent } from "react";
import ResumeButton from "./ResumeButton";

const NAV_ITEMS = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

const FOCUSABLE =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  // Hand focus back to the toggle only after the menu was actually open,
  // and not when a nav link closed it (focus follows the page jump then).
  const wasOpen = useRef(false);
  const restoreFocus = useRef(true);

  const closeMenu = useCallback((returnFocus = true) => {
    restoreFocus.current = returnFocus;
    setMenuOpen(false);
  }, []);

  // Scroll lock, Escape to close, and focus hand-off.
  useEffect(() => {
    if (!menuOpen) {
      if (wasOpen.current && restoreFocus.current) toggleRef.current?.focus();
      wasOpen.current = false;
      return;
    }

    wasOpen.current = true;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen, closeMenu]);

  // The panel is mobile-only; close it if the viewport grows past md.
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 768px)");
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setMenuOpen(false);
    };
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  // Keep Tab and Shift+Tab inside the open panel.
  const trapFocus = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Tab" || !panelRef.current) return;
    const focusable = Array.from(
      panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE),
    );
    if (focusable.length === 0) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  return (
    <header className="surface-dark fixed inset-x-0 top-0 z-10 border-b border-cream/15">
      <div className="page-container flex h-14 md:h-16 items-center justify-between">
        <a href="#home" className="text-title font-light">
          Arrak
        </a>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {NAV_ITEMS.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="text-small text-cream/70 hover:text-cream transition-colors duration-150"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          ref={toggleRef}
          type="button"
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          className="md:hidden -mr-2 p-2 text-cream/80 hover:text-cream transition-colors duration-150"
        >
          <ListIcon size={24} aria-hidden="true" />
        </button>
      </div>

      {/* Mobile menu. Kept mounted so it can animate; inert while closed. */}
      <div
        onClick={() => closeMenu()}
        aria-hidden="true"
        className={`md:hidden fixed inset-0 z-40 bg-black/70 backdrop-blur-sm transition-opacity duration-200 motion-reduce:transition-none ${
          menuOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
      <div
        id="mobile-menu"
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        inert={!menuOpen}
        onKeyDown={trapFocus}
        className={`md:hidden surface-dark fixed inset-y-0 right-0 z-50 flex w-72 max-w-[85vw] flex-col border-l border-cream/15 duration-200 ease-out motion-reduce:transition-none ${
          // Visibility only transitions on close, so the panel is visible
          // (and focusable) on the first frame of opening.
          menuOpen
            ? "visible translate-x-0 opacity-100 transition-[translate,opacity]"
            : "invisible translate-x-8 opacity-0 transition-[translate,opacity,visibility]"
        }`}
      >
        <div className="flex h-14 items-center justify-end px-6">
          <button
            ref={closeRef}
            type="button"
            onClick={() => closeMenu()}
            aria-label="Close menu"
            className="-mr-2 p-2 text-cream/80 hover:text-cream transition-colors duration-150"
          >
            <XIcon size={24} aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Mobile" className="px-6 pt-6">
          <ul className="flex flex-col gap-4">
            {NAV_ITEMS.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  onClick={() => closeMenu(false)}
                  className="text-title font-light text-cream/70 hover:text-cream transition-colors duration-150"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-auto px-6 pb-10">
          <ResumeButton variant="light" fullWidth />
        </div>
      </div>
    </header>
  );
}
