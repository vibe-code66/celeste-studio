import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CustomCursor } from "@/components/layout/CustomCursor";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Céleste Studio — Curated Residences & Design",
    template: "%s | Céleste Studio",
  },
  description:
    "Luxusní pražská realitní platforma. Kurátorský výběr rezidencí propojený s uměním, designem a exkluzivním životním stylem.",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://celeste-studio.vercel.app"
  ),
  openGraph: {
    type: "website",
    locale: "cs_CZ",
    siteName: "Céleste Studio",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="cs" className={`${cormorant.variable} ${jost.variable}`}>
      <body className="bg-cream text-charcoal font-body antialiased">
        <CustomCursor />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
