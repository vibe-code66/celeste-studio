import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-cream border-t border-champagne py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Logo */}
        <div>
          <Link href="/" className="inline-block">
            <span className="font-display italic text-merlot text-2xl">
              Céleste
            </span>
            <span className="font-body font-light text-xs ml-1 text-stone">
              studio
            </span>
          </Link>
          <p className="mt-3 text-stone text-sm font-light leading-relaxed max-w-xs">
            Curated Residences & Design. Luxusní pražské rezidence propojené s
            uměním a designem.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <h4 className="label-caps text-charcoal mb-4">Navigace</h4>
          <div className="flex flex-col gap-2">
            <Link
              href="/nemovitosti"
              className="text-stone hover:text-merlot text-sm transition-colors duration-300"
            >
              Nemovitosti
            </Link>
            <Link
              href="/registrace"
              className="text-stone hover:text-merlot text-sm transition-colors duration-300"
            >
              Členství
            </Link>
            <Link
              href="/prihlaseni"
              className="text-stone hover:text-merlot text-sm transition-colors duration-300"
            >
              Přihlášení
            </Link>
          </div>
        </div>

        {/* Contact */}
        <div>
          <h4 className="label-caps text-charcoal mb-4">Kontakt</h4>
          <div className="flex flex-col gap-2 text-stone text-sm">
            <span>info@celeste-studio.cz</span>
            <span>+420 777 000 000</span>
            <span>Praha, Česká republika</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-champagne flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-stone text-xs">
          &copy; {new Date().getFullYear()} Céleste Studio. Všechna práva
          vyhrazena.
        </p>
        <div className="flex gap-6">
          <Link
            href="/gdpr"
            className="text-stone hover:text-merlot text-xs transition-colors duration-300"
          >
            Ochrana osobních údajů
          </Link>
          <Link
            href="/cookies"
            className="text-stone hover:text-merlot text-xs transition-colors duration-300"
          >
            Cookies
          </Link>
        </div>
      </div>
    </footer>
  );
}
