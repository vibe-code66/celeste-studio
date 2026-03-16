"use client";

import Image from "next/image";
import Link from "next/link";
import { PropertyType } from "@/types";
import { formatPrice } from "@/lib/utils";

export function PropertyCard({ property }: { property: PropertyType }) {
  return (
    <Link
      href={`/nemovitosti/${property.slug}`}
      className="group block reveal"
    >
      <div className="relative aspect-[16/10] overflow-hidden mb-4">
        <Image
          src={property.images[0]}
          alt={property.title}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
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
          {property.district} &middot; {property.address}
        </p>
        <h3 className="font-display text-charcoal text-lg md:text-xl mb-2 group-hover:text-merlot transition-colors duration-300">
          {property.title}
        </h3>
        <div className="flex flex-wrap items-center gap-3 text-stone text-sm">
          <span className="font-body">
            {formatPrice(property.price, property.type)}
          </span>
          <span className="w-[1px] h-3 bg-champagne" />
          <span>{property.area} m²</span>
          <span className="w-[1px] h-3 bg-champagne" />
          <span>{property.disposition}</span>
        </div>
      </div>
    </Link>
  );
}
