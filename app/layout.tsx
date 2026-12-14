import type { Metadata } from "next";
import localFont from "next/font/local";
import { SiteFooter } from "./_components/site-footer";
import { SiteHeader } from "./_components/site-header";
import "./globals.css";

// The same latin variable-font files the WordPress site served.
const oswald = localFont({
  src: "./fonts/oswald-latin.woff2",
  weight: "200 700",
  variable: "--font-oswald",
});

const roboto = localFont({
  src: [
    { path: "./fonts/roboto-latin.woff2", weight: "100 900", style: "normal" },
    { path: "./fonts/roboto-italic-latin.woff2", weight: "100 900", style: "italic" },
  ],
  variable: "--font-roboto",
});

export const metadata: Metadata = {
  title: {
    template: "%s - Blue Cellar L.L.C.",
    default: "Blue Cellar L.L.C.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-US" className={`${oswald.variable} ${roboto.variable}`}>
      <body>
        {/* Without JS the scroll-in animations never start; show the content instead. */}
        <noscript>
          <style>{".animated{opacity:1}"}</style>
        </noscript>
        <div className="wp-site-blocks">
          <SiteHeader />
          {children}
          <SiteFooter />
        </div>
        <DuotoneFilter />
      </body>
    </html>
  );
}

/** Recolours the header contact icons to the theme's primary yellow (#fab412). */
function DuotoneFilter() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 0 0"
      width="0"
      height="0"
      focusable="false"
      role="none"
      style={{ visibility: "hidden", position: "absolute", left: "-9999px", overflow: "hidden" }}
    >
      <defs>
        <filter id="wp-duotone-fab412-fab412">
          <feColorMatrix
            colorInterpolationFilters="sRGB"
            type="matrix"
            values=".299 .587 .114 0 0 .299 .587 .114 0 0 .299 .587 .114 0 0 .299 .587 .114 0 0"
          />
          <feComponentTransfer colorInterpolationFilters="sRGB">
            <feFuncR type="table" tableValues="0.98039215686275 0.98039215686275" />
            <feFuncG type="table" tableValues="0.70588235294118 0.70588235294118" />
            <feFuncB type="table" tableValues="0.070588235294118 0.070588235294118" />
            <feFuncA type="table" tableValues="1 1" />
          </feComponentTransfer>
          <feComposite in2="SourceGraphic" operator="in" />
        </filter>
      </defs>
    </svg>
  );
}
