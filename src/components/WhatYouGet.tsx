import { Smartphone, HelpCircle, Compass, HardDrive, Headphones, CompassIcon } from "lucide-react";

export default function WhatYouGet() {
  const benefits = [
    {
      title: "The Device",
      subtitle: "Official Premium Hardware",
      description: "You receive a factory-sealed, 100% authentic Amazon Fire TV Stick 4K with the dual console Alexa voice assistant. Runs the snappy FireOS that integrates perfectly with smart soundbars, standard HD TVs, or 4K visual projectors.",
      highlights: ["Official Amazon Warranty", "Snappy Quad-core Processor", "Full Atmos surround sound"],
      icon: HardDrive,
      color: "from-brand-orange/20 to-orange-600/5",
      borderColor: "border-brand-orange/20",
      iconColor: "text-brand-orange"
    },
    {
      title: "Free Setup Support",
      subtitle: "Zero-Stress White Glove Help",
      description: "Struggling with standard tech setups? Our Skyglass streaming experts provide direct setup checklists, custom configuration tutorials, and WhatsApp help to get you streaming without standard cable headaches.",
      highlights: ["Friction-free setup walkthrough", "Fast Wi-Fi alignment help", "Direct expert contact channel"],
      icon: Headphones,
      color: "from-blue-500/10 to-transparent",
      borderColor: "border-blue-500/15",
      iconColor: "text-blue-400"
    },
    {
      title: "Streaming Guidance",
      subtitle: "Cord-Cutting navigation",
      description: "Discover spectacular free, legal streaming apps you probably didn't know existed. We show you how to navigate live news, classic retro cinema, kids cartoons, sports feeds, and configure international content libraries safely.",
      highlights: ["Identify free legal networks", "Find best streaming bundles", "Unlock localized apps access"],
      icon: Compass,
      color: "from-purple-500/10 to-transparent",
      borderColor: "border-purple-500/15",
      iconColor: "text-purple-400"
    }
  ];

  return (
    <section id="benefits" className="py-24 bg-brand-card relative">
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-brand-dark to-transparent pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-gray-400 text-xs font-mono font-bold uppercase tracking-widest block">
            What's inside the Skyglass Pack
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
            More than just standard hardware.
          </h2>
          <p className="text-gray-400 text-base">
            We don't just sell you a TV stick and leave you stranded. Skyglass supplies the entire operational toolkit to cut your cable dependency immediately.
          </p>
        </div>

        {/* 3-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8" id="benefits-grid-columns">
          {benefits.map((benefit, idx) => {
            const IconComp = benefit.icon;
            return (
              <div
                key={idx}
                className={`p-8 bg-brand-dark hover:bg-neutral-900/40 rounded-3xl border ${benefit.borderColor} bg-gradient-to-b ${benefit.color} transition-all duration-300 relative flex flex-col justify-between group shadow-xl`}
              >
                <div className="space-y-6">
                  {/* Icon & Details */}
                  <div className="flex items-center justify-between">
                    <div className="p-3 bg-brand-dark rounded-xl border border-white/10 group-hover:border-white/20 transition-colors">
                      <IconComp className={`w-6 h-6 ${benefit.iconColor}`} />
                    </div>
                    <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest font-bold">
                      MODULE 0{idx + 1}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <span className="text-xs text-brand-orange font-mono font-bold tracking-tight block">
                      {benefit.subtitle}
                    </span>
                    <h3 className="font-display font-extrabold text-2xl text-white">
                      {benefit.title}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>

                  {/* Benefit highlights checklist */}
                  <ul className="space-y-2.5 pt-4 border-t border-white/5 font-sans text-xs text-gray-300">
                    {benefit.highlights.map((item, keyIdx) => (
                      <li key={keyIdx} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-orange shrink-0"></span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 mt-6 border-t border-white/5 opacity-40 group-hover:opacity-100 transition-opacity flex items-center justify-between">
                  <span className="text-[10px] text-gray-400 font-mono">LIFETIME INCLUDED</span>
                  <span className="text-xs text-brand-orange font-mono font-bold">★ Active</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
