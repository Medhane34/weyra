"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { contact } from "@/lib/content/home";

const items = [
  { number: "01", label: "Home", href: "/" },
  { number: "02", label: "About the group", href: "/about" },
  { number: "03", label: "What we deliver", href: "/services" },
  { number: "04", label: "Selected projects", href: "/projects" },
  { number: "05", label: "Partnerships", href: "/partnerships" },
  { number: "06", label: "Contact", href: "/contact" },
];

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    if (!open) {
      if (wasOpen.current) {
        wasOpen.current = false;
        buttonRef.current?.focus({ preventScroll: true });
      }
      return;
    }

    wasOpen.current = true;
    firstLinkRef.current?.focus({ preventScroll: true });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((value) => !value)}
        className="inline-flex h-9 w-9 items-center justify-center border border-cement text-ink transition-colors duration-200 hover:border-navy"
      >
        <span aria-hidden="true" className="relative block h-3 w-4">
          <span
            className={`absolute left-0 top-0 h-px w-full bg-current transition-transform duration-300 ${
              open ? "translate-y-[5.5px] rotate-45" : ""
            }`}
          />
          <span
            className={`absolute left-0 top-[5.5px] h-px w-full bg-current transition-opacity duration-200 ${
              open ? "opacity-0" : "opacity-100"
            }`}
          />
          <span
            className={`absolute left-0 top-[11px] h-px w-full bg-current transition-transform duration-300 ${
              open ? "-translate-y-[5.5px] -rotate-45" : ""
            }`}
          />
        </span>
      </button>

      {open ? (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 bottom-0 top-[72px] z-40 overflow-y-auto border-t border-cement bg-limestone"
        >
          <nav aria-label="Mobile" className="px-5 pt-4">
            <ul>
              {items.map((item, index) => (
                <li key={item.href} className="border-b border-cement">
                  <Link
                    ref={index === 0 ? firstLinkRef : undefined}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="group flex items-center gap-4 py-5"
                  >
                    <span
                      aria-hidden="true"
                      className="font-mono text-[0.5625rem] tracking-[0.18em] text-slate/60"
                    >
                      {item.number}
                    </span>
                    <span className="font-display text-[1.375rem] font-medium leading-tight tracking-[-0.02em] text-ink transition-colors duration-200 group-hover:text-navy">
                      {item.label}
                    </span>
                    <span
                      aria-hidden="true"
                      className="ml-auto font-mono text-[0.875rem] text-slate/40 transition-transform duration-300 group-hover:translate-x-1"
                    >
                      &#8594;
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="px-5 pb-12 pt-8">
            <ButtonLink
              href="/contact"
              onClick={() => setOpen(false)}
              className="w-full justify-center"
            >
              Discuss a project
            </ButtonLink>

            <div className="mt-9 border-t border-cement pt-6">
              <p className="font-mono text-[0.5625rem] uppercase tracking-[0.22em] text-slate/60">
                Direct
              </p>
              <ul className="mt-4 space-y-2">
                {contact.phones.map((phone, index) => (
                  <li key={phone}>
                    <a
                      href={`tel:${contact.phoneHrefs[index]}`}
                      className="font-mono text-[0.8125rem] tracking-[0.04em] text-ink transition-colors duration-200 hover:text-navy"
                    >
                      {phone}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href={`mailto:${contact.emails[0]}`}
                    className="font-mono text-[0.8125rem] tracking-[0.04em] text-ink transition-colors duration-200 hover:text-navy"
                  >
                    {contact.emails[0]}
                  </a>
                </li>
              </ul>
              <p className="mt-5 text-[0.8125rem] leading-relaxed text-slate">
                {contact.addressLines[0]}, {contact.addressLines[1]},{" "}
                {contact.addressLines[2]}
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
