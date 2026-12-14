"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { downloads, mainNav } from "../_lib/site";

const listStyle: CSSProperties = { fontStyle: "normal", fontWeight: 600, textTransform: "capitalize" };
const listClass =
  "wp-block-navigation__container has-small-font-size is-responsive items-justified-center is-vertical alignwide show-mobile-only wp-block-navigation";

/** The hamburger button and full-screen overlay menu shown below 700px. */
export function MobileNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const openButton = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    html.classList.add("has-modal-open");
    dialog.current?.querySelector<HTMLElement>("button, a")?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        openButton.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      html.classList.remove("has-modal-open");
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  function close() {
    setOpen(false);
    openButton.current?.focus();
  }

  return (
    <nav
      style={listStyle}
      className="has-small-font-size is-responsive items-justified-center is-vertical alignwide show-mobile-only wp-block-navigation is-content-justification-center is-layout-flex wp-container-core-navigation-is-layout-d335c772 wp-block-navigation-is-layout-flex"
      aria-label="Mobile-Nav"
    >
      <button
        ref={openButton}
        aria-haspopup="dialog"
        aria-label="Open menu"
        className="wp-block-navigation__responsive-container-open always-shown"
        onClick={() => setOpen(true)}
      >
        <svg width="24" height="24" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
          <path d="M5 5v1.5h14V5H5z" />
          <path d="M5 12.8h14v-1.5H5v1.5z" />
          <path d="M5 19h14v-1.5H5V19z" />
        </svg>
      </button>
      <div
        className={`wp-block-navigation__responsive-container hidden-by-default has-text-color has-dark-secondary-color${
          open ? " has-modal-open is-menu-open" : ""
        }`}
        id="mobile-nav-modal"
        tabIndex={-1}
      >
        <div className="wp-block-navigation__responsive-close" tabIndex={-1}>
          <div
            ref={dialog}
            className="wp-block-navigation__responsive-dialog"
            aria-modal={open ? true : undefined}
            aria-label={open ? "Menu" : undefined}
            role={open ? "dialog" : undefined}
          >
            <button
              aria-label="Close menu"
              className="wp-block-navigation__responsive-container-close"
              onClick={close}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                width="24"
                height="24"
                aria-hidden="true"
                focusable="false"
              >
                <path d="m13.06 12 6.47-6.47-1.06-1.06L12 10.94 5.53 4.47 4.47 5.53 10.94 12l-6.47 6.47 1.06 1.06L12 13.06l6.47 6.47 1.06-1.06L13.06 12Z" />
              </svg>
            </button>
            <div
              className="wp-block-navigation__responsive-container-content"
              id="mobile-nav-modal-content"
              onClick={(e) => {
                // Client-side navigation keeps the layout mounted, so close explicitly.
                if ((e.target as HTMLElement).closest("a")) setOpen(false);
              }}
            >
              <ul style={listStyle} className={listClass}>
                <li className="wp-block-navigation-item">
                  <div className="mobile-nav-logo wp-block-site-logo">
                    <Link href="/" className="custom-logo-link" rel="home">
                      <Image
                        width={300}
                        height={68}
                        src="/images/BlueCellar-BlueBorder-Transparent.png"
                        className="custom-logo"
                        alt="Blue Cellar L.L.C."
                        sizes="(max-width: 300px) 100vw, 300px"
                      />
                    </Link>
                  </div>
                </li>
                {mainNav.map((item) => {
                  const current = pathname === item.href;
                  return (
                    <li
                      key={item.href}
                      className={`wp-block-navigation-item${current ? " current-menu-item" : ""} wp-block-navigation-link`}
                    >
                      <Link
                        className="wp-block-navigation-item__content"
                        href={item.href}
                        aria-current={current ? "page" : undefined}
                      >
                        <span className="wp-block-navigation-item__label">{item.label}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <div
                style={{ height: 100, width: 0 }}
                aria-hidden="true"
                className="mobile-nav-menu-child wp-block-spacer wp-container-content-b83b6736"
              />
              <ul style={listStyle} className={listClass}>
                {downloads.map((item) => (
                  <li key={item.href} className="wp-block-navigation-item wp-block-navigation-link">
                    <a className="wp-block-navigation-item__content" href={item.href} target="_blank">
                      <span className="wp-block-navigation-item__label">
                        {item.label.replace("&", "and")}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
