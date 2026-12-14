import type { Metadata } from "next";
import Image from "next/image";
import type { CSSProperties } from "react";
import { Animated } from "../_components/animated";

export const metadata: Metadata = {
  title: "Services",
};

const styledHeading: CSSProperties = { fontStyle: "normal", fontWeight: 600, textTransform: "capitalize" };

/*
 * Class names are kept exactly as the WordPress editor saved them for each card,
 * small inconsistencies included, because each one feeds into the ported styles.
 */
type Service = {
  title: string;
  description: string;
  icon: { src: string; size: number; sizeClass: "size-full" | "size-large" };
  /** Background/text colour classes on the card. */
  cardColorClass: string;
  /** Block-gap rule for the card's children. */
  cardLayoutClass: string;
  headingClass: string;
  headingStyle?: CSSProperties;
  paragraphClass: string;
};

const services: Service[] = [
  {
    title: "Millwright Work",
    description:
      "Our specialized millwright services are tailored to ensure the seamless operation of your machinery and equipment. Whether it’s installation, maintenance, or repairs, we have the expertise to handle it all.",
    icon: { src: "/images/svgviewer-png-output-14.png", size: 55, sizeClass: "size-full" },
    cardColorClass: "has-background-color has-boulder-background-color has-text-color has-background",
    cardLayoutClass: "wp-container-core-group-is-layout-34c8edef",
    headingClass: "has-text-align-left has-background-color has-text-color has-link-color wp-elements-background",
    headingStyle: styledHeading,
    paragraphClass: "has-text-align-left wp-block-paragraph",
  },
  {
    title: "Chain Drive Maintenance",
    description:
      "Chains are essential components in many industrial systems. Our chain drive maintenance services are designed to extend the lifespan of your equipment and minimize downtime. Regular maintenance is the key to avoiding costly breakdowns.",
    icon: { src: "/images/svgviewer-png-output-8.png", size: 53, sizeClass: "size-full" },
    cardColorClass: "has-boulder-background-color has-background",
    cardLayoutClass: "wp-container-core-group-is-layout-a5ef8607",
    headingClass: "has-text-align-left has-background-color has-text-color has-link-color wp-elements-background",
    headingStyle: styledHeading,
    paragraphClass: "has-text-align-left has-background-secondary-color has-text-color wp-block-paragraph",
  },
  {
    title: "Sanitary Welding",
    description:
      "Blue Cellar specializes in fusion welding of stainless steel tubing and beverage quality piping of sanitary systems for the following industries: Dairy Pipe & Tube Welding, Food & Beverage Grade Welding, Brewery Pipe & Tube Welding.",
    icon: { src: "/images/svgviewer-png-output-5-1.png", size: 53, sizeClass: "size-full" },
    cardColorClass: "has-boulder-background-color has-background",
    cardLayoutClass: "wp-container-core-group-is-layout-a5ef8607",
    headingClass: "has-background-color has-text-color",
    paragraphClass: "wp-block-paragraph",
  },
  {
    title: "Equipment Repair",
    description:
      "Equipment breakdowns can disrupt your operations and impact productivity. At Blue Cellar LLC, we specialize in equipment repair. Whether it’s fixing motors, conveyor belts, or other machinery, we’ve got you covered.",
    icon: { src: "/images/svgviewer-png-output-11-1024x1024.png", size: 53, sizeClass: "size-large" },
    cardColorClass: "has-boulder-background-color has-background",
    cardLayoutClass: "wp-container-core-group-is-layout-a5ef8607",
    headingClass: "has-background-color has-text-color",
    paragraphClass:
      "has-text-align-left has-background-color has-text-color has-link-color wp-elements-background wp-block-paragraph",
  },
  {
    title: "Motor and Gearmotor Replacement",
    description:
      "Is your motor or gearmotor showing signs of wear and tear? Don’t wait until it fails completely. Our team can assess the condition of and either repair or replace these components, ensuring your machinery operates at peak performance.",
    icon: { src: "/images/svgviewer-png-output-1.png", size: 53, sizeClass: "size-large" },
    cardColorClass: "has-boulder-background-color has-background",
    cardLayoutClass: "wp-container-core-group-is-layout-a5ef8607",
    headingClass: "has-text-align-left has-white-color has-text-color has-link-color wp-elements-background",
    headingStyle: styledHeading,
    paragraphClass: "has-text-align-left has-background-color has-text-color wp-block-paragraph",
  },
  {
    title: "Hydraulic Cylinder Rebuilds",
    description:
      "Hydraulic systems are crucial in many industrial applications. If your hydraulic cylinders require maintenance or rebuilds, our team has the knowledge and experience to get the job done efficiently.",
    icon: { src: "/images/svgviewer-png-output-3.png", size: 53, sizeClass: "size-full" },
    cardColorClass: "has-boulder-background-color has-background",
    cardLayoutClass: "wp-container-core-group-is-layout-6378ae4f",
    headingClass: "has-background-color has-text-color",
    paragraphClass: "has-text-align-left has-background-color has-text-color wp-block-paragraph",
  },
  {
    title: "Other Conveyor Related Work",
    description:
      "Our expertise extends beyond millwright services. We also offer a range of conveyor-related solutions to optimize material handling and transportation within your facility.",
    icon: { src: "/images/svgviewer-png-output-12.png", size: 53, sizeClass: "size-full" },
    cardColorClass: "has-boulder-background-color has-background",
    cardLayoutClass: "wp-container-core-group-is-layout-a5ef8607",
    headingClass: "has-text-align-left has-white-color has-text-color has-link-color wp-elements-background",
    headingStyle: styledHeading,
    paragraphClass:
      "has-text-align-left has-background-color has-text-color has-link-color wp-elements-background wp-block-paragraph",
  },
  {
    title: "Preventive Maintenance",
    description:
      "Our preventive maintenance programs are designed to identify and address potential issues before they become costly problems. Let us help you maximize uptime and extend the life of your critical machinery.",
    icon: { src: "/images/prevent-1.avif", size: 53, sizeClass: "size-full" },
    cardColorClass: "has-boulder-background-color has-background",
    cardLayoutClass: "wp-container-core-group-is-layout-a5ef8607",
    headingClass: "has-text-align-left has-white-color has-text-color has-link-color wp-elements-background",
    headingStyle: styledHeading,
    paragraphClass: "has-text-align-left has-background-color has-text-color wp-block-paragraph",
  },
];

function ServiceCard({ service: s }: { service: Service }) {
  return (
    <Animated
      className={`has-shadow-dark services-forced-height wp-block-group has-border-color ${s.cardColorClass} is-layout-flow ${s.cardLayoutClass} wp-block-group-is-layout-flow`}
      style={{
        borderColor: "#216eb6",
        borderWidth: 2,
        borderRadius: 0,
        paddingTop: "10%",
        paddingRight: "8%",
        paddingBottom: "10%",
        paddingLeft: "8%",
      }}
    >
      <div
        className="wp-block-group is-nowrap is-layout-flex wp-container-core-group-is-layout-429fe606 wp-block-group-is-layout-flex"
        style={{ paddingBottom: 10 }}
      >
        <figure className={`wp-block-image alignleft ${s.icon.sizeClass} is-resized`}>
          <Image
            src={s.icon.src}
            alt=""
            width={s.icon.size}
            height={s.icon.size}
            style={{ width: s.icon.size, height: s.icon.size }}
          />
        </figure>
      </div>
      <div className="wp-block-group is-layout-flow wp-container-core-group-is-layout-785394c7 wp-block-group-is-layout-flow">
        <h3 className={`wp-block-heading ${s.headingClass}`} style={s.headingStyle}>
          {s.title}
        </h3>
      </div>
      <p className={s.paragraphClass}>{s.description}</p>
    </Animated>
  );
}

export default function ServicesPage() {
  return (
    <>
      <div style={{ height: 40 }} aria-hidden="true" className="wp-block-spacer" />

      <div
        className="wp-block-group alignfull has-background-background-color has-background is-layout-constrained wp-container-core-group-is-layout-9cd205ee wp-block-group-is-layout-constrained"
        style={{ marginBottom: "3.5rem", paddingTop: 19, paddingRight: 30, paddingBottom: 19, paddingLeft: 30 }}
      >
        <div
          className="wp-block-group alignwide is-layout-flow wp-container-core-group-is-layout-c54b33d6 wp-block-group-is-layout-flow"
          style={{ paddingBottom: 30 }}
        >
          <figure className="wp-block-image aligncenter size-medium is-resized">
            <Image
              src="/images/Logo_4_Transparent-e1694640880657-271x300.png"
              alt=""
              width={271}
              height={300}
              style={{ width: 103, height: 114 }}
              sizes="103px"
            />
          </figure>
          <div className="wp-block-group is-layout-constrained wp-container-core-group-is-layout-6a36337d wp-block-group-is-layout-constrained">
            <Animated
              as="h2"
              className="wp-block-heading has-text-align-center has-secondary-color has-text-color has-link-color has-huge-font-size wp-elements-secondary"
              style={{ marginBottom: 14, lineHeight: 1.5, textTransform: "capitalize" }}
            >
              Explore the services we offer:
            </Animated>
          </div>
        </div>

        <div className="services-grid wp-block-group alignwide is-layout-constrained wp-container-core-group-is-layout-0a68bd84 wp-block-group-is-layout-constrained">
          <div
            className="wp-block-group alignwide is-layout-grid wp-container-core-group-is-layout-22e09648 wp-block-group-is-layout-grid"
            style={{ marginTop: 0, marginBottom: 0 }}
          >
            {services.map((s) => (
              <ServiceCard key={s.title} service={s} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
