import { Tv, Wifi, Play, CornerDownRight, ArrowRight } from "lucide-react";

export default function HowItWorks() {
  const steps = [
    {
      step: "01",
      title: "Plug In",
      subtitle: "Universal HDMI Connection",
      description: "Plug the Fire TV Stick 4K directly into any vacant HDMI input port on your TV. Connect the included power cable into a nearby wall socket.",
      icon: Tv,
      color: "border-brand-orange/30 shadow-brand-orange/15"
    },
    {
      step: "02",
      title: "Connect Wi-Fi",
      subtitle: "Fast Home Network Align",
      description: "Power on your television, flip to the corresponding HDMI channel input, and connect the Firestick safely to your home Wi-Fi signal in seconds.",
      icon: Wifi,
      color: "border-blue-500/20 shadow-blue-500/10"
    },
    {
      step: "03",
      title: "Start Streaming",
      subtitle: "Unlock Pure Entertainment",
      description: "Follow the simple onscreen tutorial with our complimentary WhatsApp setup helper. Boot your favorite apps and stream instantly!",
      icon: Play,
      color: "border-green-500/20 shadow-green-500/10"
    }
  ];

  return (
    <section id="how-it-works" className="py-24 bg-brand-dark relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[40vw] bg-brand-dark rounded-full pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <span className="text-brand-orange text-xs font-mono font-bold uppercase tracking-widest bg-brand-orange/10 px-3 py-1 rounded-full border border-brand-orange/20">
            Installation Pipeline
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
            Ready in Under 5 Minutes.
          </h2>
          <p className="text-gray-400 text-sm sm:text-base">
            Setting up streaming hardware has never been this straightforward. No drilling, no cable router leasing, no complicated installation crews.
          </p>
        </div>

        {/* Steps display - Horizontal on Large screen, vertical on mobile */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative" id="how-it-works-pipeline">
          
          {/* Connector lines behind columns on desktop */}
          <div className="hidden lg:block absolute top-1/2 left-[15%] right-[15%] h-0.5 bg-gradient-to-r from-brand-orange/40 via-blue-500/40 to-green-500/40 -translate-y-12 -z-15"></div>

          {steps.map((item, idx) => {
            const IconComp = item.icon;
            return (
              <div
                key={idx}
                className="relative bg-brand-card rounded-3xl p-8 border border-white/5 hover:border-white/10 shadow-2xl transition-all duration-300 transform hover:-translate-y-1 text-left flex flex-col justify-between"
              >
                {/* Step pill */}
                <span className="absolute -top-4 left-6 bg-brand-orange text-white font-mono text-xs font-bold px-3 py-1 rounded-full shadow-lg border border-brand-orange-hover">
                  STEP {item.step}
                </span>

                <div className="space-y-6 pt-2">
                  {/* Step Icon */}
                  <div className="flex justify-between items-center">
                    <div className="p-3.5 bg-brand-dark/80 rounded-2xl border border-white/10 text-white">
                      <IconComp className="w-6 h-6 text-brand-orange" />
                    </div>
                    {idx < 2 && (
                      <div className="lg:hidden flex text-brand-orange self-center">
                        <ArrowRight className="w-5 h-5 rotate-90" />
                      </div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <span className="text-xs text-brand-orange font-mono uppercase tracking-wide block">
                      {item.subtitle}
                    </span>
                    <h3 className="font-display font-extrabold text-2xl text-white">
                      {item.title}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Sub banner confirming direct assistance */}
                <div className="pt-6 mt-6 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-gray-400">
                  <span>PLUG & STREAM</span>
                  <span className="text-green-400 font-bold">✓ Direct Support Eligible</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Cable cost interactive visual reminder */}
        <div className="mt-16 p-8 rounded-3xl bg-brand-card border border-white/5 flex flex-col md:flex-row items-center justify-between gap-6" id="calculator-quick-banner">
          <div className="space-y-1 text-center md:text-left">
            <h4 className="font-display font-extrabold text-lg text-white">Why keep paying a Cable Bill?</h4>
            <p className="text-gray-400 text-xs sm:text-sm">Connect multiple free, legitimate channels. Get high performance 4K at a fractional one-time hardware cost.</p>
          </div>
          <a
            href="#order"
            className="px-6 py-3 bg-white/5 hover:bg-white/10 text-white font-mono text-xs font-bold rounded-xl transition-all duration-300 border border-white/10 inline-flex items-center gap-2 tracking-wide"
          >
            Calculate Your Savings Below <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

      </div>
    </section>
  );
}
