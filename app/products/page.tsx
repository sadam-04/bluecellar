import type { Metadata } from "next";
import Image from "next/image";
import { basePath } from "@/app/_lib/site";
import { categories, pumpsAndValves, sanitaryBasics, type List } from "./data";

export const metadata: Metadata = {
  title: "Products | Blue Cellar LLC",
};

const sectionTitle = "mt-16 mb-8 text-center text-3xl font-bold text-ocean";

function ProductImage({ image, className = "h-32" }: { image: string; className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <Image src={`${basePath}/images/products/${image}`} alt="" fill sizes="300px" className="object-contain" />
    </div>
  );
}

function SpecList({ list }: { list: List }) {
  return (
    <div className="mb-4">
      <h4 className="mb-1 text-sm font-bold uppercase text-rust">{list.title}</h4>
      <ul className="list-disc pl-5 text-sm text-navy marker:text-rust">
        {list.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default function Products() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <h1 className="text-center text-5xl font-bold uppercase text-rust">Products</h1>

      <section>
        <h2 className={sectionTitle}>Sanitary Basics</h2>
        <p className="-mt-4 mb-8 text-center text-sm font-semibold text-rust">
          In Stock – 1″ to 3″ sizes for both weld and clamp fittings. European (DIN) sizes
          available also.
        </p>
        <div className="grid grid-cols-2 gap-8 md:grid-cols-3">
          {sanitaryBasics.map((item) => (
            <div key={item.name}>
              <h3 className="mb-2 text-center text-xl font-bold text-navy">{item.name}</h3>
              <ProductImage image={item.image} />
            </div>
          ))}
        </div>
      </section>

      {categories.map((category) => (
        <section key={category.title}>
          <h2 className={sectionTitle}>{category.title}</h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {category.columns.map((column) => (
              <div key={column.image}>
                <ProductImage image={column.image} className="mb-6 h-28" />
                {column.lists.map((list) => (
                  <SpecList key={list.title} list={list} />
                ))}
              </div>
            ))}
          </div>
        </section>
      ))}

      <section>
        <h2 className={sectionTitle}>Sanitary Valves and Pumps</h2>
        <div className="grid gap-12 md:grid-cols-2">
          {pumpsAndValves.map((product) => (
            <div key={product.title}>
              <h3 className="mb-4 text-center text-2xl font-bold text-navy">{product.title}</h3>
              <div className="mb-6 flex flex-wrap justify-center gap-4">
                {product.images.map(({ image, caption }) => (
                  <figure key={image} className="w-40">
                    <ProductImage image={image} className="h-40" />
                    {caption && (
                      <figcaption className="text-center text-xs font-bold text-navy">{caption}</figcaption>
                    )}
                  </figure>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-x-6">
                {product.specs.map((list) => (
                  <SpecList key={list.title} list={list} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
