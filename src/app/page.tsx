"use client";

import { Hero } from "@/components/home/Hero";
import { ScrollAnimation } from "@/components/home/ScrollAnimation";
import { Features } from "@/components/home/Features";
import { FeaturedProperties } from "@/components/home/FeaturedProperties";
import { CTASection } from "@/components/home/CTASection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ScrollAnimation />
      <Features />
      <FeaturedProperties />
      <CTASection />
    </>
  );
}
