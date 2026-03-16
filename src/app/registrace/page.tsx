"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

const interestTypes = [
  "Koupě",
  "Pronájem",
  "Investice",
  "Jen inspirace",
];

export default function RegistracePage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    interestType: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: connect to NextAuth / API
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-10">
          <h1 className="font-display italic text-charcoal text-3xl md:text-4xl mb-2">
            Registrace
          </h1>
          <p className="text-stone text-sm">
            Získejte přístup k First Look, eventům a prioritním prohlídkám.
          </p>
        </div>

        {submitted ? (
          <div className="text-center">
            <p className="font-display italic text-merlot text-xl mb-4">
              Registrace úspěšná.
            </p>
            <p className="text-stone text-sm">
              Zkontrolujte svůj email pro potvrzení.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <input
              type="text"
              placeholder="Jméno"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full bg-transparent border border-champagne px-5 py-3.5 text-sm placeholder:text-stone/50 focus:outline-none focus:border-merlot transition-colors"
            />
            <input
              type="email"
              placeholder="Email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full bg-transparent border border-champagne px-5 py-3.5 text-sm placeholder:text-stone/50 focus:outline-none focus:border-merlot transition-colors"
            />
            <input
              type="password"
              placeholder="Heslo"
              required
              minLength={8}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="w-full bg-transparent border border-champagne px-5 py-3.5 text-sm placeholder:text-stone/50 focus:outline-none focus:border-merlot transition-colors"
            />
            <input
              type="tel"
              placeholder="Telefon (volitelné)"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full bg-transparent border border-champagne px-5 py-3.5 text-sm placeholder:text-stone/50 focus:outline-none focus:border-merlot transition-colors"
            />

            <div>
              <p className="label-caps text-[10px] text-charcoal mb-2">
                Zájem o (volitelné)
              </p>
              <div className="flex flex-wrap gap-2">
                {interestTypes.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() =>
                      setForm({
                        ...form,
                        interestType: form.interestType === t ? "" : t,
                      })
                    }
                    className={`px-3 py-1.5 text-xs border transition-all duration-300 ${
                      form.interestType === t
                        ? "bg-merlot text-warm-white border-merlot"
                        : "bg-transparent text-stone border-champagne hover:border-stone"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <button type="submit" className="btn-primary w-full">
              Vytvořit účet
            </button>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-champagne" />
              </div>
              <div className="relative flex justify-center">
                <span className="bg-cream px-4 text-stone text-xs">nebo</span>
              </div>
            </div>

            <button
              type="button"
              className="w-full border border-champagne px-5 py-3.5 text-sm text-charcoal hover:border-stone transition-colors flex items-center justify-center gap-3"
            >
              <svg width="18" height="18" viewBox="0 0 24 24">
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
                  fill="#4285F4"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34A853"
                />
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  fill="#EA4335"
                />
              </svg>
              Přihlásit přes Google
            </button>

            <p className="text-center text-stone text-xs mt-4">
              Už máte účet?{" "}
              <Link
                href="/prihlaseni"
                className="text-merlot hover:text-merlot-dark transition-colors"
              >
                Přihlásit se
              </Link>
            </p>
          </form>
        )}
      </motion.div>
    </div>
  );
}
