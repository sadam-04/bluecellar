import Image from "next/image";
import Link from "next/link";
import logo from "@/public/images/logo.png";
import { downloads, email, navLinks } from "@/app/_lib/site";
import Icon from "./icon";

export default function SiteFooter() {
  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto grid max-w-5xl gap-10 px-6 py-12 sm:grid-cols-2 md:grid-cols-3">
        <Link href="/">
          <Image src={logo} alt="Blue Cellar LLC" className="h-12 w-auto" />
        </Link>

        <div>
          <h2 className="mb-3 text-lg">Quick Contact</h2>
          <ul className="space-y-2 text-sm font-semibold">
            <li className="flex items-center gap-2">
              <Icon src="/images/icon-location.png" className="size-4" />
              Pennsylvania, United States
            </li>
            <li className="flex items-center gap-2">
              <Icon src="/images/icon-envelope.png" className="size-4" />
              <a href={`mailto:${email}`} className="hover:text-accent">{email}</a>
            </li>
            <li className="flex items-center gap-2">
              <Icon src="/images/icon-phone.png" className="size-4" />
              <a href="tel:+17243532926" className="hover:text-accent">1-724-353-2926</a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="mb-3 text-lg">Quick Links</h2>
          <ul className="space-y-2 text-sm font-semibold">
            {[...navLinks, ...downloads].map((link) => (
              <li key={link.href}>
                <a href={link.href} className="hover:text-accent">{link.label}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="pb-8 text-center text-sm font-semibold">
        © 2026 Blue Cellar LLC. All rights reserved
      </p>
    </footer>
  );
}
