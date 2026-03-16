"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { PropertyCard } from "@/components/property/PropertyCard";
import { Filter } from "@/components/property/Filter";
import { properties } from "@/lib/properties";

export default function NemovitostiPage() {
  const [filters, setFilters] = useState<{
    type: string | null;
    district: string[];
    disposition: string[];
  }>({ type: null, district: [], disposition: [] });

  const filtered = useMemo(() => {
    return properties.filter((p) => {
      if (filters.type && p.type !== filters.type) return false;
      if (
        filters.district.length > 0 &&
        !filters.district.includes(p.district)
      )
        return false;
      if (
        filters.disposition.length > 0 &&
        !filters.disposition.includes(p.disposition)
      )
        return false;
      return true;
    });
  }, [filters]);

  return (
    <div className="min-h-screen pt-28 pb-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <p className="label-caps text-merlot mb-3">Katalog</p>
          <h1 className="font-display italic text-charcoal text-3xl md:text-5xl">
            Nemovitosti
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-12">
          {/* Sticky sidebar filter */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Filter onFilterChange={setFilters} />
          </div>

          {/* Grid */}
          <div>
            {filtered.length === 0 ? (
              <div className="text-center py-24">
                <p className="font-display italic text-stone text-xl">
                  Žádné nemovitosti neodpovídají vašemu výběru.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {filtered.map((property, i) => (
                  <motion.div
                    key={property.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: i * 0.1,
                      duration: 0.6,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    <PropertyCard property={property} />
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
