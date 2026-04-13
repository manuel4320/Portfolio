"use client";

interface HeroProps {
  theme: "black" | "white";
  lang: "ES" | "EN";
}

export default function Hero({ theme, lang }: HeroProps) {
  const isDark = theme === "black";

  const text = {
    ES: {
      id: "#home",
      greeting: "¡HOLA MUNDO!",
      name: "SOY M4NU",
      desc: "Estudiante de Ingeniería aprendiendo sobre lenguajes backend como Node.js, Java, Python, C# y más",
      cta: "¿Quieres saber más? haz click en mi",
      cv: "CV",
    },
    EN: {
      id: "#home",
      greeting: "¡HELLO WORLD!",
      name: "IM M4NU",
      desc: "Engineer Student and learning about backend languages like Node.js, Java, Python, C# and other ones",
      cta: "Wanna know more? click my",
      cv: "CV",
    },
  };

  const t = text[lang];

  return (
    <section id="home" className="flex justify-center py-12 px-4">
      <div
        className={`relative border-2 p-6 max-w-sm w-full ${
          isDark
            ? "border-cyan/40 bg-navyLight/60 box-glow-cyan"
            : "border-navyLight/40 bg-white/60 shadow-lg"
        }`}
      >
        {/* Corner decorations */}
        <span className={`absolute top-2 left-2 text-xs ${isDark ? "text-cyan" : "text-navyLight"}`}>■</span>
        <span className={`absolute top-2 right-2 text-xs ${isDark ? "text-cyan" : "text-navyLight"}`}>■</span>
        <span className={`absolute bottom-2 left-2 text-xs ${isDark ? "text-cyan" : "text-navyLight"}`}>■</span>
        <span className={`absolute bottom-2 right-2 text-xs ${isDark ? "text-cyan" : "text-navyLight"}`}>■</span>

        {/* Header text */}
        <div className="mb-4 text-center">
          <p className={`font-pixel text-xs mb-1 ${isDark ? "text-yellow glow-yellow" : "text-navyLight"}`}>
            {t.greeting}
          </p>
          <p className={`font-pixel text-sm ${isDark ? "text-cyan glow-cyan" : "text-navyLight"}`}>
            {t.name}
          </p>
        </div>

        {/* Photo placeholder */}
        <div
          className={`w-full aspect-square max-w-[200px] mx-auto mb-4 border-2 flex items-center justify-center ${
            isDark
              ? "border-cyan/30 bg-navy/80"
              : "border-navyLight/20 bg-gray-100"
          }`}
        >
          <img
            src="https://litter.catbox.moe/cltn8wv3yy6i4z4z.png"
             alt="M4NU's photo"
             className="w-full h-full object-cover rounded-[50%]"
        />
        </div>

        {/* Description box */}
        <div
          className={`border p-3 text-sm font-mono leading-relaxed ${
            isDark
              ? "border-cyan/20 bg-navy/60 text-gray"
              : "border-navyLight/20 bg-gray-50 text-navyLight/70"
          }`}
        >
          <p>{t.desc}</p>
          <p className="mt-2">
            {t.cta}{" "}
            <a
              href="https://web-hostinger.s3.us-east-1.amazonaws.com/CV_MVR.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className={`underline underline-offset-2 ${
                isDark ? "text-cyan glow-cyan" : "text-blue-600"
              }`}
            >
              {t.cv}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
