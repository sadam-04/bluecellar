import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ContactCta from "../_components/contact-cta";
import tubeAndClamps from "@/public/images/products/tubing/sanitary-tube-and-clamps.jpg";
import tubing from "@/public/images/products/sanitary/tubing.png";

export const metadata: Metadata = {
  title: "Stainless Steel Tubing | Blue Cellar LLC",
  description:
    "Sanitary stainless steel tubing stocked locally in Butler, PA. 304 and 316, food and pharmaceutical grade, 1/2\" to 8\", with delivery available.",
};

const sectionTitle = "mb-6 text-3xl font-bold text-navy md:text-4xl";
const quoteSubject = "Stainless steel tubing quote";

const lists = [
  {
    title: "Local stock of stainless steel tubing",
    items: [
      "2\" Polished 304SS 32RA A270",
      "3\" Unpolished 304SS 32RA A270",
      "4\" Unpolished 304SS 32RA A270",
      "Standard length 20'",
      "Delivery available",
    ],
  },
  {
    title: "Food grade / pharmaceutical grade available",
    items: [
      "1/2\" to 8\" available",
      "304 & 316 stainless steel",
      "Food grade & pharmaceutical grade warehoused regionally",
      "Available in less than 5 days",
    ],
  },
  {
    title: "General SS round tubing and pipe",
    items: [
      "Broad range of pipe sizes (see the PDF sheet)",
      "Heat exchanger tubing",
      "Boiler applications",
      "Pneumatic use",
      "Cooling tubing",
    ],
  },
  {
    title: "Accessories",
    items: ["Tubing cushion clamp hangers (3\", 4\")", "Tube hanger with PolyPro sleeve (1.5\", 2\", 3\")"],
  },
];

// Tube schedules from the Blue Cellar SS Tubing sheet (OD, wall and tolerances in inches).
const tubeSchedules = [
  ["SAN00507i", "0.500", ".065", "+.002 / -.008", "± .008"],
  ["SAN00757i", "0.750", ".065", "+.002 / -.008", "± .008"],
  ["SAN01007i", "1.0", ".065", "+.002 / -.008", "± .008"],
  ["SAN01507i", "1.5", ".065", "+.002 / -.008", "± .008"],
  ["SAN02007i", "2.0", ".065", "+.002 / -.011", "± .008"],
  ["SAN02507i", "2.5", ".065", "+.002 / -.011", "± .008"],
  ["SAN03007i", "3.0", ".065", "+.003 / -.012", "± .008"],
  ["SAN04007i", "4.0", ".083", "+.003 / -.015", "± .010"],
  ["SAN06007i", "6.0", ".109", "+.030 / -.030", "± .010"],
  ["SAN08007i", "8.0", ".109", "+.030 / -.030", "± .010"],
];

export default function StainlessSteelTubing() {
  return (
    <>
      {/* Hero */}
      <section className="bg-navy text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-2 md:py-20">
          <div className="space-y-5">
            <p className="text-sm font-bold uppercase tracking-widest text-accent">Products · Sanitary tubing</p>
            <h1 className="text-4xl font-bold uppercase md:text-5xl">
              Stainless Steel <span className="text-accent">Tubing</span>
            </h1>
            <p className="text-2xl">Sanitary tubing. Stocked locally.</p>
            <p className="text-lg leading-relaxed text-white/90">
              304 and 316 stainless tubing for dairy, brewery, food and beverage, and pharmaceutical lines, with
              common sizes stocked locally and delivery available.
            </p>
            <ContactCta subject={quoteSubject} emailLabel="Request a tubing quote" />
          </div>
          <Image
            src={tubeAndClamps}
            alt="Polished stainless steel sanitary tubing with tri-clamp fittings"
            className="aspect-[4/3] w-full object-cover shadow-xl"
            sizes="(min-width: 768px) 50vw, 100vw"
            loading="eager"
          />
        </div>
      </section>

      {/* What we carry */}
      <section className="mx-auto max-w-5xl px-6 py-16">
        <h2 className={`${sectionTitle} text-center`}>What we carry</h2>
        <div className="grid gap-10 md:grid-cols-[1fr_2fr] md:items-start">
          <div className="relative h-48 md:h-full md:min-h-64">
            <Image src={tubing} alt="" fill sizes="300px" className="object-contain" />
          </div>
          <div className="grid gap-8 sm:grid-cols-2">
            {lists.map((list) => (
              <div key={list.title}>
                <h3 className="mb-2 text-lg font-bold uppercase text-rust">{list.title}</h3>
                <ul className="list-disc space-y-1 pl-5 text-navy marker:text-rust">
                  {list.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tube schedules */}
      <section className="bg-gray-50">
        <div className="mx-auto max-w-5xl px-6 py-16">
          <h2 className={`${sectionTitle} text-center`}>Tube schedules</h2>
          <div className="overflow-x-auto shadow-lg">
            <table className="w-full min-w-[560px] bg-white text-left text-navy">
              <thead className="bg-navy text-white">
                <tr>
                  <th className="px-4 py-3">Part Number</th>
                  <th className="px-4 py-3">OD Size (in)</th>
                  <th className="px-4 py-3">Wall (in)</th>
                  <th className="px-4 py-3">OD Tolerance</th>
                  <th className="px-4 py-3">Wall Tolerance</th>
                </tr>
              </thead>
              <tbody>
                {tubeSchedules.map((row) => (
                  <tr key={row[0]} className="border-t border-navy/10 even:bg-gray-50">
                    {row.map((cell, i) => (
                      <td key={i} className={`px-4 py-2 ${i === 0 ? "font-semibold" : ""}`}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-6 text-center font-semibold text-navy">
            Need pipe instead? The full pipe schedule chart (1/8&quot; to 36&quot;) is in our{" "}
            <Link href="/assets/Blue-Cellar-SS-Tubing.pdf" target="_blank" className="text-rust underline hover:text-brand-orange">
              Stainless Steel Tubing sheet (PDF)
            </Link>
            .
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-navy text-white">
        <div className="mx-auto max-w-6xl px-6 py-16 text-center">
          <h2 className="mb-3 text-4xl font-bold uppercase">
            Need tubing <span className="text-accent">this week?</span>
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-lg">
            Tell us the size, grade, finish, and how many sticks you need. We&apos;ll confirm stock and get you a
            quote.
          </p>
          <div className="flex justify-center">
            <ContactCta subject={quoteSubject} emailLabel="Request a tubing quote" />
          </div>
        </div>
      </section>
    </>
  );
}
