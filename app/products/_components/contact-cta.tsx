import { email, phone } from "@/app/_lib/site";

// Call / email buttons used on the product sub-pages. The site has no form backend yet,
// so requests go by phone or by email with a prefilled subject line.
export default function ContactCta({
  subject,
  emailLabel,
  phoneLabel = "Call",
}: {
  subject: string;
  emailLabel: string;
  phoneLabel?: string;
}) {
  return (
    <div className="flex flex-wrap gap-3">
      <a
        href={`mailto:${email}?subject=${encodeURIComponent(subject)}`}
        className="bg-brand-orange px-6 py-3 text-lg font-bold text-white shadow-lg hover:bg-rust"
      >
        {emailLabel}
      </a>
      <a href={phone.href} className="border-2 border-current px-6 py-3 text-lg font-semibold hover:text-accent">
        {phoneLabel} {phone.friendly}
      </a>
    </div>
  );
}
