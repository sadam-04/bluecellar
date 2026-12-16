import type { Metadata } from "next";
import Image from "next/image";
import { address, email, phone } from "@/app/_lib/site";
import ContactCta from "../_components/contact-cta";
import rack from "@/public/images/products/tubing/polished-sanitary-tubing-rack-butler-pa.jpg";
import elbows from "@/public/images/products/tubing/sanitary-elbows-tri-clamp-fittings.jpg";
import processTubing from "@/public/images/products/tubing/sanitary-process-tubing-food-plant.jpg";
import fullLengths from "@/public/images/products/tubing/sanitary-tubing-20-foot-lengths-cantilever-rack.jpg";
import jacketed from "@/public/images/products/tubing/jacketed-sanitary-tubing-bakery.jpg";

export const metadata: Metadata = {
  title: "Sanitary Stainless Tubing in Stock | Butler & Pittsburgh",
  description:
    "2\", 3\", and 4\" sanitary 304 stainless tubing in stock in Butler, PA. Pickup or delivery near Pittsburgh. Other sizes to order. Call 724-353-2926.",
};

const sectionTitle = "mb-3 text-3xl font-bold uppercase text-navy md:text-4xl";
const lead = "max-w-3xl text-lg leading-relaxed text-navy/80";
const card = "border border-navy/10 border-t-4 border-t-navy bg-white p-6 shadow-lg";
const quoteSubject = "Sanitary tubing quote";

const stats = [
  { title: "2\", 3\", and 4\"", text: "304 stainless, stocked in Butler" },
  { title: "20' or cut", text: "full lengths, or cut to size in our shop" },
  { title: "Under 5 days", text: "on sizes we don't stock. Cutting or fabrication adds time." },
];

const stocked = [
  { size: "2\"", od: "2.000\" OD × .065\" wall", ring: 80 },
  { size: "3\"", od: "3.000\" OD × .065\" wall", ring: 120 },
  { size: "4\"", od: "4.000\" OD × .083\" wall", ring: 160 },
];

const holdUps = [
  { title: "Waiting on a freight truck", text: "A 20' length doesn't ship in a box. If it isn't local, the job waits on freight. Ours is in Butler." },
  { title: "Wrong finish", text: "The tubing is unpolished, or it's the wrong polish. Pharmaceutical plants need higher than food grade. Water lines, like data centers, need lower. We quote what your job needs." },
  { title: "One ferrule short", text: "The tubing shows up, and the clamps or gaskets don't. Put the fittings on the same quote." },
  { title: "Stuck buying a full box", text: "Mill boxes run up to 300'. If the repair takes 40', buy 40'." },
];

// [outside diameter, wall, polished 32/32, polished 20/32, unpolished BA, availability]; stocked rows are highlighted.
const sizes: [string, string, string, string, string, string][] = [
  ["1/2\"", ".065\"", "304, 316L", "316L seamless", "—", "Under 5 days"],
  ["3/4\"", ".065\"", "304, 316L", "316L seamless", "—", "Under 5 days"],
  ["1\"", ".065\"", "304, 316L", "304, 316L", "Available", "Under 5 days"],
  ["1-1/2\"", ".065\"", "304, 316L", "304, 316L", "Available", "Under 5 days"],
  ["2\"", ".065\"", "304, 316L", "304, 316L", "Available", "304 in stock"],
  ["2-1/2\"", ".065\"", "304, 316L", "304, 316L", "Available", "Under 5 days"],
  ["3\"", ".065\"", "304, 316L", "304, 316L", "Available", "304 in stock"],
  ["4\"", ".083\"", "304, 316L", "304, 316L", "Available", "304 in stock"],
  ["6\"", ".109\"", "304, 316L", "304, 316L", "Available", "Under 5 days"],
  ["8\"", ".109\"", "304, 316L", "304, 316L", "—", "Under 5 days"],
  ["10\"", ".109\"", "—", "304, 316L", "—", "Under 5 days"],
  ["12\"", ".109\"", "—", "304, 316L", "—", "Under 5 days"],
];

const moreTubing = [
  { title: "High-purity 316L", text: "ASME BPE tubing for pharmaceutical and biotech lines, 1/2\" to 6\". Polished inside and outside, cleaned, and capped." },
  { title: "Boiler and heat exchanger tube", text: "Welded and seamless stainless tube to ASTM A249 and A213." },
  { title: "Round, square, and rectangular", text: "Stainless mechanical tube for frames, guards, stands, and equipment." },
];

const steps = [
  { title: "Tell us what you need", text: "Size, grade, finish, footage, and when you need it. Not sure? Send a photo of what's there now." },
  { title: "Get a firm quote", text: "Tubing and fittings on one quote, marked in stock or to order." },
  { title: "Pick up or delivery", text: "Call ahead for same-day pickup of stocked sizes, and we'll help you load. Or get next-day delivery to your plant, shop, or job site, for a fee based on location." },
  { title: "Need it welded?", text: "We can handle the sanitary welding too. It's quoted separately." },
];

const jobs = [
  {
    image: fullLengths,
    alt: "Full 20 foot lengths of stainless sanitary tubing on a cantilever rack in Butler, PA",
    where: "Specialty food plant · Pittsburgh area",
    title: "160' of 3\" and 4\", off the shelf.",
    text: "They ordered 80' of each size, then needed the same again a month later. The second order was in stock and quoted for next-day delivery.",
  },
  {
    image: jacketed,
    alt: "Three runs of jacketed stainless sanitary tubing along the wall of a food plant",
    where: "Commercial bakery · Western PA",
    title: "Jacketed tubing, supplied and welded.",
    text: "This work tied in two process tanks. We supplied the 2\" and 3\" tubing, the jacketed elbows, and the pump baseplates, and we handled the sanitary welding.",
  },
];

const faqs = [
  { q: "Do I need 304 or 316L?", a: "For many food lines, 304 does the job, and it costs less. 316L holds up better to brine and harsh cleaning chemicals. Tell us what runs through the line and how you clean it." },
  { q: "What does 32 Ra mean?", a: "Ra measures how rough the surface is, in microinches. Lower is smoother and easier to clean. Our stocked tubing is 32 Ra inside and outside. Other polish levels are available as needed." },
  { q: "Is your tubing import or domestic?", a: "What we stock is import, made to ASTM A270. If your plant or project requires domestic, tell us, and we'll quote that instead." },
  { q: "Can you cut it to length?", a: "Yes. We cut it in our shop in Butler. Give us the lengths and quantities, and we'll include cutting in the quote." },
  { q: "Is 2\" tube the same as 2\" pipe?", a: "No. Tube is sized by its actual outside diameter, so 2\" tube measures 2.000\". Pipe uses a nominal size, and 2\" pipe measures 2.375\". Measure the outside before you order." },
  { q: "When is unpolished tubing good enough?", a: "Usually on water and utility lines that never touch product. For food and beverage product, use polished. We won't sell you a finish you don't need." },
  { q: "Do you have mill test reports?", a: "Yes, on request. Ask when you request the quote, and we'll get you the report for your tubing." },
  { q: "How much does sanitary tubing cost?", a: "It's priced by the foot, and it depends on size, grade, finish, and footage. Delivery is a separate fee, based on your location. Send us the list, and you'll get a firm quote with both." },
];

// Structured data for search engines (LocalBusiness + FAQPage), per the developer spec.
const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Blue Cellar LLC",
    url: "https://bluecellarllc.com",
    telephone: "+1-724-353-2926",
    email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "910 Pittsburgh Road",
      addressLocality: "Butler",
      addressRegion: "PA",
      postalCode: "16002",
      addressCountry: "US",
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "17:00",
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  },
];

function QuoteButton({ className = "" }: { className?: string }) {
  return (
    <a
      href={`mailto:${email}?subject=${encodeURIComponent(quoteSubject)}`}
      className={`inline-block bg-brand-orange px-6 py-3 text-lg font-bold text-white shadow-lg hover:bg-rust ${className}`}
    >
      Get a tubing quote
    </a>
  );
}

export default function SanitaryTubing() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />

      {/* Hero */}
      <section className="bg-navy text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-2 md:py-20">
          <div className="space-y-5">
            <p className="text-sm font-bold uppercase tracking-widest text-accent">
              Sanitary stainless tubing · Greater Pittsburgh
            </p>
            <h1 className="text-4xl font-bold uppercase md:text-5xl">
              Sanitary tubing: <span className="text-accent">in stock, ready for pickup or delivery</span>
            </h1>
            <p className="text-lg leading-relaxed text-white/90">
              Same-day pickup in Butler when you call ahead. Next-day delivery on 2&quot;, 3&quot;, and 4&quot; polished
              304 within 60 miles of Pittsburgh. Under 5 days on sizes we don&apos;t stock, unless it needs cutting
              or fabrication.
            </p>
            <ContactCta subject={quoteSubject} emailLabel="Get a tubing quote" phoneLabel="Need it now?" />
          </div>
          <figure>
            <Image
              src={rack}
              alt="Rack of polished stainless sanitary tubing in 2 inch, 3 inch, and 4 inch sizes at Blue Cellar in Butler, PA"
              className="aspect-[55/64] w-full border-b-4 border-brand-orange object-cover shadow-xl"
              sizes="(min-width: 768px) 50vw, 100vw"
              loading="eager"
            />
            <figcaption className="mt-2 text-sm text-white/70">Polished 304 tubing on our rack in Butler.</figcaption>
          </figure>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-navy/10 bg-white">
        <div className="mx-auto grid max-w-6xl gap-6 px-6 py-8 sm:grid-cols-3">
          {stats.map((s) => (
            <div key={s.title}>
              <p className="font-heading text-2xl font-bold uppercase text-navy">{s.title}</p>
              <p className="text-navy/70">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* In stock now */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className={sectionTitle}>In stock now</h2>
        <p className={`${lead} mb-8`}>Buy one 20&apos; length or enough for the whole job.</p>
        <div className="grid gap-6 md:grid-cols-3">
          {stocked.map((t) => (
            <div key={t.size} className={`${card} flex flex-col gap-4`}>
              <div className="flex h-44 items-center justify-center bg-gray-50">
                <svg width={t.ring} height={t.ring} viewBox={`0 0 ${t.ring} ${t.ring}`} role="img" aria-label={`End view of ${t.size} tube`}>
                  <circle cx={t.ring / 2} cy={t.ring / 2} r={t.ring / 2 - 2.5} fill="#fff" stroke="currentColor" strokeWidth="5" className="text-navy" />
                </svg>
              </div>
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-5xl font-bold leading-none text-navy">{t.size}</h3>
                <span className="bg-navy px-3 py-1 font-heading text-sm font-semibold uppercase tracking-wider text-white">In stock</span>
              </div>
              <p className="leading-relaxed text-navy/80">
                {t.od}
                <br />
                304 stainless, ASTM A270
                <br />
                Polished 32 Ra inside and outside
                <br />
                20&apos; lengths, or cut to size
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* What holds up a tubing job */}
      <section className="bg-gray-50">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-[2fr_3fr]">
          <div>
            <h2 className={sectionTitle}>What holds up a tubing job</h2>
            <p className={lead}>
              The crew is ready, and the material is late, wrong, or incomplete. Here&apos;s how we keep that from
              happening.
            </p>
          </div>
          <div className="grid content-start gap-4 sm:grid-cols-2">
            {holdUps.map((c) => (
              <div key={c.title} className={card}>
                <h3 className="mb-2 text-xl font-bold text-navy">{c.title}</h3>
                <p className="text-navy/70">{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sizes table */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className={sectionTitle}>Sizes, grades, and finishes</h2>
        <p className={`${lead} mb-8`}>
          If it isn&apos;t on our shelf, we can usually have it in under 5 days. Standard length is 20&apos;.
        </p>
        <div className="overflow-x-auto shadow-lg">
          <table className="w-full min-w-[820px] bg-white text-left text-navy">
            <thead className="bg-navy font-heading text-white">
              <tr>
                <th scope="col" className="px-4 py-3 font-medium">Outside diameter</th>
                <th scope="col" className="px-4 py-3 font-medium">Wall</th>
                <th scope="col" className="px-4 py-3 font-medium">Polished 32 Ra in, 32 Ra out</th>
                <th scope="col" className="px-4 py-3 font-medium">Polished 20 Ra in, 32 Ra out</th>
                <th scope="col" className="px-4 py-3 font-medium">Unpolished, bright annealed</th>
                <th scope="col" className="px-4 py-3 font-medium">Availability</th>
              </tr>
            </thead>
            <tbody>
              {sizes.map(([od, ...rest]) => {
                const inStock = rest[4].includes("in stock");
                return (
                  <tr key={od} className={`border-t border-navy/10 ${inStock ? "bg-brand-orange/10" : ""}`}>
                    <th scope="row" className="px-4 py-3 font-bold">{od}</th>
                    {rest.map((cell, i) => (
                      <td key={i} className="px-4 py-3">
                        {i === 4 && inStock ? <strong className="text-rust">{cell}</strong> : cell}
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-navy/80">
          Under 5 days is for full lengths. Cutting or fabrication adds time. Polished tubing meets ASTM A270.
          Unpolished meets ASTM A269. Mill test reports are available on request. Don&apos;t see your size or wall?{" "}
          <a href="#quote" className="font-semibold text-rust underline hover:text-brand-orange">Ask us</a>.
        </p>
      </section>

      {/* More than food-grade */}
      <section className="bg-gray-50">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <h2 className={sectionTitle}>More than food-grade tubing</h2>
          <p className={`${lead} mb-8`}>One call covers the rest of the stainless on your job.</p>
          <div className="grid gap-6 md:grid-cols-3">
            {moreTubing.map((m) => (
              <div key={m.title} className={card}>
                <h3 className="mb-2 text-xl font-bold text-navy">{m.title}</h3>
                <p className="text-navy/70">{m.text}</p>
              </div>
            ))}
            <div className={`${card} grid items-center gap-6 border-t-brand-orange md:col-span-3 md:grid-cols-[2fr_3fr]`}>
              <Image
                src={elbows}
                alt="Stainless sanitary elbows joined with tri-clamp fittings"
                className="aspect-[3/2] w-full object-cover"
                sizes="(min-width: 768px) 40vw, 100vw"
              />
              <div>
                <h3 className="mb-2 text-2xl font-bold text-navy">Everything that connects to it</h3>
                <p className="text-lg leading-relaxed text-navy/80">
                  Ferrules, elbows, tees, reducers, clamps, gaskets, valves, and tube hangers. Send us the sketch or
                  the parts list, and we&apos;ll quote the whole run.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className={`${sectionTitle} mb-8`}>How it works</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <div key={step.title} className={card}>
              <p className="font-heading text-4xl font-bold text-rust">{i + 1}</p>
              <h3 className="my-2 text-xl font-bold text-navy">{step.title}</h3>
              <p className="text-navy/70">{step.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Plants and contractors */}
      <section className="border-t-4 border-brand-orange bg-navy text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-2">
          <figure>
            <Image
              src={processTubing}
              alt="Large stainless process tubing with welded elbows and clamp fittings in a food plant"
              className="aspect-[4/3] w-full object-cover shadow-xl"
              sizes="(min-width: 768px) 50vw, 100vw"
            />
            <figcaption className="mt-2 text-sm text-white/70">Welded and clamped process tubing in a food plant.</figcaption>
          </figure>
          <div className="space-y-6">
            <div>
              <h2 className="mb-3 text-3xl font-bold uppercase md:text-4xl">For plants</h2>
              <p className="text-lg leading-relaxed text-white/90">
                Keep a few lengths on hand for repairs, or have us supply the whole project. Buy material only, or
                have us weld it in.
              </p>
            </div>
            <div className="border-t border-white/20 pt-6">
              <h2 className="mb-3 text-3xl font-bold uppercase md:text-4xl">For contractors and fab shops</h2>
              <p className="text-lg leading-relaxed text-white/90">
                Local tubing and fittings without a long drive or a box minimum. Call ahead and pick up in Butler, or
                have it dropped at your shop or the job site.
              </p>
            </div>
            <QuoteButton />
          </div>
        </div>
      </section>

      {/* Recent jobs */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className={`${sectionTitle} mb-8`}>Recent jobs</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {jobs.map((j) => (
            <div key={j.title} className={`${card} flex flex-col gap-3`}>
              <Image src={j.image} alt={j.alt} className="aspect-[3/2] w-full object-cover" sizes="(min-width: 768px) 50vw, 100vw" />
              <p className="text-sm font-bold uppercase tracking-widest text-rust">{j.where}</p>
              <h3 className="text-2xl font-bold text-navy">{j.title}</h3>
              <p className="leading-relaxed text-navy/80">{j.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-gray-50">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <h2 className={`${sectionTitle} mb-8`}>Common questions</h2>
          <div className="grid gap-x-12 gap-y-8 md:grid-cols-2">
            {faqs.map((f) => (
              <div key={f.q}>
                <h3 className="mb-2 text-xl font-bold text-navy">{f.q}</h3>
                <p className="leading-relaxed text-navy/80">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote */}
      <section id="quote" className="bg-navy text-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-2">
          <div>
            <h2 className="mb-3 text-4xl font-bold uppercase">
              Get a <span className="text-accent">tubing quote</span>
            </h2>
            <p className="mb-4 text-lg">Give us what you know. We&apos;ll call if anything&apos;s missing.</p>
            <p className="mb-6 text-white/80">
              Size, grade (304 or 316L), total footage, finish, cut lengths, fittings, the date you need it, and
              pickup or delivery. A sketch, parts list, or photo helps.
            </p>
            <ContactCta subject={quoteSubject} emailLabel="Email us for a quote" />
          </div>
          <div className="space-y-4 text-white/90">
            <p>
              Need it now? Call{" "}
              <a href={phone.href} className="font-bold text-accent hover:underline">{phone.friendly}</a>.
            </p>
            <p>
              <strong className="text-white">Pickup:</strong> {address}
              <br />
              Monday through Friday, 8 AM to 5 PM. Call ahead so someone&apos;s here to help you load.
            </p>
            <p>Serving plants within 60 miles of Pittsburgh.</p>
          </div>
        </div>
      </section>
    </>
  );
}
