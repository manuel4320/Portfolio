"use client";

interface FooterProps {
  theme: "black" | "white";
}

export default function Footer({ theme }: FooterProps) {
  const isDark = theme === "black";

  return (
    <footer
      className={`border-t py-6 px-4 text-center ${
        isDark
          ? "border-cyan/20 bg-navy/80"
          : "border-navyLight/20 bg-navyLight text-cream"
      }`}
    >
      <p className={`font-pixel text-xs mb-2 ${isDark ? "text-gray" : "text-cream/80"}`}>
        © 2026 M4nu | Made with &lt;3 and retro vibes
      </p>
      <div className="flex items-center justify-center gap-2">
        <span className={isDark ? "text-cyan" : "text-cyan"}>■</span>
        <p className={`font-pixel text-xs ${isDark ? "text-gray/60" : "text-cream/50"}`}>
          BEST VIEWED IN 1024x768 RESOLUTION
        </p>
        <span className={isDark ? "text-cyan" : "text-cyan"}>■</span>
      </div>
    </footer>
  );
}
