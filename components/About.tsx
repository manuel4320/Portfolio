"use client";

interface AboutProps {
  theme: "black" | "white";
  lang: "ES" | "EN";
}

const interests = [
  { icon: "🚶", key: "walking", en: "Walking: I like to walk to think when I can't solve a problem", es: "Caminar: Me gusta caminar para pensar cuando no puedo resolver un problema" },
  { icon: "🎵", key: "music", en: "Music: It's chill to hear something when you're coding", es: "Música: Es relajante escuchar algo mientras programas" },
  { icon: "🍳", key: "cooking", en: "Cooking: To increase creativity on making something new", es: "Cocinar: Para aumentar la creatividad haciendo algo nuevo" },
  { icon: "🎮", key: "gaming", en: "VideoGames: To throw all stress on playing cool games", es: "Videojuegos: Para descargar todo el estrés jugando" },
];

export default function About({ theme, lang }: AboutProps) {
  const isDark = theme === "black";

  const text = {
    ES: {
      title: "SOBRE MÍ",
      bio: "Estudiante de ingeniería interesado en el desarrollo backend, con conocimientos básicos de APIs, bases de datos y control de versiones con Git.",
      opportunity: "Busco una oportunidad para ganar experiencia práctica y contribuir a proyectos reales.",
      interestsLabel: "Mis intereses: Backend, Devops",
      otherLabel: "Otros intereses:",
    },
    EN: {
      title: "ABOUT ME",
      bio: "Engineering student interested in backend development, with basic knowledge of APIs, databases, and version control with Git.",
      opportunity: "I am looking for an opportunity to gain practical experience and contribute to real-world projects.",
      interestsLabel: "My interests: Backend, Devops",
      otherLabel: "Another interests:",
    },
  };

  const t = text[lang];

  return (
    <section id="about" className="py-8 px-4">
      <div className="max-w-5xl mx-auto">
        <div
          className={`border p-6 ${
            isDark
              ? "border-cyan/25 bg-navyLight/50"
              : "border-navyLight/25 bg-white/50 shadow-sm"
          }`}
        >
          {/* Section title */}
          <div className="flex items-center gap-3 mb-6 justify-center">
            <span className={isDark ? "text-cyan" : "text-navyLight"}>■</span>
            <h2 className={`font-pixel text-xs tracking-widest ${isDark ? "text-cyan glow-cyan" : "text-navyLight"}`}>
              {t.title}
            </h2>
            <span className={isDark ? "text-cyan" : "text-navyLight"}>👤</span>
            <span className={isDark ? "text-yellow" : "text-navyLight"}>📖</span>
          </div>

          {/* Bio */}
          <div
            className={`border p-4 mb-4 font-mono text-sm leading-relaxed ${
              isDark
                ? "border-cyan/15 bg-navy/40 text-gray"
                : "border-navyLight/15 bg-gray-50 text-navyLight/80"
            }`}
          >
            <p>{t.bio}</p>
            <br />
            <p>{t.opportunity}</p>
          </div>

          {/* Interests tag */}
          <div
            className={`border px-4 py-2 mb-4 text-sm font-mono inline-block w-full ${
              isDark
                ? "border-cyan/30 bg-cyan/5 text-cyan"
                : "border-navyLight/30 bg-navyLight/5 text-navyLight"
            }`}
          >
            {t.interestsLabel}
          </div>

          {/* Other interests grid */}
          <p className={`text-xs font-mono mb-3 ${isDark ? "text-gray" : "text-navyLight/50"}`}>
            {t.otherLabel}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {interests.map((item) => (
              <div
                key={item.key}
                className={`flex items-start gap-2 p-2 border text-xs font-mono leading-relaxed ${
                  isDark
                    ? "border-cyan/10 bg-navy/30 text-gray hover:border-cyan/30 hover:text-cyan transition-colors"
                    : "border-navyLight/10 bg-gray-50 text-navyLight/70 hover:border-navyLight/30 transition-colors"
                }`}
              >
                <span className="text-base flex-shrink-0">{item.icon}</span>
                <span>{lang === "ES" ? item.es : item.en}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
