"use client";

import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";

const features = [
  {
    title: "Kurátorský výběr",
    description:
      "Každá nemovitost projde pečlivým výběrem. Prezentujeme pouze ty, které splňují naše standardy kvality, lokace a designu.",
    icon: (
      <svg
        width="48"
        height="48"
        viewBox="0 0 48 48"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      >
        <circle cx="24" cy="24" r="20" />
        <path d="M16 24l5 5 11-11" />
      </svg>
    ),
  },
  {
    title: "Naprostá diskrétnost",
    description:
      "Vaše soukromí je naší prioritou. Anonymní prohlídky, diskrétní jednání a maximální ochrana osobních údajů.",
    icon: (
      <svg
        width="48"
        height="48"
        viewBox="0 0 48 48"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      >
        <rect x="8" y="20" width="32" height="22" rx="2" />
        <path d="M16 20v-6a8 8 0 0116 0v6" />
        <circle cx="24" cy="32" r="3" />
      </svg>
    ),
  },
  {
    title: "Umění & Design",
    description:
      "Propojujeme bydlení s uměním. Naši kurátoři vám pomohou vytvořit domov, který je odrazem vašeho vkusu a životního stylu.",
    icon: (
      <svg
        width="48"
        height="48"
        viewBox="0 0 48 48"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      >
        <path d="M6 42l14-14m0 0l6-16 16 6-16 16-6-6z" />
        <circle cx="38" cy="10" r="4" />
      </svg>
    ),
  },
];

export function Features() {
  const ref = useIntersectionObserver(0.1);

  return (
    <section ref={ref} className="py-24 md:py-32 px-6 md:px-12 bg-warm-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 reveal">
          <p className="label-caps text-merlot mb-4">Proč Céleste</p>
          <h2 className="font-display italic text-charcoal text-3xl md:text-5xl">
            Více než realitní kancelář
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="reveal text-center flex flex-col items-center"
            >
              <div className="text-merlot mb-6">{feature.icon}</div>
              <h3 className="font-display text-charcoal text-xl md:text-2xl mb-4">
                {feature.title}
              </h3>
              <p className="text-stone text-sm leading-relaxed max-w-xs">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
