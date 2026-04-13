"use client";
import { useState } from "react";

interface NavbarProps {
  theme: "black" | "white";
  onThemeChange: (theme: "black" | "white") => void;
  lang: "ES" | "EN";
  onLangChange: (lang: "ES" | "EN") => void;
}

export default function Navbar({ theme, onThemeChange, lang, onLangChange }: NavbarProps) {
  const isDark = theme === "black";

  const navLinks = {
    ES: {
      home: "Inicio",
      about: "Sobre mí",
      projects: "Proyectos",
      academic: "Exp. Académica",
      contact: "Contacto",
    },
    EN: {
      home: "Home",
      about: "About",
      projects: "Projects",
      academic: "Academic Exp.",
      contact: "Contact",
    },
  };

  const themeLabels = {
    ES: { black: "Negro", white: "Blanco" },
    EN: { black: "Black", white: "Wite" },
  };



  const t = navLinks[lang];
  const tTheme = themeLabels[lang];

  return (
    <nav
      className={`sticky top-0 z-50 border-b ${
        isDark
          ? "bg-navy/95 border-cyan/20"
          : "bg-cream/95 border-navyLight/20"
      } backdrop-blur-sm`}
    >
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between gap-4 flex-wrap">
        {/* Lang switcher */}
        <div className="flex items-center gap-1">
          {(["ES", "EN"] as const).map((l) => (
            <button
              key={l}
              onClick={() => onLangChange(l)}
              className={`px-2 py-1 text-xs font-pixel border transition-all ${
                lang === l
                  ? isDark
                    ? "border-cyan text-cyan bg-cyan/10 glow-cyan"
                    : "border-navyLight text-navyLight bg-navyLight/10"
                  : isDark
                  ? "border-gray/40 text-gray hover:border-cyan hover:text-cyan"
                  : "border-gray/40 text-gray hover:border-navyLight"
              }`}
            >
              {l}
            </button>
          ))}
        </div>

        {/* Logo */}
        <span
          className={`font-pixel text-xs tracking-widest ${
            isDark ? "text-cyan glow-cyan" : "text-navyLight"
          }`}
        >
          M4NU – PORTFOLIO
        </span>

        {/* Nav links */}
        <div className="flex items-center gap-4 flex-wrap">
          {[
            { href: "#home", label: t.home },
            { href: "#about", label: t.about },
            { href: "#projects", label: t.projects },
            { href: "#academic", label: t.academic },
            { href: "#contact", label: t.contact },
          ].map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className={`text-sm font-mono tracking-wider transition-colors ${
                isDark
                  ? "text-gray hover:text-cyan"
                  : "text-navyLight/60 hover:text-navyLight"
              }`}
            >
              {label.toUpperCase()}
            </a>
          ))}
        </div>

        {/* Social icons */}
        <div className="flex items-center gap-2">
          <a
            href="https://github.com/manuel4320"
            target="_blank"
            rel="noopener noreferrer"
            className={`w-8 h-8 flex items-center justify-center border rounded-full text-xs transition-all ${
              isDark
                ? "border-cyan/30 text-cyan hover:bg-cyan/10"
                : "border-navyLight/30 text-navyLight hover:bg-navyLight/10"
            }`}
            title="GitHub"
          >
            <img src="https://upload.wikimedia.org/wikipedia/commons/9/91/Octicons-mark-github.svg" />
          </a>
          <a
            href="https://linkedin.com/in/manuel-viveros-realpe-510105402"
            target="_blank"
            rel="noopener noreferrer"
            className={`w-8 h-8 flex items-center justify-center border rounded-full text-xs transition-all ${
              isDark
                ? "border-pink/30 text-pink hover:bg-pink/10"
                : "border-navyLight/30 text-navyLight hover:bg-navyLight/10"
            }`}
            title="LinkedIn"
          >
            <img src="https://upload.wikimedia.org/wikipedia/commons/8/81/LinkedIn_icon.svg" />
          </a>
          <a
            href="mailto:manuelviverosrealpe@gmail.com"
            className={`w-8 h-8 flex items-center justify-center border rounded-full text-xs transition-all ${
              isDark
                ? "border-yellow/30 text-yellow hover:bg-yellow/10"
                : "border-navyLight/30 text-navyLight hover:bg-navyLight/10"
            }`}
            title="Email"
          >
            <img src="https://upload.wikimedia.org/wikipedia/commons/c/cc/Microsoft_Outlook_Icon_%282025%E2%80%93present%29.svg" />
          </a>
        </div>

        {/* Theme toggle */}
        <div className="flex items-center gap-1">
          {(["black", "white"] as const).map((t) => (
            <button
              key={t}
              onClick={() => onThemeChange(t)}
              className={`px-3 py-1 text-xs font-mono border transition-all capitalize ${
                theme === t
                  ? t === "black"
                    ? "bg-navyLight border-cyan text-cyan"
                    : "bg-gray-200 border-navyLight text-navyLight"
                  : isDark
                  ? "border-gray/30 text-gray hover:border-cyan"
                  : "border-gray/30 text-gray hover:border-navyLight"
              }`}
            >
              {t === "black" ? tTheme.black : tTheme.white}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}