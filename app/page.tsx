import { Metadata } from "next";
import Image from "next/image";
import hero from "@/public/images/hero.jpg";
import brewery from "@/public/images/brewery.jpg";
import industrial from "@/public/images/industrial.jpg";
import foodAndBeverage from "@/public/images/food-and-beverage.jpg";
import dairy from "@/public/images/dairy.jpg";

export const metadata: Metadata = {
  title: "Blue Cellar LLC",
  description:
    "High-quality engineered parts and services for the Dairy, Brewery, Industrial, Food and Beverage sectors.",
};

const sectors = [
  { title: "Brewery", image: brewery },
  { title: "Industrial", image: industrial },
  { title: "Food and Beverage", image: foodAndBeverage },
  { title: "Dairy", image: dairy },
];

export default function Home() {
  return (
    <>
      <section className="relative flex min-h-[500px] items-center overflow-hidden bg-navy text-white md:min-h-[700px]">
        <Image src={hero} alt="" fill loading="eager" className="object-cover object-[52%_42%]" />
        <div className="absolute inset-0 bg-navy/60 md:bg-transparent md:bg-linear-to-r md:from-navy/50 md:from-40% md:to-transparent md:to-75%" />
        <div className="relative px-6 py-24 md:px-[10%]">
          <h1 className="mb-4 text-5xl font-bold uppercase md:text-6xl">
            Blue <span className="text-accent">Cellar LLC</span>
          </h1>
          <p className="max-w-xl text-lg">
            is here to provide you with a wide array of exceptional services to meet your
            industrial needs.
          </p>
          <p className="mt-2 max-w-xl text-lg">
            With years of experience and a team of skilled professionals, we guarantee
            satisfaction in every project.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20 pt-14">
        <p className="mx-auto mb-10 max-w-2xl text-left text-lg font-semibold leading-relaxed">
          Blue Cellar LLC, specializes in offering high-quality engineered parts and essential
          services to the Dairy, Brewery, Industrial, Food and Beverage sectors. We are
          dedicated to delivering modern and effective solutions backed by stellar support
          and service.
        </p>

        <div className="grid gap-10 md:grid-cols-2">
          {sectors.map((sector) => (
            <div key={sector.title} className="shadow-xl">
              <Image
                src={sector.image}
                alt=""
                className="h-64 w-full object-cover sm:h-80"
                sizes="(min-width: 768px) 50vw, 100vw"
              />
              <h3 className="bg-ocean py-3 text-center text-3xl font-bold text-white">
                {sector.title}
              </h3>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
