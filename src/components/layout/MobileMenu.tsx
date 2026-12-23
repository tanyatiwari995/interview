"use client";

import { useEffect, useId, useState } from "react";

interface MobileMenuProps {
  contactLabel: string;
  contactHref: string;
}

const NAV_LINKS = [
  { label: "Featured Projects", href: "#projects" },
  { label: "Explore Markets", href: "#markets" },
  { label: "Insights", href: "#insights" },
  { label: "Offices", href: "#offices" },
  { label: "About Us", href: "#values" },
  { label: "FAQs", href: "#faq" },
];

export function MobileMenu({ contactLabel, contactHref }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  return (
    <div className="relative lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        onClick={() => setOpen((prev) => !prev)}
        className="btn-glow-white inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white text-text-primary shadow-sm transition-colors hover:bg-white/95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        {open ? (
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        ) : (
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M4 7h16" />
            <path d="M4 12h16" />
            <path d="M4 17h16" />
          </svg>
        )}
      </button>

      {open && (
        <nav
          id={menuId}
          aria-label="Mobile navigation"
          className="absolute right-0 top-[calc(100%+12px)] z-50 flex w-56 flex-col gap-1.5 rounded-2xl border border-white/20 bg-white p-3 text-text-primary shadow-xl"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="flex min-h-[44px] items-center rounded-lg px-4 py-2.5 text-sm font-medium text-text-primary transition-colors hover:bg-black/5"
            >
              {link.label}
            </a>
          ))}
          <a
            href={contactHref}
            onClick={() => setOpen(false)}
            className="btn-glow mt-1 flex min-h-[44px] w-full items-center justify-center rounded-full bg-brand-accent px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-brand-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent"
          >
            {contactLabel}
          </a>
        </nav>
      )}
    </div>
  );
}
