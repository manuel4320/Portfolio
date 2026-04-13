"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Testimonials from "@/components/Testimonials";
import Academic from "@/components/Academic";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  const [theme, setTheme] = useState<"black" | "white">("black");
  const [lang, setLang] = useState<"ES" | "EN">("EN");

  const isDark = theme === "black";

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        isDark ? "bg-navy text-gray" : "bg-cream text-navyLight"
      }`}
    >
      <Navbar
        theme={theme}
        onThemeChange={setTheme}
        lang={lang}
        onLangChange={setLang}
      />

      <main>
        <Hero theme={theme} lang={lang} />
        <About theme={theme} lang={lang} />
        <Projects theme={theme} lang={lang} />
        <Testimonials theme={theme} lang={lang} />
        <Academic theme={theme} lang={lang} />
        <Contact theme={theme} lang={lang} />
      </main>

      <Footer theme={theme} lang={lang} />
    </div>
  );
}
