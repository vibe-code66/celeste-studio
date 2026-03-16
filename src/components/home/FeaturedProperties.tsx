"use client";

import Image from "next/image";
import Link from "next/link";
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import { properties } from "@/lib/properties";
import { formatPrice } from "@/lib/utils";

export function FeaturedProperties() {
  const ref = useIntersectionObserver(0.1);
  const featured = properties.slice(0, 3);

  return (
    <section ref={ref} className="py-24 md:py-32 px-6 md:px-12 bg-cream">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 reveal">
          <p className="label-caps text-merlot mb-4">Vybrané nemovitosti</p>
          <h2 className="font-display italic text-charcoal text-3xl md:text-5xl">
            Aktuální nabídka
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featured.map((property) => (
            <Link
              key={property.id}
              href={`/nemovitosti/${property.slug}`}
              className="reveal group block"
            >
              <div className="relative aspect-[16/10] overflow-hidden mb-4">
                <Image
                  src={property.images[0]}
                  alt={property.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-[600ms] ease-out group-hover:scale-[1.04]"
                />
                <div className="absolute top-4 left-4">
                  <span className="label-caps bg-warm-white/90 backdrop-blur-sm text-charcoal px-3 py-1 text-[10px]">
                    {property.type === "prodej" ? "Prodej" : "Pronájem"}
                  </span>
                </div>
              </div>
              <div>
                <p className="label-caps text-merlot text-[10px] mb-1">
                  {property.district}
                </p>
                <h3 className="font-display text-charcoal text-lg md:text-xl mb-2 group-hover:text-merlot transition-colors duration-300">
                  {property.title}
                </h3>
                <div className="flex items-center gap-4 text-stone text-sm">
                  <span>{formatPrice(property.price, property.type)}</span>
                  <span className="w-[1px] h-3 bg-champagne" />
                  <span>{property.area} m²</span>
                  <span className="w-[1px] h-3 bg-champagne" />
                  <span>{property.disposition}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-16 reveal">
          <Link href="/nemovitosti" className="btn-primary inline-block">
            Zobrazit všechny nemovitosti
          </Link>
        </div>
      </div>
    </section>
  );
}
