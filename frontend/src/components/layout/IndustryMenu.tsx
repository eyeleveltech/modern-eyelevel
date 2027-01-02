"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { industries } from "@/data/industries";

/** "Who We Grow" in the desktop menu: a button that opens the list of industries. */
export function IndustryMenu({ pathname }: { pathname: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const isActive = pathname.startsWith("/who-we-grow");

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isOpen) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!boxRef.current?.contains(event.target as Node)) setIsOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setIsOpen(false);
      buttonRef.current?.focus();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  return (
    <div
      ref={boxRef}
      className="relative"
      onBlur={(event) => {
        // Closes when the keyboard moves on to the next menu item.
        if (event.relatedTarget && !boxRef.current?.contains(event.relatedTarget)) {
          setIsOpen(false);
        }
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls="industry-menu"
        onClick={() => setIsOpen((open) => !open)}
        className={`relative flex items-center gap-1 whitespace-nowrap text-[15px] transition-colors ${
          isActive || isOpen
            ? "font-bold text-brand-black"
            : "font-medium text-brand-black/70 hover:text-brand-black"
        }`}
      >
        Who We Grow
        <ChevronDown
          aria-hidden="true"
          className={`h-4 w-4 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
        />
        {isActive && (
          <span className="absolute -bottom-[4px] left-0 right-0 h-[1.5px] rounded-full bg-brand-black" />
        )}
      </button>
      {/* Always in the page, so search engines can follow the links. */}
      <div
        id="industry-menu"
        className={`absolute left-1/2 top-[calc(100%+22px)] w-80 -translate-x-1/2 rounded-3xl border-3 border-brand-black bg-card p-3 shadow-neo-sm transition-[opacity,transform,visibility] duration-200 ${
          isOpen ? "visible opacity-100" : "invisible -translate-y-1 opacity-0"
        }`}
      >
        <p className="px-4 pb-2 pt-1 text-sm font-medium text-brand-black/70">
          Industries we work with
        </p>
        <ul>
          {industries.map(({ name, href, summary }) => (
            <li key={href}>
              <Link
                href={href}
                onClick={() => setIsOpen(false)}
                aria-current={pathname === href ? "page" : undefined}
                className="block rounded-2xl px-4 py-3 text-brand-black transition-colors hover:bg-primary focus-visible:bg-primary aria-[current=page]:bg-primary"
              >
                <span className="block text-[17px] font-bold">{name}</span>
                <span className="block text-sm">{summary}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
