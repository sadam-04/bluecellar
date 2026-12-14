import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { contact } from "../_lib/site";
import { MobileNav } from "./mobile-nav";
import { NavMenu } from "./nav-menu";

const contactLinkStyle: CSSProperties = {
  fontSize: "0.9em",
  fontStyle: "normal",
  fontWeight: 600,
  letterSpacing: "1px",
};

type ContactItemProps = {
  icon: string;
  title: string;
  href: string;
  text: string;
  variant: "mobile" | "desktop";
};

/** An icon + "Email Us"/"Call Us" heading + link, as shown in the top bar. */
function ContactItem({ icon, title, href, text, variant }: ContactItemProps) {
  const mobile = variant === "mobile";
  return (
    <div
      className={
        mobile
          ? "no-wrap wp-block-group is-nowrap is-layout-flex wp-container-core-group-is-layout-4eaf2091 wp-block-group-is-layout-flex"
          : "no-wrap wp-block-group is-layout-flex wp-container-core-group-is-layout-b926a94f wp-block-group-is-layout-flex"
      }
    >
      <figure
        className={`wp-block-image size-full ${
          mobile ? "wp-container-content-7767a362" : "wp-container-content-ae5adc8c"
        } wp-duotone-fab412-fab412`}
        style={mobile ? { marginRight: "var(--wp--preset--spacing--20)" } : undefined}
      >
        <Image src={icon} alt="" width={48} height={48} />
      </figure>
      <div className="no-wrap wp-block-group is-vertical is-layout-flex wp-container-core-group-is-layout-c2c6316d wp-block-group-is-layout-flex">
        <h3 className="wp-block-heading has-background-color has-text-color" style={{ fontSize: "1.15em" }}>
          {title}
        </h3>
        <p className="has-link-color wp-elements-contact wp-block-paragraph" style={contactLinkStyle}>
          <a href={href}>{text}</a>
        </p>
      </div>
    </div>
  );
}

export function SiteHeader() {
  return (
    <header className="wp-block-template-part">
      <div
        className="wp-block-group has-dark-secondary-background-color has-background is-layout-constrained wp-container-core-group-is-layout-e53ebeaa wp-block-group-is-layout-constrained"
        style={{ padding: 0 }}
      >
        {/* Mobile: contact details only (the logo moves into the orange bar). */}
        <div
          className="show-mobile-only wp-block-group alignwide is-content-justification-space-between is-nowrap is-layout-flex wp-container-core-group-is-layout-e9e64abf wp-block-group-is-layout-flex"
          style={{
            paddingTop: "var(--wp--preset--spacing--30)",
            paddingRight: "var(--wp--preset--spacing--20)",
            paddingBottom: "var(--wp--preset--spacing--30)",
            paddingLeft: "var(--wp--preset--spacing--20)",
          }}
        >
          <div
            className="no-wrap header-action wp-block-group alignwide wp-container-content-958eb9dc is-content-justification-center is-nowrap is-layout-flex wp-container-core-group-is-layout-0b04e33a wp-block-group-is-layout-flex"
            style={{ paddingRight: 0, paddingLeft: 0 }}
          >
            <ContactItem
              variant="mobile"
              icon="/images/email-icon.png"
              title="Email Us"
              href={`mailto:${contact.email}`}
              text={contact.email}
            />
            <ContactItem
              variant="mobile"
              icon="/images/call-icon.png"
              title="Call Us"
              href={contact.phone.href}
              text={contact.phone.display}
            />
          </div>
        </div>

        {/* Desktop: logo on the left, contact details on the right. */}
        <div
          className="show-desktop-only wp-block-group alignwide is-content-justification-space-between is-nowrap is-layout-flex wp-container-core-group-is-layout-54f23a80 wp-block-group-is-layout-flex"
          style={{
            paddingTop: "var(--wp--preset--spacing--60)",
            paddingRight: "var(--wp--preset--spacing--40)",
            paddingBottom: "var(--wp--preset--spacing--60)",
            paddingLeft: "1rem",
          }}
        >
          <figure className="nav-icon desktop-only-padding-left wp-block-image size-large">
            <Link href="/">
              <Image
                src="/images/Logo_2_Slim-1024x222.png"
                alt=""
                width={1024}
                height={222}
                sizes="(max-width: 1024px) 100vw, 1024px"
                preload
              />
            </Link>
          </figure>
          <div
            className="no-wrap header-action wp-block-group alignwide is-content-justification-right is-layout-flex wp-container-core-group-is-layout-711cb60b wp-block-group-is-layout-flex"
            style={{
              paddingRight: "var(--wp--preset--spacing--60)",
              paddingLeft: "var(--wp--preset--spacing--60)",
            }}
          >
            <ContactItem
              variant="desktop"
              icon="/images/email-icon.png"
              title="Email Us"
              href={`mailto:${contact.email}`}
              text={contact.email}
            />
            <ContactItem
              variant="desktop"
              icon="/images/call-icon.png"
              title="Contact Us"
              href={contact.phone.href}
              text={contact.phone.display}
            />
          </div>
        </div>
      </div>

      {/* Orange navigation bar. */}
      <div
        className="wp-block-group alignfull has-background is-layout-constrained wp-container-core-group-is-layout-e6d0ea44 wp-block-group-is-layout-constrained"
        style={{
          backgroundColor: "#e45915",
          marginBottom: 0,
          paddingTop: 18,
          paddingRight: "1.1rem",
          paddingBottom: 18,
          paddingLeft: "1.1rem",
        }}
      >
        <div className="desktop-only-padding-left wp-block-group alignwide has-link-color wp-elements-navbar is-horizontal is-content-justification-space-between is-nowrap is-layout-flex wp-container-core-group-is-layout-767736cb wp-block-group-is-layout-flex">
          <figure className="mobile-nav-logo wp-block-image size-full wp-container-content-bc4fca85">
            <Link href="/">
              <Image
                src="/images/Logo_2_Slim-scaled.png"
                alt=""
                width={2560}
                height={556}
                sizes="(max-width: 2560px) 100vw, 2560px"
              />
            </Link>
          </figure>
          <NavMenu
            ariaLabel="Desktop-Nav"
            style={{ fontSize: "1.2rem", fontStyle: "normal", fontWeight: 600, textTransform: "capitalize" }}
            className="items-justified-left no-wrap alignwide show-desktop-only wp-block-navigation is-horizontal is-content-justification-left is-nowrap is-layout-flex wp-container-core-navigation-is-layout-96eddbec wp-block-navigation-is-layout-flex"
            listClassName="items-justified-left no-wrap alignwide show-desktop-only wp-block-navigation"
            submenuClassName="has-text-color has-dark-secondary-color"
          />
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
