"use client";

import { useRef, useEffect, useState } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { motion } from "framer-motion";

const TOTAL_FRAMES = 145;
const SCROLL_MULTIPLIER = 8;

const scrollTexts = [
  { start: 0, end: 0.25, text: "Mramor. Světlo. Praha." },
  { start: 0.25, end: 0.5, text: "Každý detail je záměrný." },
  { start: 0.5, end: 0.75, text: "Váš nový domov čeká." },
];

export function ScrollAnimation() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { canvasRef, isLoaded, updateFrame } =
    useScrollAnimation(TOTAL_FRAMES);
  const [progress, setProgress] = useState(0);
  const [hasFrames, setHasFrames] = useState(true);

  useEffect(() => {
    // Check if frames exist
    const testImg = new Image();
    testImg.onerror = () => setHasFrames(false);
    testImg.src = "/frames/frame_0001.webp";
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const totalScroll = TOTAL_FRAMES * SCROLL_MULTIPLIER;
      const scrolled = -rect.top;
      const p = Math.max(0, Math.min(1, scrolled / totalScroll));

      setProgress(p);
      updateFrame(p);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [updateFrame]);

  if (!hasFrames) {
    // Fallback: show video instead of canvas frames
    return (
      <section ref={sectionRef} className="relative h-[300vh]">
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
          >
            <source src="/videos/celeste-kitchen.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 flex items-center justify-center">
            <ScrollText progress={progress} />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      style={{
        height: `${TOTAL_FRAMES * SCROLL_MULTIPLIER + (typeof window !== "undefined" ? window.innerHeight : 800)}px`,
      }}
      className="relative"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas
          ref={canvasRef}
          width={1280}
          height={720}
          className="w-full h-full object-cover"
        />
        {!isLoaded && (
          <div className="absolute inset-0 bg-cream flex items-center justify-center">
            <div className="w-8 h-8 border border-merlot/30 border-t-merlot rounded-full animate-spin" />
          </div>
        )}
        <div className="absolute inset-0 flex items-center justify-center">
          <ScrollText progress={progress} />
        </div>
      </div>
    </section>
  );
}

function ScrollText({ progress }: { progress: number }) {
  const currentText = scrollTexts.find(
    (t) => progress >= t.start && progress < t.end
  );
  const showCTA = progress >= 0.75;

  return (
    <div className="text-center px-6">
      {currentText && (
        <motion.p
          key={currentText.text}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="font-display italic text-warm-white text-3xl md:text-5xl lg:text-6xl drop-shadow-lg"
        >
          {currentText.text}
        </motion.p>
      )}
      {showCTA && (
        <motion.a
          href="/nemovitosti"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="btn-primary inline-block mt-8"
        >
          Prozkoumat nemovitosti
        </motion.a>
      )}
    </div>
  );
}
