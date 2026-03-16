"use client";

import { useParams } from "next/navigation";
import { properties } from "@/lib/properties";
import { formatPrice } from "@/lib/utils";
import { Gallery } from "@/components/property/Gallery";
import { motion } from "framer-motion";
import { useState } from "react";
import Link from "next/link";

const addOnCategories = [
  "Nábytek na míru",
  "Umělecká díla",
  "Osvětlení",
  "Rekonstrukce",
];

export default function PropertyDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const property = properties.find((p) => p.slug === slug);

  const [reservationForm, setReservationForm] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
  });

  const [inquiryForm, setInquiryForm] = useState({
    category: addOnCategories[0],
    name: "",
    email: "",
    message: "",
  });

  const [reservationSent, setReservationSent] = useState(false);
  const [inquirySent, setInquirySent] = useState(false);

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-display italic text-charcoal text-3xl mb-4">
            Nemovitost nenalezena
          </h1>
          <Link href="/nemovitosti" className="btn-primary inline-block">
            Zpět na katalog
          </Link>
        </div>
      </div>
    );
  }

  const handleReservation = async (e: React.FormEvent) => {
    e.preventDefault();
    setReservationSent(true);
  };

  const handleInquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    setInquirySent(true);
  };

  return (
    <div className="min-h-screen">
      {/* Hero - fullscreen first image */}
      <div className="relative h-screen">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${property.images[0]})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-transparent" />
        <div className="absolute bottom-12 left-6 md:left-12 z-10">
          <p className="label-caps text-warm-white/70 mb-2">
            {property.district}
          </p>
          <h1 className="font-display italic text-warm-white text-3xl md:text-5xl mb-3">
            {property.title}
          </h1>
          <p className="text-warm-white/80 text-lg font-body">
            {formatPrice(property.price, property.type)}
          </p>
        </div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="absolute bottom-6 right-6 md:right-12 flex flex-col items-center"
        >
          <span className="label-caps text-warm-white/40 text-[10px] mb-2">
            Scroll
          </span>
          <div className="w-[1px] h-6 bg-warm-white/30" />
        </motion.div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24">
        {/* Gallery */}
        <section className="mb-16">
          <Gallery images={property.images} title={property.title} />
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-16">
          <div>
            {/* Description */}
            <section className="mb-16">
              <h2 className="font-display italic text-charcoal text-2xl md:text-3xl mb-6">
                O nemovitosti
              </h2>
              <p className="text-stone leading-relaxed">{property.description}</p>
            </section>

            {/* Specs grid */}
            <section className="mb-16">
              <h2 className="font-display italic text-charcoal text-2xl md:text-3xl mb-6">
                Technické specifikace
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                <SpecItem label="Plocha" value={`${property.area} m²`} />
                <SpecItem label="Dispozice" value={property.disposition} />
                <SpecItem
                  label="Podlaží"
                  value={
                    property.specs?.podlazi ?? (property.floor?.toString() || "—")
                  }
                />
                <SpecItem
                  label="Výtah"
                  value={property.specs?.vytah ?? "—"}
                />
                <SpecItem
                  label="Parkování"
                  value={property.specs?.parkovani ?? "—"}
                />
                <SpecItem
                  label="Energetická třída"
                  value={property.specs?.energetickaTrida ?? "—"}
                />
                <SpecItem
                  label="Rok výstavby"
                  value={property.specs?.rokVystavby ?? "—"}
                />
                <SpecItem
                  label="Stav"
                  value={property.specs?.stav ?? "—"}
                />
                <SpecItem
                  label="Orientace"
                  value={property.specs?.orientace ?? "—"}
                />
              </div>
            </section>

            {/* Video section */}
            {property.videoUrl && (
              <section className="mb-16">
                <h2 className="font-display italic text-charcoal text-2xl md:text-3xl mb-6">
                  Video prohlídka
                </h2>
                <video
                  controls
                  muted
                  playsInline
                  className="w-full aspect-video bg-charcoal"
                >
                  <source src={property.videoUrl} type="video/mp4" />
                </video>
              </section>
            )}

            {/* Add-ons / Curated Design */}
            <section className="mb-16">
              <h2 className="font-display italic text-charcoal text-2xl md:text-3xl mb-2">
                Dotvoříme váš domov
              </h2>
              <p className="text-stone text-sm mb-8">
                Naši kurátoři vám pomohou s výběrem nábytku, umění a designu.
              </p>

              {inquirySent ? (
                <p className="text-merlot font-display italic text-xl">
                  Děkujeme za poptávku. Ozveme se vám.
                </p>
              ) : (
                <form onSubmit={handleInquiry} className="space-y-4 max-w-lg">
                  <div>
                    <label className="label-caps text-[10px] text-charcoal block mb-1">
                      Kategorie
                    </label>
                    <select
                      value={inquiryForm.category}
                      onChange={(e) =>
                        setInquiryForm({
                          ...inquiryForm,
                          category: e.target.value,
                        })
                      }
                      className="w-full bg-transparent border border-champagne px-4 py-3 text-sm text-charcoal focus:outline-none focus:border-merlot transition-colors"
                    >
                      {addOnCategories.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <input
                    type="text"
                    placeholder="Jméno"
                    required
                    value={inquiryForm.name}
                    onChange={(e) =>
                      setInquiryForm({ ...inquiryForm, name: e.target.value })
                    }
                    className="w-full bg-transparent border border-champagne px-4 py-3 text-sm placeholder:text-stone/50 focus:outline-none focus:border-merlot transition-colors"
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    required
                    value={inquiryForm.email}
                    onChange={(e) =>
                      setInquiryForm({ ...inquiryForm, email: e.target.value })
                    }
                    className="w-full bg-transparent border border-champagne px-4 py-3 text-sm placeholder:text-stone/50 focus:outline-none focus:border-merlot transition-colors"
                  />
                  <textarea
                    placeholder="Vaše představa..."
                    rows={4}
                    value={inquiryForm.message}
                    onChange={(e) =>
                      setInquiryForm({
                        ...inquiryForm,
                        message: e.target.value,
                      })
                    }
                    className="w-full bg-transparent border border-champagne px-4 py-3 text-sm placeholder:text-stone/50 focus:outline-none focus:border-merlot transition-colors resize-none"
                  />
                  <button type="submit" className="btn-primary">
                    Odeslat poptávku
                  </button>
                </form>
              )}
            </section>
          </div>

          {/* Sidebar - Reservation */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="bg-warm-white p-8 border border-champagne">
              <h3 className="font-display italic text-charcoal text-xl mb-2">
                Rezervace prohlídky
              </h3>
              <p className="text-stone text-sm mb-6">
                Vyberte si preferovaný termín.
              </p>

              {reservationSent ? (
                <p className="text-merlot font-display italic">
                  Rezervace odeslána. Potvrdíme emailem.
                </p>
              ) : (
                <form onSubmit={handleReservation} className="space-y-4">
                  <input
                    type="text"
                    placeholder="Jméno"
                    required
                    value={reservationForm.name}
                    onChange={(e) =>
                      setReservationForm({
                        ...reservationForm,
                        name: e.target.value,
                      })
                    }
                    className="w-full bg-transparent border border-champagne px-4 py-3 text-sm placeholder:text-stone/50 focus:outline-none focus:border-merlot transition-colors"
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    required
                    value={reservationForm.email}
                    onChange={(e) =>
                      setReservationForm({
                        ...reservationForm,
                        email: e.target.value,
                      })
                    }
                    className="w-full bg-transparent border border-champagne px-4 py-3 text-sm placeholder:text-stone/50 focus:outline-none focus:border-merlot transition-colors"
                  />
                  <input
                    type="tel"
                    placeholder="Telefon (volitelné)"
                    value={reservationForm.phone}
                    onChange={(e) =>
                      setReservationForm({
                        ...reservationForm,
                        phone: e.target.value,
                      })
                    }
                    className="w-full bg-transparent border border-champagne px-4 py-3 text-sm placeholder:text-stone/50 focus:outline-none focus:border-merlot transition-colors"
                  />
                  <input
                    type="datetime-local"
                    required
                    value={reservationForm.date}
                    onChange={(e) =>
                      setReservationForm({
                        ...reservationForm,
                        date: e.target.value,
                      })
                    }
                    className="w-full bg-transparent border border-champagne px-4 py-3 text-sm text-charcoal focus:outline-none focus:border-merlot transition-colors"
                  />
                  <button type="submit" className="btn-primary w-full">
                    Rezervovat prohlídku
                  </button>
                </form>
              )}
            </div>

            {/* Quick stats */}
            <div className="mt-6 bg-warm-white p-6 border border-champagne">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="label-caps text-[10px] text-stone mb-1">
                    Cena
                  </p>
                  <p className="font-display text-charcoal text-lg">
                    {formatPrice(property.price, property.type)}
                  </p>
                </div>
                <div>
                  <p className="label-caps text-[10px] text-stone mb-1">
                    Plocha
                  </p>
                  <p className="font-display text-charcoal text-lg">
                    {property.area} m²
                  </p>
                </div>
                <div>
                  <p className="label-caps text-[10px] text-stone mb-1">
                    Dispozice
                  </p>
                  <p className="font-display text-charcoal text-lg">
                    {property.disposition}
                  </p>
                </div>
                <div>
                  <p className="label-caps text-[10px] text-stone mb-1">
                    Čtvrť
                  </p>
                  <p className="font-display text-charcoal text-lg">
                    {property.district}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SpecItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-b border-champagne pb-3">
      <p className="label-caps text-[10px] text-stone mb-1">{label}</p>
      <p className="text-charcoal text-sm">{value}</p>
    </div>
  );
}
