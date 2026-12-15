// The site is served from a subfolder on GitHub Pages. Next adds this to <Link>s and
// imported images automatically, but plain string paths into public/ need it too.
export const basePath = "/bluecellar";

export const email = "info@bluecellarllc.com";
export const phone = {
  href: "tel:+17243532926",
  friendly: "(724) 353-2926",
};
export const address = "910 Pittsburgh Road, Butler, PA 16002";

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Products", href: "/products" },
  { label: "Contact", href: "/contact" },
];

export const downloads = [
  {
    label: "Line Card (PDF)",
    href: `${basePath}/assets/Blue-Cellar-Line-Card.pdf`
  },
  {
    label: "Terms & Conditions (PDF)",
    href: `${basePath}/assets/Blue-Cellar-PO-Terms-Conditions.pdf`,
  },
];
