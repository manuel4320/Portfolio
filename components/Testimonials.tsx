"use client";

interface TestimonialsProps {
  theme: "black" | "white";
  lang: "ES" | "EN";
}

const testimonials = [
  {
    name: "Mariela Realpe",
    emoji: "👩🏽",
    en: "Excellent engineer, he carries out interesting projects and is always looking to learn new technologies to improve his skills.",
    es: "Excelente ingeniero, realiza proyectos interesantes y siempre busca aprender nuevas tecnologías para mejorar sus habilidades.",
  },
  {
    name: "Servio Tulio",
    emoji: "👨🏻",
    en: "He helped me with a specific, non-standard requirement and demonstrated professionalism, good communication, and the ability to find practical solutions.",
    es: "Me ayudó con un requerimiento específico y no estándar, demostrando profesionalismo, buena comunicación y capacidad para encontrar soluciones prácticas.",
  },
  {
    name: "David Alejandro",
    emoji: "👦🏽",
    en: "As a customer, I can say that they provided exceptional support on an unusual project, quickly understanding what I needed and offering a functional and well thought out solution.",
    es: "Como cliente, puedo decir que brindó soporte excepcional en un proyecto inusual, entendiendo rápidamente lo que necesitaba y ofreciendo una solución funcional y bien pensada.",
  },
  {
    name: "Juan Felipe",
    emoji: "👨🏽",
    en: "I had the opportunity to work with him on an unusual request, and he exceeded my expectations, proposing clear alternatives and delivering efficient, high-quality work.",
    es: "Tuve la oportunidad de trabajar con él en una solicitud inusual, y superó mis expectativas, proponiendo alternativas claras y entregando trabajo eficiente y de alta calidad.",
  },
];

export default function Testimonials({ theme, lang }: TestimonialsProps) {
  const isDark = theme === "black";

  const text = {
    ES: { title: "<< TESTIMONIOS >>" },
    EN: { title: "<< Testimonials >>" },
  };

  return (
    <section className="py-8 px-4">
      <div className="max-w-5xl mx-auto">
        <div
          className={`border p-6 ${
            isDark
              ? "border-yellow/20 bg-navyLight/50"
              : "border-navyLight/25 bg-cream/50 shadow-sm"
          }`}
        >
          {/* Section title */}
          <div className="flex items-center gap-3 mb-6 justify-center">
            <h2
              className={`font-pixel text-xs tracking-widest ${
                isDark ? "text-yellow glow-yellow" : "text-navyLight"
              }`}
            >
              {text[lang].title}
            </h2>
          </div>

          {/* Testimonials grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className={`border p-4 ${
                  isDark
                    ? "border-yellow/15 bg-navy/50 hover:border-yellow/30 transition-colors"
                    : "border-navyLight/15 bg-white hover:border-navyLight/30 transition-colors shadow-sm"
                }`}
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xl">{t.emoji}</span>
                  <span
                    className={`font-pixel text-xs ${
                      isDark ? "text-yellow" : "text-navyLight"
                    }`}
                  >
                    {t.name}
                  </span>
                </div>
                <p
                  className={`text-xs font-mono leading-relaxed ${
                    isDark ? "text-gray" : "text-navyLight/70"
                  }`}
                >
                  {lang === "ES" ? t.es : t.en}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
