"use client";

import Link from "next/link";
import { useState } from "react";
import { address, downloads, email, navLinks, phone, productPages } from "@/app/_lib/site";
import Icon from "./icon";

// Renders the navy top bar (children + mobile menu button) and the orange link bar,
// so the menu button can share open/closed state with the links.
export default function Nav({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="bg-navy text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-6">
          {children}
          <button
            className="flex items-center gap-2 font-semibold hover:text-accent md:hidden"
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
        </div>
      </div>

      <nav className="bg-brand-orange font-semibold text-white">
        <div className="mx-auto max-w-6xl px-4">
          {/* Animating grid rows 0fr -> 1fr slides the menu to its natural height. `invisible` keeps
              collapsed links out of the tab order; visibility flips only after the close animation. */}
          <div
            className={`grid transition-[grid-template-rows,visibility] duration-150 ease-in-out motion-reduce:transition-none md:visible md:grid-rows-[1fr] md:transition-none ${
              open ? "grid-rows-[1fr]" : "invisible grid-rows-[0fr]"
            }`}
          >
            <div className="min-h-0 overflow-hidden md:overflow-visible">
              <ul className="flex flex-col py-3 md:flex-row md:gap-6 md:py-0">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    {link.href === "/products" ? (
                      <details className="relative">
                        <summary className="cursor-pointer list-none py-2 hover:text-navy md:py-4">{link.label} ▾</summary>
                        <ul className="pl-4 md:absolute md:z-10 md:w-64 md:bg-brand-orange md:p-2 md:shadow-lg">
                          {productPages.map((page) => (
                            <li key={page.href}>
                              <Link
                                href={page.href}
                                className="block py-2 hover:text-navy md:px-2"
                                onClick={(e) => {
                                  setOpen(false);
                                  e.currentTarget.closest("details")?.removeAttribute("open");
                                }}
                              >
                                {page.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </details>
                    ) : (
                      <Link href={link.href} className="block py-2 hover:text-navy md:py-4" onClick={() => setOpen(false)}>
                        {link.label}
                      </Link>
                    )}
                    {link.href === "/contact" && (
                      <ul className="space-y-2 pb-2 pl-4 text-sm md:hidden">
                        <li className="flex items-center gap-2">
                          <Icon src="/images/icon-envelope.png" className="size-4" />
                          <a href={`mailto:${email}`} className="hover:text-navy">{email}</a>
                        </li>
                        <li className="flex items-center gap-2">
                          <Icon src="/images/icon-phone.png" className="size-4" />
                          <a href={phone.href} className="hover:text-navy">{phone.friendly}</a>
                        </li>
                        <li className="flex items-center gap-2">
                          <Icon src="/images/icon-location.png" className="size-4" />
                          {address}
                        </li>
                      </ul>
                    )}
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
          </div>
        </div>
      </nav>
    </>
  );
}
