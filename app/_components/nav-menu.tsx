"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { downloads, mainNav } from "../_lib/site";

const itemStyle: CSSProperties = { fontStyle: "normal", fontWeight: 600 };

type NavMenuProps = {
  className: string;
  /** Extra classes for the <ul> (WordPress repeats some of the nav's classes there). */
  listClassName: string;
  style?: CSSProperties;
  ariaLabel: string;
  /** Extra classes for the Downloads dropdown panel. */
  submenuClassName?: string;
};

/** The horizontal header nav and the vertical footer "Quick Links" nav. */
export function NavMenu({
  className,
  listClassName,
  style, ariaLabel, submenuClassName = "" }: NavMenuProps) {
  const pathname = usePathname();

  return (
    <nav style={style} className={className} aria-label={ariaLabel}>
      <ul style={style} className={`wp-block-navigation__container ${listClassName}`}>
        {mainNav.map((item, i) => {
          const current = pathname === item.href;
          return (
            <li
              key={item.href}
              style={itemStyle}
              className={[
                "wp-block-navigation-item",
                current && "current-menu-item",
                "nav-item wp-block-navigation-link",
                i === 0 && "has-roboto-font-family",
                "wp-container-content-b83b6736",
              ]
                .filter(Boolean)
                .join(" ")}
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
        <DownloadsSubmenu className={submenuClassName} />
      </ul>
    </nav>
  );
}

/**
 * "Downloads" dropdown. Hover is handled by the WordPress CSS; this adds the
 * click/keyboard toggle that WordPress's interactivity script provided.
 */
function DownloadsSubmenu({ className }: { className: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLLIElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  return (
    <li
      ref={ref}
      tabIndex={-1}
      style={itemStyle}
      className="wp-block-navigation-item has-child open-on-hover-click nav-item wp-block-navigation-submenu wp-container-content-b83b6736"
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <a
        className="wp-block-navigation-item__content"
        href="#"
        onClick={(e) => {
          e.preventDefault();
          setOpen((o) => !o);
        }}
      >
        <span className="wp-block-navigation-item__label">Downloads</span>
      </a>
      <button
        aria-expanded={open}
        aria-label="Downloads submenu"
        className="wp-block-navigation__submenu-icon wp-block-navigation-submenu__toggle"
        onClick={() => setOpen((o) => !o)}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="none"
          aria-hidden="true"
          focusable="false"
        >
          <path d="M1.50002 4L6.00002 8L10.5 4" strokeWidth="1.5" />
        </svg>
      </button>
      <ul
        style={itemStyle}
        className={`wp-block-navigation__submenu-container ${className} nav-item wp-block-navigation-submenu`}
      >
        {downloads.map((item) => (
          <li key={item.href} className="wp-block-navigation-item wp-block-navigation-link">
            <a className="wp-block-navigation-item__content" href={item.href} target="_blank">
              <span className="wp-block-navigation-item__label">{item.label}</span>
            </a>
          </li>
        ))}
      </ul>
    </li>
  );
}
