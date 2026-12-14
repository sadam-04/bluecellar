export const contact = {
  email: "info@bluecellarllc.com",
  phone: { display: "724-353-2926", href: "tel:+17243532926" },
  // The footer lists a second number; the original site linked it to "#".
  footerPhone: { display: "1-412-636-7062", href: "#+14126367062" },
  location: "Pennsylvania, United States",
};

export type NavLink = { label: string; href: string; external?: boolean };

export const mainNav: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Products", href: "/products" },
  { label: "Contact", href: "/contact" },
];

export const downloads: NavLink[] = [
  { label: "Line Card (PDF)", href: "/assets/Blue-Cellar-Line-Card.pdf", external: true },
  {
    label: "Terms & Conditions (PDF)",
    href: "/assets/Blue-Cellar-PO-Terms-Conditions.pdf",
    external: true,
  },
];

export const termsPdf = "/assets/Blue-Cellar-PO-Terms-Conditions.pdf";
