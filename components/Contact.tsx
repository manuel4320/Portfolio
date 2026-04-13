"use client";

interface ContactProps {
  theme: "black" | "white";
  lang: "ES" | "EN";
}

export default function Contact({ theme, lang }: ContactProps) {
  const isDark = theme === "black";

  const text = {
    ES: { title: "[ CONTACTO ]" },
    EN: { title: "[ CONTACT ]" },
  };

  return (
    <section id="contact" className="py-8 px-4">
      <div className="max-w-5xl mx-auto">
        <div
          className={`border p-6 ${
            isDark
              ? "border-green/20 bg-navyLight/50"
              : "border-navyLight/25 bg-white/50 shadow-sm"
          }`}
        >
          {/* Section title */}
          <div className="flex items-center gap-3 mb-6 justify-center">
            <h2
              className={`font-pixel text-xs tracking-widest ${
                isDark ? "text-green glow-green" : "text-navyLight"
              }`}
            >
              {text[lang].title}
            </h2>
          </div>

          {/* Contact links */}
          <div
            className={`border p-4 font-mono text-sm space-y-3 ${
              isDark
                ? "border-green/20 bg-navy/50"
                : "border-navyLight/20 bg-gray-50"
            }`}
          >
            <div className="flex items-center gap-2 flex-wrap">
              <span className={isDark ? "text-green" : "text-navyLight/50"}>▸</span>
              <span className={isDark ? "text-gray" : "text-navyLight/60"}>Email:</span>
              <a
                href="mailto:manuelviverosrealpe@gmail.com"
                className={`${isDark ? "text-cyan hover:glow-cyan" : "text-blue-600 hover:underline"} transition-all`}
              >
                manuelviverosrealpe@gmail.com
              </a>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <span className={isDark ? "text-green" : "text-navyLight/50"}>▸</span>
              <span className={isDark ? "text-gray" : "text-navyLight/60"}>LinkedIn:</span>
              <a
                href="https://www.linkedin.com/in/manuel-viveros-realpe-510105402"
                target="_blank"
                rel="noopener noreferrer"
                className={`${isDark ? "text-cyan hover:glow-cyan" : "text-blue-600 hover:underline"} transition-all`}
              >
                www.linkedin.com/in/manuel-viveros-realpe-510105402
              </a>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <span className={isDark ? "text-green" : "text-navyLight/50"}>▸</span>
              <span className={isDark ? "text-gray" : "text-navyLight/60"}>GitHub:</span>
              <a
                href="https://github.com/manuel4320"
                target="_blank"
                rel="noopener noreferrer"
                className={`${isDark ? "text-cyan hover:glow-cyan" : "text-blue-600 hover:underline"} transition-all`}
              >
                manuel4320
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
