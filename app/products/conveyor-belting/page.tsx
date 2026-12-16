import type { Metadata } from "next";
import Image from "next/image";
import { email, phone } from "@/app/_lib/site";
import ContactCta from "../_components/contact-cta";
import beltInstalled from "@/public/images/products/belting/food-grade-incline-conveyor-belt-install.jpg";
import splicing from "@/public/images/products/belting/on-site-belt-splicing-vulcanizing-press.jpg";
import plySeparation from "@/public/images/products/belting/belt-ply-separation.jpg";
import tornBelt from "@/public/images/products/belting/torn-food-grade-belt-top-cover.jpg";

export const metadata: Metadata = {
  title: "Food-Grade & Monolithic Conveyor Belts | Western PA",
  description:
    "Free on-site belt visit: we find why your conveyor belt keeps failing and quote a fix. Guaranteed fit. Serving plants within 60 miles of Pittsburgh. 724-353-2926.",
};

const sectionTitle = "mb-3 text-3xl font-bold text-navy md:text-4xl";
const lead = "text-lg leading-relaxed text-navy/80";
const card = "border border-navy/10 bg-white p-6 shadow-lg";
const visitSubject = "Free belt visit request";

const stats = [
  { title: "10+ years", text: "of combined belting experience on our team" },
  { title: "Emergency installs", text: "so your line can stay in production" },
  { title: "Belt survey", text: "maintained for each plant" },
];

const failureCauses = [
  { title: "Wrong material for the product", text: "Oils, fats, machining oil, or other fluids can cause ply separation or damage the belt cover, causing premature belt failure." },
  { title: "Measured close, not exact", text: "Too long, and you run out of take-up. Too short, and it won't go on. We measure so it fits the first time." },
  { title: "Missed details", text: "V-guides, cleats, sidewalls, end treatment, and pulley diameter." },
  { title: "Wrong carcass, wrong cover", text: "The wrong ply count or side-to-side stiffness, and the belt stretches or won't track. The wrong cover breaks down under your product. Either way, it fails early." },
];

const steps = [
  { title: "Tell us about the belt", text: "A quick call or email: which conveyor, what's going wrong, and who supplies it today." },
  { title: "Free visit: measure and diagnose", text: "We measure everything and find what's killing the belt: product, chemicals, pulleys, or tracking." },
  { title: "Options, not a guess", text: "A direct replacement, plus other options to improve your conveyor's performance, priced side by side." },
  { title: "Built, installed, on file", text: "We install it or deliver it ready for your team. Next time, reorder by conveyor name." },
];

const installOptions = [
  { title: "On-site vulcanizing", text: "Standard vulcanized splices on lightweight belts, plus monolithic belts made endless with our splicing press. All done on your line by our crew." },
  { title: "Laced belt installs", text: "Any belt that uses mechanical lacing, installed and tracked." },
  { title: "Supply only", text: "For plants with their own vulcanizer or lacing tools. Built to spec, ready for on-site installation." },
];

const belting = [
  { title: "Food-grade PVC, polyurethane, and polyolefin", text: "Bakery, snack, dairy, meat, and prepared foods. Smooth, textured, and grip tops, including oil- and fat-resistant covers." },
  { title: "Package-handling belting", text: "Slider-bed, roller-bed, and live roller belts for warehouses and DCs, including fire-retardant and longitudinal-ridge tops." },
  { title: "Plastic modular belting", text: "Washdown-friendly and repairable by the module." },
  { title: "Mesh, woven & felt belts", text: "For drying, cooling, and handling hot or delicate parts, like glass and aluminum extrusions." },
  {
    title: "Monolithic & edge-sealed belts",
    text: "No exposed fabric, so frayed threads and fabric pieces can't separate from the belt and end up in your product. Sealed edges also clean far better than a standard belt with open edges, where moisture and debris wick into the fabric. A strong fit for oily, wet, or high-sanitation lines. We can make them endless on your line.",
  },
  { title: "Urethane timing belts", text: "For indexing and positioning conveyors, with cleats or backings added as needed." },
];

const caseStudies = [
  {
    image: plySeparation,
    alt: "Conveyor belt with a cracked top cover peeled away from the fabric ply underneath, showing ply separation",
    tag: "Ply separation",
    where: "Precision manufacturer · Western PA",
    title: "Belt kept separating. The cause was the cutting oil.",
    text: "Their previous supplier shipped a belt with the wrong dimensions, then charged to fix it. We picked up the old belt the next day, checked the oil's safety data sheet, and quoted a direct cross plus two options that stop the ply separation: a monolithic belt and an edge-sealed belt.",
  },
  {
    image: tornBelt,
    alt: "White food-grade conveyor belt with a torn top cover exposing the fabric ply, circled for replacement",
    tag: "Morning: torn belt, line down",
    where: "Specialty food plant · Pittsburgh area",
    title: "Belt tore in the morning. New belt running by 5 p.m.",
    text: "They had a spare on the shelf, so we installed it the same day they called. Then we measured and spec'd a replacement, which now sits on their shelf for the next emergency.",
  },
];

const faqs = [
  { q: "Do you charge for the visit?", a: "No. Measuring, diagnosing, and quoting a belt is free. Installation and other technician work is quoted separately." },
  { q: "Can I buy a replacement belt somewhere other than the OEM?", a: "Yes. Send us the part number or the old belt, and we'll quote a direct cross built to your machine's spec, often for less. Sometimes we'll need to visit to take measurements and see how the belt runs in your application. That visit is free." },
  { q: "How much does a replacement conveyor belt cost?", a: "It depends on size, material, and fabrication. You get a firm quote after we measure." },
  { q: "How fast can I get a belt?", a: "We confirm lead time with your quote. For a down line, call us: we've done same-day replacements." },
  { q: "What's the difference between a 1-ply and 2-ply belt?", a: "Ply is the number of fabric layers inside the belt. The right construction depends on your belt width, pulleys, load, and application. We check all of it before recommending one." },
  { q: "Which belt is right for oily or fatty products?", a: "Standard covers swell and plies separate around oils and fats. We spec an oil-resistant, monolithic, or edge-sealed belt based on what you run and how you clean." },
  {
    q: "What's a monolithic conveyor belt, and does my line need one?",
    a: "A monolithic belt is one solid thermoplastic material with no fabric inside. There's nothing to fray into your product and nothing for moisture to wick into, so it cleans faster and lasts longer on wet, oily, and high-sanitation lines like meat, poultry, and dairy. For many dry applications, a standard fabric belt is still the better value. We'll tell you which fits your line, and we can make monolithic belts endless on site.",
  },
];

// Structured data for search engines (LocalBusiness, Service, FAQPage), per the developer spec.
const area = "Within 60 miles of Pittsburgh, PA";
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
    areaServed: area,
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Conveyor belt measurement, fabrication, and installation",
    provider: { "@type": "LocalBusiness", name: "Blue Cellar LLC" },
    areaServed: area,
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  },
];

function ShieldCheck() {
  return (
    <svg viewBox="0 0 24 24" className="size-5 shrink-0 text-accent" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-4z" />
      <path d="M8.5 12l2.5 2.5 4.5-5" />
    </svg>
  );
}

export default function ConveyorBelting() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />

      {/* Hero */}
      <section className="bg-navy text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-2 md:py-20">
          <div className="space-y-5">
            <p className="text-sm font-bold uppercase tracking-widest text-accent">
              Lightweight &amp; food-grade conveyor belting · Greater Pittsburgh
            </p>
            <h1 className="text-4xl font-bold uppercase md:text-5xl">
              Got a problem belt? <span className="text-accent">We&apos;ll fix it and guarantee the fit.</span>
            </h1>
            <p className="text-lg leading-relaxed text-white/90">
              The one that won&apos;t track, keeps failing early, or your team has fought for years. We come to
              your line, find out why it&apos;s failing, quote a direct replacement, and show you what other
              options can improve your conveyor&apos;s performance. Your spec stays on file for every reorder.
            </p>
            <ContactCta subject={visitSubject} emailLabel="Book a free belt visit" phoneLabel="Line down?" />
            <p className="inline-flex items-center gap-2 border border-white/30 px-4 py-2 font-semibold">
              <ShieldCheck />
              We measure it, we own it. Guaranteed fit.
            </p>
          </div>
          <figure>
            <Image
              src={beltInstalled}
              alt="Newly installed white food-grade belt on a stainless incline conveyor in a chocolate plant, installed by Blue Cellar"
              className="aspect-[4/3] w-full border-b-4 border-brand-orange object-cover shadow-xl"
              sizes="(min-width: 768px) 50vw, 100vw"
              loading="eager"
            />
            <figcaption className="mt-2 text-sm text-white/70">
              New white food-grade belt, installed on an incline conveyor at a chocolate plant.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-navy/10 bg-white">
        <div className="mx-auto grid max-w-6xl gap-6 px-6 py-8 sm:grid-cols-3">
          {stats.map((s) => (
            <div key={s.title}>
              <p className="font-heading text-2xl font-bold text-navy">{s.title}</p>
              <p className="text-navy/70">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why belts fail */}
      <section className="bg-gray-50">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-[2fr_3fr]">
          <div>
            <h2 className={sectionTitle}>Why replacement belts fail early</h2>
            <p className={lead}>
              Most belts that keep failing were ordered from a tape measure and a part number. Matching the old
              belt just buys the same problem again. We find the cause first.
            </p>
          </div>
          <div className="grid content-start gap-4 sm:grid-cols-2">
            {failureCauses.map((c) => (
              <div key={c.title} className={card}>
                <h3 className="mb-2 text-xl font-bold text-navy">{c.title}</h3>
                <p className="text-navy/70">{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OEM */}
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 md:grid-cols-2">
        <div>
          <p className="mb-2 text-sm font-bold uppercase tracking-widest text-rust">
            Buying belts from your equipment maker?
          </p>
          <h2 className={sectionTitle}>You don&apos;t have to buy replacement belts from the OEM.</h2>
          <p className={lead}>
            Most plants buy from the machine&apos;s manufacturer because nobody told them there&apos;s another
            option. A belting supplier can build the same belt, or a better one, to your machine&apos;s spec,
            usually for less, and keep that spec on file.
          </p>
        </div>
        <div className="bg-navy p-8 text-white shadow-xl">
          <h3 className="mb-3 text-2xl font-bold">Send us the OEM part number or the old belt</h3>
          <p className="mb-6 leading-relaxed">
            We&apos;ll quote a direct cross to the OEM belt, plus any upgrade that fixes a failure you&apos;ve
            been living with.
          </p>
          <div className="mb-6 border-t border-white/20 pt-5">
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-accent">
              Real example: package distribution center
            </p>
            <div className="mb-3 grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-white/70">Savings per belt</p>
                <p className="font-heading text-3xl font-bold">35%</p>
              </div>
              <div>
                <p className="text-sm text-white/70">Lead time</p>
                <p className="font-heading text-3xl font-bold">
                  <span className="text-lg text-white/50 line-through">12 weeks</span> 3–5 days
                </p>
              </div>
            </div>
            <p className="leading-relaxed text-white/90">
              A fire-retardant package belt with longitudinal ridges, shipped from Europe by the OEM. It runs over
              a 3/4&quot; pulley with a biased, laced splice, so we had our fabricator add the tooling to crimp that
              lace. Same belt, for less, in days instead of months.
            </p>
          </div>
          <ContactCta subject="OEM belt cross quote" emailLabel="Get an OEM cross quote" />
        </div>
      </section>

      {/* How it works */}
      <section className="bg-gray-50">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <h2 className={sectionTitle}>How it works</h2>
          <p className={`${lead} mb-8`}>The first visit is the only time anyone has to measure.</p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <div key={step.title} className={card}>
                <p className="font-heading text-4xl font-bold text-rust">{i + 1}</p>
                <h3 className="my-2 text-xl font-bold text-navy">{step.title}</h3>
                <p className="text-navy/70">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Guarantee */}
      <section className="bg-brand-orange text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-6 py-12">
          <div className="max-w-3xl">
            <h2 className="mb-3 text-3xl font-bold md:text-4xl">We measure it, we own it. Guaranteed fit.</h2>
            <p className="text-lg leading-relaxed">
              If a belt we measured doesn&apos;t fit, we pay to fix or replace it. No fine print. We&apos;ve done
              business that way for years, and it&apos;s why we insist on measuring it ourselves.
            </p>
          </div>
          <a href="#visit" className="bg-navy px-6 py-3 text-lg font-bold text-white shadow-lg hover:text-accent">
            Book a free belt visit
          </a>
        </div>
      </section>

      {/* Installation */}
      <section className="mx-auto max-w-6xl px-6 pt-16 pb-8">
        <h2 className={sectionTitle}>Full installation services, or install it yourself</h2>
        <p className={`${lead} mb-8`}>
          Our crew can install, splice, and track your new belt on site. Prefer to have your own team do it?
          We&apos;ll deliver it built to spec and ready to go. The visit and the advice are free either way;
          installation is quoted separately.
        </p>
        <div className="grid items-start gap-8 md:grid-cols-2">
          <figure>
            <Image
              src={splicing}
              alt="Blue Cellar crew splicing a blue food-grade conveyor belt with a portable vulcanizing press inside a customer's plant"
              className="aspect-[4/3] w-full border-t-4 border-brand-orange object-cover shadow-xl"
              sizes="(min-width: 768px) 50vw, 100vw"
            />
            <figcaption className="mt-2 border-l-4 border-navy pl-3 text-sm text-navy/70">
              Splicing a food-grade belt on site. Our crew brings the press to your line.
            </figcaption>
          </figure>
          <div className="grid gap-6">
            {installOptions.map((o) => (
              <div key={o.title} className="bg-navy p-6 text-white shadow-xl">
                <h3 className="mb-3 text-2xl font-bold text-accent">{o.title}</h3>
                <p className="leading-relaxed">{o.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Belting we supply */}
      <section className="mx-auto max-w-6xl px-6 py-8">
        <h2 className={sectionTitle}>Belting we supply</h2>
        <p className={`${lead} mb-8`}>
          We source from leading North American belting fabricators with hundreds of specs in stock, so many belts
          can be built and shipped in days, not weeks.
        </p>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {belting.map((b) => (
            <div key={b.title} className={card}>
              <h3 className="mb-2 text-xl font-bold text-navy">{b.title}</h3>
              <p className="text-navy/70">{b.text}</p>
            </div>
          ))}
          <div className={`${card} border-t-4 border-t-brand-orange sm:col-span-2 lg:col-span-3`}>
            <h3 className="mb-2 text-xl font-bold text-navy">Fabricated to fit your conveyor</h3>
            <p className="text-navy/70">
              Cleats, sidewalls, V-guides, perforations, and profiles, built to match your incline, product, and
              tracking. Delivered endless or laced.
            </p>
          </div>
        </div>
      </section>

      {/* Case studies */}
      <section className="mx-auto max-w-6xl px-6 pt-8 pb-16">
        <h2 className={sectionTitle}>Recent problems we solved</h2>
        <p className={`${lead} mb-8`}>Food plants, precision manufacturers, glass plants, and distribution centers.</p>
        <div className="grid gap-6 md:grid-cols-2">
          {caseStudies.map((c) => (
            <div key={c.title} className={`${card} border-t-4 border-t-brand-orange`}>
              <div className="relative mb-4">
                <Image src={c.image} alt={c.alt} className="aspect-[3/2] w-full object-cover" sizes="(min-width: 768px) 50vw, 100vw" />
                <span className="absolute bottom-0 left-0 bg-navy px-3 py-1 font-heading text-sm uppercase tracking-wider text-white">
                  {c.tag}
                </span>
              </div>
              <p className="mb-2 text-sm font-bold uppercase tracking-widest text-rust">{c.where}</p>
              <h3 className="mb-3 text-2xl font-bold text-navy">{c.title}</h3>
              <p className="leading-relaxed text-navy/80">{c.text}</p>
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

      {/* Book a visit */}
      <section id="visit" className="bg-navy text-white">
        <div className="mx-auto max-w-6xl px-6 py-16 text-center">
          <h2 className="mb-3 text-4xl font-bold uppercase">
            Book a <span className="text-accent">free belt visit</span>
          </h2>
          <p className="mx-auto mb-2 max-w-2xl text-lg">
            Tell us which conveyor and what&apos;s going on. We&apos;ll call to set a time.
          </p>
          <p className="mb-8 text-white/80">
            Line down right now? Call{" "}
            <a href={phone.href} className="font-bold text-accent hover:underline">{phone.friendly}</a>. Serving
            plants within 60 miles of Pittsburgh.
          </p>
          <div className="flex justify-center">
            <ContactCta subject={visitSubject} emailLabel="Email us to book a visit" />
          </div>
        </div>
      </section>
    </>
  );
}
