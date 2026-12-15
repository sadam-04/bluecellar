import type { Metadata } from "next";
import { Oswald, Roboto } from "next/font/google";
import SiteFooter from "./_components/site-footer";
import SiteHeader from "./_components/site-header";
import "./globals.css";

const oswald = Oswald({ variable: "--font-oswald", subsets: ["latin"] });
const roboto = Roboto({ variable: "--font-roboto", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Blue Cellar LLC",
  description:
    "High-quality engineered parts and services for the Dairy, Brewery, Industrial, Food and Beverage sectors.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${oswald.variable} ${roboto.variable} antialiased`}>
      <body className="flex min-h-screen flex-col">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
