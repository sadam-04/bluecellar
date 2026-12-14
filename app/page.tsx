import type { Metadata } from "next";
import Image from "next/image";
import { Animated } from "./_components/animated";

export const metadata: Metadata = {
  title: { absolute: "Home - Blue Cellar L.L.C." },
};

const cardStyle = {
  borderStyle: "none",
  borderWidth: 0,
  borderRadius: 0,
  padding: 0,
} as const;

const columnStyle = { backgroundColor: "#ffb25900" };

type IndustryCardProps = {
  title: string;
  image: { src: string; width: number; height: number; objectPosition?: string };
  /** Extra classes on the cover block (alignment / light variant). */
  coverClassName?: string;
  /** WordPress background-dim strength class, e.g. "has-background-dim-70". */
  dimClassName?: string;
  innerLayout: "constrained" | "flow";
};

/** Photo with a dark gradient and a blue title bar (Brewery, Industrial, ...). */
function IndustryCard({ title, image, coverClassName, dimClassName, innerLayout }: IndustryCardProps) {
  return (
    <Animated
      className="has-shadow-dark wp-block-group has-background-color has-text-color is-layout-flow wp-container-core-group-is-layout-09c35115 wp-block-group-is-layout-flow"
      style={cardStyle}
    >
      <div
        className={["wp-block-cover", coverClassName, "has-custom-content-position is-position-bottom-center"]
          .filter(Boolean)
          .join(" ")}
        style={{ padding: 0, minHeight: 319, aspectRatio: "unset" }}
      >
        <Image
          src={image.src}
          width={image.width}
          height={image.height}
          alt=""
          className="wp-block-cover__image-background"
          style={image.objectPosition ? { objectPosition: image.objectPosition } : undefined}
          sizes="(max-width: 781px) 100vw, 50vw"
        />
        <span
          aria-hidden="true"
          className={[
            "wp-block-cover__background",
            dimClassName,
            "has-background-dim wp-block-cover__gradient-background has-background-gradient",
          ]
            .filter(Boolean)
            .join(" ")}
          style={{ background: "linear-gradient(0deg,rgb(3,3,3) 6%,rgba(0,0,0,0) 56%)" }}
        />
        <div
          className={
            innerLayout === "constrained"
              ? "wp-block-cover__inner-container is-layout-constrained wp-container-core-cover-is-layout-1b8ac9b3 wp-block-cover-is-layout-constrained"
              : "wp-block-cover__inner-container is-layout-flow wp-block-cover-is-layout-flow"
          }
        >
          <p className="has-text-align-center has-large-font-size wp-block-paragraph" />
        </div>
      </div>
      <h3
        className="wp-block-heading has-text-align-center has-background-color has-boulder-background-color has-text-color has-background"
        style={{
          paddingTop: "var(--wp--preset--spacing--30)",
          paddingBottom: "var(--wp--preset--spacing--40)",
        }}
      >
        {title}
      </h3>
    </Animated>
  );
}

export default function HomePage() {
  return (
    <div className="has-no-underline wp-block-group alignfull is-layout-constrained wp-container-core-group-is-layout-919bcbcd wp-block-group-is-layout-constrained">
      {/* Hero */}
      <div className="wp-block-group alignfull is-layout-flow wp-block-group-is-layout-flow">
        <div
          className="wp-block-cover"
          style={{
            paddingTop: "15vw",
            paddingRight: "var(--wp--preset--spacing--30)",
            paddingBottom: "15vw",
            paddingLeft: "var(--wp--preset--spacing--30)",
            minHeight: 814,
            aspectRatio: "unset",
          }}
        >
          <Image
            src="/images/4459805690_f0719fc1e6_o.jpg"
            width={900}
            height={688}
            alt=""
            className="wp-block-cover__image-background"
            style={{ objectPosition: "52% 42%" }}
            sizes="100vw"
            preload
          />
          <span
            aria-hidden="true"
            className="wp-block-cover__background has-background-dim wp-block-cover__gradient-background has-background-gradient"
            style={{ background: "linear-gradient(90deg,rgb(0,33,67) 44%,rgba(0,0,0,0) 74%)" }}
          />
          <div className="wp-block-cover__inner-container is-layout-flow wp-block-cover-is-layout-flow">
            <div
              className="wp-block-group alignwide is-layout-constrained wp-container-core-group-is-layout-82d674ca wp-block-group-is-layout-constrained"
              style={{ paddingLeft: "10%" }}
            >
              <div
                className="wp-block-group alignwide is-layout-flow wp-container-core-group-is-layout-aaf135b5 wp-block-group-is-layout-flow"
                style={{ padding: 0 }}
              >
                <div className="wp-block-group has-background-color has-text-color is-layout-flow wp-container-core-group-is-layout-9f74a30b wp-block-group-is-layout-flow">
                  <Animated
                    as="h1"
                    className="wp-block-heading has-text-align-left has-background-color has-text-color has-gigantic-font-size"
                    style={{ textTransform: "uppercase" }}
                  >
                    blue{" "}
                    <mark
                      style={{ backgroundColor: "rgba(0, 0, 0, 0)" }}
                      className="has-inline-color has-primary-color"
                    >
                      cellar llc
                    </mark>
                  </Animated>
                  <div className="wp-block-group alignwide is-layout-flow wp-container-core-group-is-layout-c6b57a85 wp-block-group-is-layout-flow">
                    <Animated as="p" className="has-normal-font-size wp-block-paragraph">
                      is here to provide you with a wide array of exceptional services to meet your
                      industrial needs.
                    </Animated>
                    <Animated as="p" className="has-normal-font-size wp-block-paragraph">
                      With years of experience and a team of skilled professionals, we guarantee
                      satisfaction in every project.
                    </Animated>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Intro + industries */}
      <div
        className="wp-block-group alignfull has-background-background-color has-background is-layout-constrained wp-container-core-group-is-layout-b03a9115 wp-block-group-is-layout-constrained"
        style={{ paddingTop: 100, paddingRight: 30, paddingBottom: 100, paddingLeft: 30 }}
      >
        <div
          className="wp-block-group alignwide is-layout-flow wp-container-core-group-is-layout-33049e24 wp-block-group-is-layout-flow"
          style={{ paddingBottom: 3 }}
        >
          <div className="wp-block-group is-layout-constrained wp-container-core-group-is-layout-6a36337d wp-block-group-is-layout-constrained">
            <Animated
              as="p"
              className="has-text-align-center has-foreground-color has-text-color wp-block-paragraph"
              style={{ fontSize: "1.3rem" }}
            >
              <strong>
                Blue Cellar LLC, specializes in offering high-quality engineered parts and essential
                services to the Dairy, Brewery, Industrial, Food and Beverage sectors. We are
                dedicated to delivering modern and effective solutions backed by stellar support and
                service.
              </strong>
            </Animated>
          </div>
        </div>

        <div className="wp-block-columns alignwide is-layout-flex wp-container-core-columns-is-layout-0f9bbb07 wp-block-columns-is-layout-flex">
          <div
            className="wp-block-column has-background is-layout-flow wp-container-core-column-is-layout-cb9aa7d0 wp-block-column-is-layout-flow"
            style={columnStyle}
          >
            <div
              className="wp-block-columns alignwide is-layout-flex wp-container-core-columns-is-layout-0b75dc06 wp-block-columns-is-layout-flex"
              style={{ padding: 0 }}
            >
              <div className="wp-block-column has-background is-layout-flow wp-block-column-is-layout-flow" style={columnStyle}>
                <IndustryCard
                  title="Brewery"
                  image={{ src: "/images/brewery.jpg", width: 620, height: 413 }}
                  dimClassName="has-background-dim-70"
                  innerLayout="constrained"
                />
              </div>
              <div className="wp-block-column has-background is-layout-flow wp-block-column-is-layout-flow" style={columnStyle}>
                <IndustryCard
                  title="Industrial"
                  image={{ src: "/images/industrial.jpeg", width: 318, height: 159, objectPosition: "52% 48%" }}
                  coverClassName="aligncenter"
                  dimClassName="has-background-dim-80"
                  innerLayout="constrained"
                />
              </div>
            </div>

            <div className="wp-block-group alignwide is-layout-constrained wp-block-group-is-layout-constrained">
              <div className="wp-block-columns alignwide is-layout-flex wp-container-core-columns-is-layout-0f9bbb07 wp-block-columns-is-layout-flex">
                <div className="wp-block-column has-background is-layout-flow wp-block-column-is-layout-flow" style={columnStyle}>
                  <IndustryCard
                    title="Food and Beverage"
                    image={{ src: "/images/48632837982_582789a537_c.jpg", width: 800, height: 600 }}
                    coverClassName="is-light"
                    innerLayout="flow"
                  />
                </div>
                <div className="wp-block-column is-layout-flow wp-block-column-is-layout-flow">
                  <IndustryCard
                    title="Dairy"
                    image={{ src: "/images/4873971916_cfdf737619_c.jpg", width: 800, height: 536 }}
                    dimClassName="has-background-dim-70"
                    innerLayout="flow"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
