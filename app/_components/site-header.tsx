import Image from "next/image";
import Link from "next/link";
import logo from "@/public/images/logo.png";
import { email } from "@/app/_lib/site";
import Icon from "./icon";
import Nav from "./nav";

const contacts = [
  { icon: "/images/email-icon.png", title: "Email Us", text: email, href: `mailto:${email}` },
  { icon: "/images/call-icon.png", title: "Call Us", text: "724-353-2926", href: "tel:+17243532926" },
];

export default function SiteHeader() {
  return (
    <header>
      <div className="bg-navy text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-6 px-4 py-6 sm:justify-between">
          <Link href="/">
            <Image src={logo} alt="Blue Cellar LLC" className="h-14 w-auto" loading="eager"  />
          </Link>
          <div className="flex flex-wrap justify-center gap-8">
            {contacts.map((c) => (
              <div key={c.title} className="flex items-center gap-3">
                <Icon src={c.icon} className="size-7 text-accent" />
                <div>
                  <p className="font-bold">{c.title}</p>
                  <a href={c.href} className="text-sm font-semibold tracking-wide text-rust hover:text-accent">
                    {c.text}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Nav />
    </header>
  );
}
