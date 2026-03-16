"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

const districts = [
  "Vinohrady",
  "Malá Strana",
  "Dejvice",
  "Smíchov",
  "Nové Město",
  "Staré Město",
  "Žižkov",
  "Bubeneč",
];

const dispositions = ["1+kk", "2+kk", "3+kk", "4+kk", "5+kk", "Penthouse"];

interface FilterProps {
  onFilterChange: (filters: {
    type: string | null;
    district: string[];
    disposition: string[];
  }) => void;
}

export function Filter({ onFilterChange }: FilterProps) {
  const [type, setType] = useState<string | null>(null);
  const [selectedDistricts, setSelectedDistricts] = useState<string[]>([]);
  const [selectedDispositions, setSelectedDispositions] = useState<string[]>(
    []
  );

  const updateFilters = (
    newType: string | null,
    newDistricts: string[],
    newDispositions: string[]
  ) => {
    onFilterChange({
      type: newType,
      district: newDistricts,
      disposition: newDispositions,
    });
  };

  const toggleType = (t: string) => {
    const newType = type === t ? null : t;
    setType(newType);
    updateFilters(newType, selectedDistricts, selectedDispositions);
  };

  const toggleDistrict = (d: string) => {
    const newDistricts = selectedDistricts.includes(d)
      ? selectedDistricts.filter((x) => x !== d)
      : [...selectedDistricts, d];
    setSelectedDistricts(newDistricts);
    updateFilters(type, newDistricts, selectedDispositions);
  };

  const toggleDisposition = (d: string) => {
    const newDispositions = selectedDispositions.includes(d)
      ? selectedDispositions.filter((x) => x !== d)
      : [...selectedDispositions, d];
    setSelectedDispositions(newDispositions);
    updateFilters(type, selectedDistricts, newDispositions);
  };

  return (
    <div className="space-y-6">
      {/* Type toggle */}
      <div>
        <p className="label-caps text-charcoal text-[10px] mb-3">
          Typ transakce
        </p>
        <div className="flex gap-2">
          {["prodej", "pronajem"].map((t) => (
            <button
              key={t}
              onClick={() => toggleType(t)}
              className={cn(
                "px-4 py-2 text-sm border transition-all duration-300",
                type === t
                  ? "bg-merlot text-warm-white border-merlot"
                  : "bg-transparent text-charcoal border-champagne hover:border-merlot"
              )}
            >
              {t === "prodej" ? "Prodej" : "Pronájem"}
            </button>
          ))}
        </div>
      </div>

      {/* Districts */}
      <div>
        <p className="label-caps text-charcoal text-[10px] mb-3">Lokalita</p>
        <div className="flex flex-wrap gap-2">
          {districts.map((d) => (
            <button
              key={d}
              onClick={() => toggleDistrict(d)}
              className={cn(
                "px-3 py-1.5 text-xs border transition-all duration-300",
                selectedDistricts.includes(d)
                  ? "bg-merlot text-warm-white border-merlot"
                  : "bg-transparent text-stone border-champagne hover:border-stone"
              )}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      {/* Dispositions */}
      <div>
        <p className="label-caps text-charcoal text-[10px] mb-3">Dispozice</p>
        <div className="flex flex-wrap gap-2">
          {dispositions.map((d) => (
            <button
              key={d}
              onClick={() => toggleDisposition(d)}
              className={cn(
                "px-3 py-1.5 text-xs border transition-all duration-300",
                selectedDispositions.includes(d)
                  ? "bg-merlot text-warm-white border-merlot"
                  : "bg-transparent text-stone border-champagne hover:border-stone"
              )}
            >
              {d}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
