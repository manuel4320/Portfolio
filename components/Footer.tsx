"use client";

interface FooterProps {
  theme: "black" | "white";
  lang: "ES" | "EN";
}

export default function Footer({ theme, lang }: FooterProps) {
  const isDark = theme === "black";

  const text = {
    ES: {
      made: "© 2026 M4nu | Hecho con <3 y vibras retro",
      resolution: "MEJOR VISTO EN RESOLUCIÓN 1024x768",
    },
    EN: {
      made: "© 2026 M4nu | Made with <3 and retro vibes",
      resolution: "BEST VIEWED IN 1024x768 RESOLUTION",
    },
  };

  const t = text[lang];

  return (
    <footer
      className={`border-t py-6 px-4 text-center ${
        isDark
          ? "border-cyan/20 bg-navy/80"
          : "border-navyLight/20 bg-navyLight text-cream"
      }`}
    >
      <p className={`font-pixel text-xs mb-2 ${isDark ? "text-gray" : "text-cream/80"}`}>
        {t.made}
      </p>
      <div className="flex items-center justify-center gap-2">
        <span className="text-cyan">■</span>
        <p className={`font-pixel text-xs ${isDark ? "text-gray/60" : "text-cream/50"}`}>
          {t.resolution}
        </p>
        <span className="text-cyan">■</span>
      </div>
    </footer>
  );
}