"use client";

import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import { useState } from "react";

export function CTASection() {
  const ref = useIntersectionObserver(0.1);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    // TODO: connect to API/Resend
    setSubmitted(true);
  };

  return (
    <section ref={ref} className="py-24 md:py-32 px-6 md:px-12 bg-charcoal">
      <div className="max-w-2xl mx-auto text-center">
        <div className="reveal">
          <h2 className="font-display italic text-warm-white text-3xl md:text-5xl mb-4">
            Buďte první.
          </h2>
          <p className="text-stone text-sm md:text-base leading-relaxed mb-10 max-w-lg mx-auto">
            Získejte přístup k First Look notifikacím, exkluzivním eventům a
            prioritním termínům prohlídek.
          </p>
        </div>

        <div className="reveal">
          {submitted ? (
            <p className="text-gold font-display italic text-xl">
              Děkujeme. Brzy se ozveme.
            </p>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Váš email"
                required
                className="flex-1 bg-transparent border border-stone/30 text-warm-white px-5 py-3.5 text-sm font-body font-light placeholder:text-stone/50 focus:outline-none focus:border-merlot transition-colors duration-300"
              />
              <button type="submit" className="btn-primary whitespace-nowrap">
                Registrovat
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
