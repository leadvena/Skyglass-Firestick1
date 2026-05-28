import { AppLogo } from "../types";

export default function StreamingAppsBar() {
  const logos: AppLogo[] = [
    { name: "NETFLIX", color: "from-red-600 to-red-800 text-white shadow-red-500/20", borderColor: "border-red-500/30" },
    { name: "YOUTUBE", color: "from-red-500 to-stone-900 text-white shadow-red-600/15", borderColor: "border-red-400/20" },
    { name: "PRIME VIDEO", color: "from-sky-500 to-sky-700 text-white shadow-sky-500/20", borderColor: "border-sky-400/30" },
    { name: "HBO MAX", color: "from-indigo-600 to-purple-800 text-white shadow-indigo-500/20", borderColor: "border-indigo-400/30" },
    { name: "HULU", color: "from-emerald-500 to-emerald-900 text-white shadow-emerald-500/20", borderColor: "border-emerald-400/30" },
    { name: "ESPN+", color: "from-red-700 to-stone-800 text-white shadow-red-500/10", borderColor: "border-red-500/20" },
    { name: "DISNEY+", color: "from-blue-600 to-blue-950 text-white shadow-blue-500/30", borderColor: "border-blue-400/20" },
    { name: "SLING TV", color: "from-orange-500 to-blue-600 text-white shadow-orange-500/20", borderColor: "border-orange-500/20" },
  ];

  // Double the list to support infinite scroll
  const scrollingLogos = [...logos, ...logos, ...logos];

  return (
    <section className="py-10 bg-[#040406] border-y border-white/5 overflow-hidden relative" id="streaming-logos-strip">
      {/* Absolute overlay fade gradient left and right */}
      <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-brand-dark to-transparent z-10 pointer-events-none"></div>
      <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-brand-dark to-transparent z-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-4">
        <p className="text-center font-mono text-[10px] sm:text-xs text-gray-500 uppercase tracking-widest font-bold">
          Supported Worldwide App ecosystem & more
        </p>
      </div>

      <div className="flex w-full overflow-hidden shrink-0">
        <div className="flex gap-4 sm:gap-6 py-2 whitespace-nowrap animate-infinite-scroll">
          {scrollingLogos.map((logo, idx) => (
            <div
              key={idx}
              className={`inline-flex items-center gap-2 px-5 sm:px-7 py-3 rounded-2xl bg-gradient-to-br ${logo.color} border ${logo.borderColor} shadow-lg text-white font-display text-xs sm:text-sm font-black tracking-widest select-none transform hover:scale-105 transition-transform duration-300`}
            >
              {/* Simple stylized visual bullet to simulate app logomark */}
              <div className="w-2 h-2 rounded-full bg-white/80 animate-ping"></div>
              <span>{logo.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
