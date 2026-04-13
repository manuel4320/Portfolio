"use client";

import { url } from "inspector";

interface ProjectsProps {
  theme: "black" | "white";
  lang: "ES" | "EN";
}

const projects = [
  {
    id: "camera-filter",
    title: "Camera Filter",
    tech: "Angular + Typescript",
    techColor: "cyan",
    imageUrl: "https://pbblogassets.s3.amazonaws.com/uploads/2015/02/nd-filter.jpg",
    url: "https://github.com/manuel4320/Patron_Decorator"
  },
  {
    id: "birducc",
    title: "BirdUcc",
    tech: "Java + React",
    techColor: "pink",
    imageUrl: "https://www.comparasoftware.co/image-assets/142/MTQyfHdwLWNvbnRlbnQvdXBsb2Fkcy8yMDE4LzA4L2xvZ290aHVuZGVyYmlyZC0xNTB4MTUwLnBuZw.webp",
    url: "https://github.com/FireSouls25/BirdUcc"
  },
  {
    id: "analog-clock",
    title: "Analog Clock",
    tech: "Tkinter",
    techColor: "yellow",
    imageUrl: "https://static.gorgy-time.com/assets/public/2024-12/entete-horloges-analogiques-exterieures.jpg?VersionId=B053mHR6FCyGYEf.cdWKiAzrOo_9.Dif",
    url: "https://github.com/manuel4320/MVR_Reloj_08.04.2025"
  },
  {
    id: "3d-game",
    title: "3D Game",
    tech: "Three.js + MongoDB",
    techColor: "green",
    imageUrl: "https://www.buildbox.com/wp-content/uploads/2018/10/Free_3D_Game_Art_908x320.jpg",
    url: "https://github.com/manuel4320/game-proyect-1-pl4yer"
  },
];

const techColorMap: Record<string, string> = {
  cyan: "text-cyan border-cyan/30",
  pink: "text-pink border-pink/30",
  yellow: "text-yellow border-yellow/30",
  green: "text-green border-green/30",
};

const techColorMapLight: Record<string, string> = {
  cyan: "text-blue-600 border-blue-300",
  pink: "text-pink-600 border-pink-300",
  yellow: "text-yellow-700 border-yellow-300",
  green: "text-green-700 border-green-300",
};

export default function Projects({ theme, lang }: ProjectsProps) {
  const isDark = theme === "black";

  const text = {
    ES: { title: "MIS PROYECTOS" },
    EN: { title: "MY PROJECTS" },
  };

  return (
    <section id="projects" className="py-8 px-4">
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
              {text[lang].title}
            </h2>
            <span>💻</span>
            <span>⚙️</span>
          </div>

          {/* Projects grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {projects.map((project) => (
              <div
                key={project.id}
                className={`group border cursor-pointer transition-all duration-200 overflow-hidden ${
                  isDark
                    ? "border-cyan/20 bg-navy/60 hover:border-cyan/50 hover:bg-navyLight/80"
                    : "border-navyLight/20 bg-gray-50 hover:border-navyLight/50 hover:bg-white"
                }`}
              >
                {/* Image placeholder */}
                <div
                  className={`w-full h-36 flex items-center justify-center border-b ${
                    isDark
                      ? "bg-navy/80 border-cyan/10"
                      : "bg-gray-100 border-navyLight/10"
                  }`}
                >
                  <a href={project.url} target="_blank" rel="noopener noreferrer" className="w-full h-full">
                  <img
                    src={project.imageUrl}
                    alt={`${project.title} screenshot`}
                    className="w-full h-full object-cover"
                  />
                  </a>
                </div>

                {/* Project info */}
                <div className="p-3">
                  <p
                    className={`font-mono text-sm font-bold mb-1 ${
                      isDark ? "text-white" : "text-navyLight"
                    }`}
                  >
                    {project.title}
                  </p>
                  <span
                    className={`text-xs font-mono border px-2 py-0.5 ${
                      isDark
                        ? techColorMap[project.techColor]
                        : techColorMapLight[project.techColor]
                    }`}
                  >
                    {project.tech}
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
