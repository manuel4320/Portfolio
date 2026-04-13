"use client";

interface AcademicProps {
  theme: "black" | "white";
  lang: "ES" | "EN";
}

const education = [
  {
    name: "Institucion Educativa Rafael Uribe Uribe",
    years: "2017–2022",
    type: "school",
    imageUrl: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgXNO3__l8h2z2PJs1q9HI1Ve0cVa9_1C1c396eoUkUttrc6en40VqVYuOHatZ-wWzj-J98Njok0eAD1w54CgRbSCrNYObrDmfzKQDJkDgVcvSrsqtT__u8RLzwJSNL0ido4w7WFoVCSMA/s1600/DSC02146.JPG",
    url: "https://ieruubuesaco.blogspot.com/2011/03/institucion-educativa-rafael-uribe.html"
  },
  {
    name: "Universidad Cooperativa de Colombia",
    years: "2023–Actualmente",
    yearsEN: "2023–Present",
    type: "university",
    imageUrl: "https://static1.educaedu-colombia.com/adjuntos/12/00/42/universidad-cooperativa-de-colombia---sede-pasto-004289_large.jpg",
    url: "https://ucc.edu.co/campus-pasto?srsltid=AfmBOoqCs03C66Kphgvkfv90bI0NqSLdXZCe7AGjZCLduYTO5I3UWb6j"
  },
];

export default function Academic({ theme, lang }: AcademicProps) {
  const isDark = theme === "black";

  const text = {
    ES: { title: "EXPERIENCIA ACADÉMICA" },
    EN: { title: "ACADEMIC EXPERIENCE" },
  };

  return (
    <section id="academic"className="py-8 px-4">
      <div className="max-w-5xl mx-auto">
        <div
          className={`border p-6 ${
            isDark
              ? "border-pink/20 bg-navyLight/50"
              : "border-navyLight/25 bg-white/50 shadow-sm"
          }`}
        >
          {/* Section title */}
          <div className="flex items-center gap-3 mb-6 justify-center">
            <span className={isDark ? "text-pink" : "text-navyLight"}>■</span>
            <h2
              className={`font-pixel text-xs tracking-widest ${
                isDark ? "text-pink glow-pink" : "text-navyLight"
              }`}
            >
              {text[lang].title}
            </h2>
            <span>🎓</span>
          </div>

          {/* Education entries */}
          <div className="flex flex-col gap-4">
            {education.map((edu, i) => (
              <div
                key={i}
                className={`border overflow-hidden ${
                  isDark
                    ? "border-pink/15 bg-navy/50"
                    : "border-navyLight/15 bg-gray-50 shadow-sm"
                }`}
              >
                {/* Image placeholder */}
                <div
                  className={`w-full h-32 flex items-center justify-center border-b ${
                    isDark
                      ? "bg-navy/80 border-pink/10"
                      : "bg-gray-100 border-navyLight/10"
                  }`}
                >
                  <a href={edu.url} target="_blank" rel="noopener noreferrer" className="w-full h-full">
                    <img
                      src={edu.imageUrl}
                      alt={`${edu.name} image`}
                      className="w-full h-full object-cover"
                    />
                  </a>
                </div>
                {/* Info */}
                <div className="p-3 flex items-center justify-between">
                  <p className={`font-mono text-sm ${isDark ? "text-white" : "text-navyLight"}`}>
                    {edu.name}
                  </p>
                  <span
                    className={`text-xs font-mono px-2 py-0.5 border flex-shrink-0 ml-2 ${
                      isDark
                        ? "text-pink border-pink/30"
                        : "text-pink-600 border-pink-200"
                    }`}
                  >
                    {lang === "EN" && edu.yearsEN ? edu.yearsEN : edu.years}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
