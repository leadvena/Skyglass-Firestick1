import { useState } from "react";
import { CheckCircle2, Tv, Mic, Layers, Cable, Zap, HelpCircle, Star, Sparkles } from "lucide-react";

export default function ProductShowcase() {
  const [selectedCurrency, setSelectedCurrency] = useState<"GBP" | "USD" | "EUR">("GBP");

  const pricing = {
    GBP: { value: "£35.00", label: "British Pound Sterling", discount: "Save 30% Off Retail" },
    USD: { value: "$45.00", label: "United States Dollar", discount: "Save $20 Off Retail" },
    EUR: { value: "€39.00", label: "Euro", discount: "Save €15 Off Retail" },
  };

  const features = [
    {
      title: "4K Ultra HD + HDR10+",
      description: "Enjoy brilliant cinematic visuals at up to 60fps with Dolby Vision, HDR, and HDR10+ support.",
      icon: Tv,
    },
    {
      title: "Alexa Voice Remote Included",
      description: "Launch, search, and control contents using your voice. Pre-set app shortcut keys respond instantly.",
      icon: Mic,
    },
    {
      title: "All-In-One Hub",
      description: "Stream over 1.5 million movies and TV episodes across Netflix, YouTube, Prime Video, HBO, and more.",
      icon: Layers,
    },
    {
      title: "Completely Cable-Free",
      description: "Ditch expensive cable provider contracts. Plug directly into your TV's HDMI port for instant freedom.",
      icon: Cable,
    },
    {
      title: "Instant Active Setup",
      description: "Includes simple step-by-step assistance from Skyglass specialists via WhatsApp video call for zero stress.",
      icon: Zap,
    },
  ];

  return (
    <section id="showcase" className="py-24 bg-gradient-to-b from-brand-dark to-brand-card relative">
      {/* Background radial highlight */}
      <div className="absolute top-1/2 left-10 w-96 h-96 bg-brand-orange/5 rounded-full blur-[100px] pointer-events-none -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-brand-orange text-xs font-mono font-bold uppercase tracking-widest bg-brand-orange/10 px-3 py-1 rounded-full border border-brand-orange/20">
            Reseller Spotlight
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
            The World's Favorite Streaming Hub.
          </h2>
          <p className="text-gray-400 text-base sm:text-lg">
            Experience premium entertainment with zero monthly hardware rental fees. Engineered for pure speed, cinematic fidelity, and absolute convenience.
          </p>
        </div>

        {/* 2-Column Product Pitch */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch" id="product-showcase-grid">
          
          {/* Card left: Gorgeous Product card */}
          <div className="lg:col-span-5 flex flex-col justify-between p-8 rounded-3xl bg-brand-dark border border-white/10 shadow-xl shadow-black/80 relative overflow-hidden group">
            
            {/* Top glass reflection gradient */}
            <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-white/5 to-transparent pointer-events-none"></div>

            <div className="space-y-6 relative z-10">
              {/* Product Badge Header */}
              <div className="flex justify-between items-center">
                <span className="text-[11px] font-mono text-gray-400 tracking-wider">SKU: FY26-FIRETV4K</span>
                <span className="px-2.5 py-1 rounded bg-green-500/10 border border-green-500/30 text-green-400 text-[10px] font-bold font-mono uppercase flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-ping"></span>
                  In Stock & Ready
                </span>
              </div>

              {/* Product Name */}
              <div>
                <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
                  Amazon Fire TV Stick 4K
                </h3>
                <p className="text-xs text-gray-400 mt-1 font-mono">Resold by Skyglass with Complimentary Warm Setup Support</p>
              </div>

              {/* Product Image Highlight */}
              <div className="relative w-full h-44 rounded-2xl bg-brand-dark border border-white/5 overflow-hidden flex items-center justify-center p-3">
                <img
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRODvCoDupReeIsDFR0NUhpvqzD8myRVky1jA&s"
                  alt="Amazon Fire TV Stick 4K Retail Box Presentation"
                  className="max-h-full object-contain rounded-lg transition-transform duration-300 hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Price Hub with dynamic currency switcher */}
              <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-400 font-mono">Select currency:</span>
                  <div className="flex bg-brand-dark/80 rounded-lg p-0.5 border border-white/5" id="currency-switcher">
                    {(["GBP", "USD", "EUR"] as const).map((curr) => (
                      <button
                        key={curr}
                        onClick={() => setSelectedCurrency(curr)}
                        className={`px-2.5 py-1 rounded text-xs font-bold font-mono transition-all ${
                          selectedCurrency === curr
                            ? "bg-brand-orange text-white"
                            : "text-gray-400 hover:text-white"
                        }`}
                      >
                        {curr}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Base Hardware Price */}
                <div className="flex items-baseline justify-between border-b border-white/5 pb-3">
                  <span className="text-xs text-gray-300 font-mono">Base Hardware Stick:</span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-display font-black text-white">
                      {pricing[selectedCurrency].value}
                    </span>
                    <span className="text-[10px] text-brand-orange font-mono font-bold bg-brand-orange/10 px-1.5 py-0.5 rounded border border-brand-orange/20">
                      Promo Price
                    </span>
                  </div>
                </div>

                {/* Subscription and Setup Packages Highlight */}
                {selectedCurrency === "GBP" && (
                  <div className="space-y-2 pt-1 font-sans">
                    <span className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block font-bold">Client Subscriptions & Setup Deals</span>
                    <div className="grid grid-cols-1 gap-2">
                      <div className="p-2.5 rounded-lg bg-brand-orange/10 border border-brand-orange/30 flex justify-between items-center">
                        <div className="text-left">
                          <span className="block text-xs font-bold text-white">Loaded Firestick + 12m Sub</span>
                          <span className="text-[10px] text-gray-400">Plug & Play Fully Setup</span>
                        </div>
                        <span className="text-sm font-black text-brand-orange">£80</span>
                      </div>
                      <div className="p-2.5 rounded-lg bg-white/5 border border-white/5 flex justify-between items-center hover:border-white/15 transition-colors">
                        <div className="text-left">
                          <span className="block text-xs font-bold text-white">Setup Your Own Stick</span>
                          <span className="text-[10px] text-gray-400 font-normal">Subscription Pack loaded onto yours</span>
                        </div>
                        <span className="text-sm font-black text-gray-300">£60</span>
                      </div>
                    </div>
                  </div>
                )}

                {selectedCurrency !== "GBP" && (
                  <div className="space-y-2 pt-1 font-sans">
                    <span className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block font-bold">Standard Subscription Add-on</span>
                    <div className="grid grid-cols-1">
                      <div className="p-2.5 rounded-lg bg-white/5 border border-white/5 flex justify-between items-center text-xs text-gray-300">
                        <span>Includes default white-glove setup assistance & guide.</span>
                      </div>
                    </div>
                  </div>
                )}
                
                <p className="text-[11px] text-gray-400 leading-snug">
                  *Skyglass Reseller prices representing premium configuration features. Over 4 years of client-tested service history delivering robust setups.
                </p>
              </div>

              {/* What is Included in Hardware package? */}
              <div className="space-y-2.5 text-xs text-gray-300">
                <p className="font-bold text-white uppercase text-[10px] tracking-wider font-mono">What is standard in the box:</p>
                <div className="grid grid-cols-1 gap-1.5 font-mono">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-brand-orange shrink-0" />
                    <span>Amazon Fire TV Stick 4K (Model 2026 Edition)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-brand-orange shrink-0" />
                    <span>Alexa Voice Remote (Generational Dual control)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-brand-orange shrink-0" />
                    <span>Power Adapter, USB Cord, HDMI Extender</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-brand-orange shrink-0" />
                    <span>2x AAA Alkaline Batteries (Fitted)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick action button that syncs currency to Order form */}
            <div className="pt-6 mt-6 border-t border-white/5 relative z-10">
              <a
                href="#order"
                className="w-full py-3 bg-brand-orange hover:bg-brand-orange-hover text-white text-center text-sm font-bold rounded-xl transition-all shadow-lg shadow-brand-orange/20 duration-300 block transform hover:-translate-y-0.5"
              >
                Claim This Price Now
              </a>
            </div>
          </div>

          {/* Column right: Key Features breakdown list */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {features.map((feat, idx) => {
                const IconComp = feat.icon;
                return (
                  <div
                    key={idx}
                    className="p-6 rounded-2xl bg-brand-card hover:bg-brand-card-hover border border-white/5 hover:border-brand-orange/20 transition-all duration-300 flex flex-col gap-3 group"
                  >
                    <div className="p-2.5 bg-brand-dark rounded-xl border border-white/5 w-fit group-hover:bg-brand-orange/10 group-hover:border-brand-orange/30 transition-colors">
                      <IconComp className="w-5 h-5 text-brand-orange" />
                    </div>
                    <h4 className="font-display font-extrabold text-base text-white">
                      {feat.title}
                    </h4>
                    <p className="text-sm text-gray-400 leading-normal">
                      {feat.description}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Direct Setup Assistance Explainer Card */}
            <div className="p-6 rounded-2xl bg-[#14120a] border border-brand-orange/30 flex flex-col md:flex-row items-start md:items-center gap-5">
              <div className="p-3.5 bg-brand-orange/10 rounded-xl border border-brand-orange/40 text-brand-orange shrink-0">
                <Sparkles className="w-6 h-6 animate-pulse" />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-mono text-brand-orange uppercase font-extrabold tracking-wider">THE SKYGLASS ADVANTAGE</span>
                <h4 className="font-display font-bold text-md text-white">Complimentary Elite Setup Guidance</h4>
                <p className="text-xs text-gray-300 leading-relaxed">
                  Confused about how accounts connect, how to link your favorite local and international streaming channels, or optimize HDR setting parameters? Every device includes detailed layout guidance and WhatsApp voice support entirely free of charge. No tech experience required.
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
