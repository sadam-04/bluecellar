import type { Metadata } from "next";
import Image from "next/image";
import badge from "@/public/images/logo-badge.png";
import Icon from "@/app/_components/icon";

export const metadata: Metadata = {
  title: "Services | Blue Cellar LLC",
};

const services = [
  {
    title: "Millwright Work",
    icon: "millwright.png",
    text: "Our specialized millwright services are tailored to ensure the seamless operation of your machinery and equipment. Whether it’s installation, maintenance, or repairs, we have the expertise to handle it all.",
  },
  {
    title: "Chain Drive Maintenance",
    icon: "chain-drive.png",
    text: "Chains are essential components in many industrial systems. Our chain drive maintenance services are designed to extend the lifespan of your equipment and minimize downtime. Regular maintenance is the key to avoiding costly breakdowns.",
  },
  {
    title: "Sanitary Welding",
    icon: "welding.png",
    text: "Blue Cellar specializes in fusion welding of stainless steel tubing and beverage quality piping of sanitary systems for the following industries: Dairy Pipe & Tube Welding, Food & Beverage Grade Welding, Brewery Pipe & Tube Welding.",
  },
  {
    title: "Equipment Repair",
    icon: "repair.png",
    text: "Equipment breakdowns can disrupt your operations and impact productivity. At Blue Cellar LLC, we specialize in equipment repair. Whether it’s fixing motors, conveyor belts, or other machinery, we’ve got you covered.",
  },
  {
    title: "Motor and Gearmotor Replacement",
    icon: "motor.png",
    text: "Is your motor or gearmotor showing signs of wear and tear? Don’t wait until it fails completely. Our team can assess the condition of and either repair or replace these components, ensuring your machinery operates at peak performance.",
  },
  {
    title: "Hydraulic Cylinder Rebuilds",
    icon: "hydraulic.png",
    text: "Hydraulic systems are crucial in many industrial applications. If your hydraulic cylinders require maintenance or rebuilds, our team has the knowledge and experience to get the job done efficiently.",
  },
  {
    title: "Other Conveyor Related Work",
    icon: "conveyor.png",
    text: "Our expertise extends beyond millwright services. We also offer a range of conveyor-related solutions to optimize material handling and transportation within your facility.",
  },
  {
    title: "Preventive Maintenance",
    icon: "preventive.avif",
    text: "Our preventive maintenance programs are designed to identify and address potential issues before they become costly problems. Let us help you maximize uptime and extend the life of your critical machinery.",
  },
];

export default function Services() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-16">
      <Image src={badge} alt="" className="mx-auto h-24 w-auto" />
      <h1 className="mt-6 mb-12 text-center text-4xl font-bold text-rust md:text-5xl">
        Explore the Services We Offer:
      </h1>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <div key={service.title} className="bg-ocean p-6 text-white shadow-xl">
            <Icon src={`/images/services/${service.icon}`} className="size-12 text-accent" />
            <h2 className="mt-5 mb-4 text-2xl font-bold">{service.title}</h2>
            <p className="leading-relaxed">{service.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
