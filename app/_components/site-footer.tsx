import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { contact, termsPdf } from "../_lib/site";
import { NavMenu } from "./nav-menu";

const contactTextStyle: CSSProperties = {
  marginLeft: 0,
  fontStyle: "normal",
  fontWeight: 600,
  lineHeight: 2,
};

const headingStyle: CSSProperties = { fontStyle: "normal", fontWeight: 500 };

function QuickContactRow({
  icon,
  iconSize,
  iconMarginBottom,
  noWrap,
  children,
}: {
  icon: string;
  iconSize: number;
  iconMarginBottom: string;
  noWrap?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className="wp-block-group is-nowrap is-layout-flex wp-container-core-group-is-layout-5ad30891 wp-block-group-is-layout-flex"
      style={{ paddingLeft: "1.2rem" }}
    >
      <figure
        className="wp-block-image size-large wp-container-content-16d1eb73"
        style={{ marginRight: "var(--wp--preset--spacing--20)", marginBottom: iconMarginBottom }}
      >
        <Image src={icon} alt="" width={iconSize} height={iconSize} />
      </figure>
      <p
        className={`${noWrap ? "force-no-wrap " : ""}has-roboto-font-family has-small-font-size wp-block-paragraph`}
        style={contactTextStyle}
      >
        {children}
      </p>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="wp-block-template-part">
      <div
        className="footer-div wp-block-group alignfull has-background-color has-dark-secondary-background-color has-text-color has-background has-link-color has-normal-font-size wp-elements-footer is-horizontal is-content-justification-center is-nowrap is-layout-flex wp-container-core-group-is-layout-bba3f876 wp-block-group-is-layout-flex"
        style={{
          marginTop: 0,
          marginBottom: 0,
          paddingTop: "var(--wp--preset--spacing--70)",
          paddingRight: "var(--wp--preset--spacing--50)",
          paddingBottom: "3rem",
          paddingLeft: "var(--wp--preset--spacing--50)",
        }}
      >
        <div
          className="wp-block-group is-layout-constrained wp-container-core-group-is-layout-6f1cb800 wp-block-group-is-layout-constrained"
          style={{ paddingRight: 0, paddingLeft: 0 }}
        >
          <figure className="footer-icon wp-block-image size-large is-resized">
            <Link href="/">
              <Image
                src="/images/Logo_2_Slim-1024x222.png"
                alt=""
                width={1024}
                height={222}
                style={{ width: 350 }}
                sizes="350px"
              />
            </Link>
          </figure>
        </div>

        <div
          className="wp-block-group is-layout-flow wp-container-core-group-is-layout-eda46f44 wp-block-group-is-layout-flow"
          style={{ paddingTop: 0, paddingRight: 0, paddingBottom: 0 }}
        >
          <h5
            className="wp-block-heading has-text-align-left has-background-color has-text-color has-normal-font-size"
            style={{ marginBottom: "0.35rem", ...headingStyle }}
          >
            Quick Contact
          </h5>
          {/* The original site pairs these icons and lines in this (mismatched) order. */}
          <QuickContactRow icon="/images/icon-phone.png" iconSize={18} iconMarginBottom="var(--wp--preset--spacing--30)" noWrap>
            {contact.location}
          </QuickContactRow>
          <QuickContactRow icon="/images/icon-envelope.png" iconSize={48} iconMarginBottom="var(--wp--preset--spacing--20)">
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </QuickContactRow>
          <QuickContactRow icon="/images/icon-location.png" iconSize={18} iconMarginBottom="var(--wp--preset--spacing--30)">
            <a href={contact.footerPhone.href}>{contact.footerPhone.display}</a>
          </QuickContactRow>
        </div>

        <div
          className="wp-block-group is-vertical is-layout-flex wp-container-core-group-is-layout-80aef4a9 wp-block-group-is-layout-flex"
          style={{ marginTop: 0, marginBottom: 0, paddingTop: 0, paddingBottom: 0 }}
        >
          <h5
            className="wp-block-heading has-text-align-left has-background-color has-text-color has-normal-font-size"
            style={{ marginBottom: "var(--wp--preset--spacing--30)", ...headingStyle }}
          >
            Quick Links
          </h5>
          <NavMenu
            ariaLabel="Footer-Nav"
            style={{ fontSize: "1rem" }}
            className="items-justified-left is-vertical wp-block-navigation is-content-justification-left is-layout-flex wp-container-core-navigation-is-layout-86162f27 wp-block-navigation-is-layout-flex"
            listClassName="items-justified-left is-vertical wp-block-navigation"
          />
        </div>
      </div>

      <div className="wp-block-group has-dark-secondary-background-color has-background is-content-justification-center is-nowrap is-layout-flex wp-container-core-group-is-layout-96acb9e2 wp-block-group-is-layout-flex">
        <p
          className="has-text-align-center has-roboto-font-family has-small-font-size wp-block-paragraph"
          style={{ fontStyle: "normal", fontWeight: 600 }}
        >
          &copy; 2026 Blue Cellar LLC. All rights reserved
        </p>
        <p
          className="has-text-align-center has-roboto-font-family has-small-font-size wp-block-paragraph"
          style={{ fontStyle: "normal", fontWeight: 600 }}
        >
          <a href={termsPdf} target="_blank" rel="noreferrer noopener">
            Terms and Conditions
          </a>
        </p>
      </div>
    </footer>
  );
}
