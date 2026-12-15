"use client";

import Link from "next/link";
import { useState } from "react";
import { downloads, navLinks } from "@/app/_lib/site";

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-brand-orange font-semibold text-white">
      <div className="mx-auto max-w-6xl px-4">
        <button
          className="flex items-center gap-2 py-3 md:hidden"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <svg viewBox="0 0 16 12" className="h-3 w-4" aria-hidden="true">
            {open ? (
              <path d="M3 1l10 10M13 1L3 11" stroke="currentColor" strokeWidth="2" />
            ) : (
              <path d="M0 1h16M0 6h16M0 11h16" stroke="currentColor" strokeWidth="2" />
            )}
          </svg>
          {open ? "Close" : "Menu"}
        </button>

        <ul className={`${open ? "flex" : "hidden"} flex-col pb-3 md:flex md:flex-row md:gap-6 md:pb-0`}>
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="block py-2 hover:text-navy md:py-4" onClick={() => setOpen(false)}>
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <details className="relative">
              <summary className="cursor-pointer list-none py-2 hover:text-navy md:py-4">Downloads ▾</summary>
              <ul className="pl-4 md:absolute md:z-10 md:w-64 md:bg-brand-orange md:p-2 md:shadow-lg">
                {downloads.map((d) => (
                  <li key={d.href}>
                    <Link href={d.href} target="_blank" className="block py-2 hover:text-navy md:px-2">
                      {d.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </details>
          </li>
        </ul>
      </div>
    </nav>
  );
}
