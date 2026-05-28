import React from "react";
import { Tv, Sparkles, Flame, Play, ShieldAlert, Award } from "lucide-react";

export default function Hero() {
  const handleScrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.querySelector(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden bg-brand-dark"
    >
      {/* Cinematic TV Glow Ambient Effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[35vw] max-w-7xl rounded-full bg-brand-orange/15 blur-[120px] pointer-events-none -z-10 animate-pulse duration-[8000ms]"></div>
      <div className="absolute top-1/3 left-1/4 w-[40vw] h-[30vw] rounded-full bg-indigo-900/10 blur-[90px] pointer-events-none -z-10"></div>
      
      {/* Matrix grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)] pointer-events-none -z-20"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Text Side */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6" id="hero-text-container">
            {/* Promo Tag */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-orange/10 border border-brand-orange/30 text-brand-orange text-xs font-semibold font-mono tracking-wider uppercase">
                <Sparkles className="w-3.5 h-3.5" />
                Free Dedicated Setup support
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-gray-300 text-xs font-semibold font-mono tracking-wider uppercase">
                <Award className="w-3.5 h-3.5 text-yellow-500" />
                4 Years Trusted Reseller
              </div>
            </div>

            {/* Main Headlines */}
            <h1 className="font-display font-black text-4xl sm:text-5xl md:text-6xl text-white tracking-tight leading-none">
              Stream Everything. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-orange via-orange-400 to-amber-500">
                Miss Nothing.
              </span>
            </h1>

            <p className="max-w-xl mx-auto lg:mx-0 text-gray-300 text-lg sm:text-xl font-sans leading-relaxed">
              The Amazon Fire TV Stick 4K — now available with complimentary white-glove setup assistance & expert streaming navigation.
            </p>

            {/* Quick Benefits Bullet List */}
            <div className="grid grid-cols-2 gap-4 max-w-md mx-auto lg:mx-0 pt-2 pb-4 text-left font-mono text-xs text-gray-400">
              <div className="flex items-center gap-2">
                <span className="text-brand-orange text-lg">✦</span>
                <span>Genuine Sealed Product</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-brand-orange text-lg">✦</span>
                <span>No Monthly Hardware Fees</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-brand-orange text-lg">✦</span>
                <span>Plug-and-Play Setup</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-brand-orange text-lg">✦</span>
                <span>Direct WhatsApp Support</span>
              </div>
            </div>

            {/* Action CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a
                href="#order"
                onClick={(e) => handleScrollToSection(e, "#order")}
                className="px-8 py-4 bg-brand-orange hover:bg-brand-orange-hover text-white font-bold rounded-xl transition-all duration-300 transform hover:-translate-y-1 shadow-lg shadow-brand-orange/20 hover:shadow-brand-orange/40 flex items-center justify-center gap-2 text-base"
                id="hero-primary-cta"
              >
                <Tv className="w-5 h-5" />
                Get Yours Now
              </a>
              <a
                href="#showcase"
                onClick={(e) => handleScrollToSection(e, "#showcase")}
                className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white font-semibold rounded-xl transition-all duration-300 border border-white/15 hover:border-white/30 flex items-center justify-center gap-2 text-base hover:shadow-xl hover:shadow-black/20"
                id="hero-secondary-cta"
              >
                <Play className="w-4 h-4 text-brand-orange fill-brand-orange" />
                Explore Features & Apps
              </a>
            </div>

            {/* Floating Review Summary badges */}
            <div className="pt-6 border-t border-white/5 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-gray-400">
              <div className="flex items-center gap-2">
                <div className="flex text-yellow-500 font-bold" aria-label="5 stars rating">★★★★★</div>
                <span>4.9 / 5.0 Rating (240+ Buyers)</span>
              </div>
              <div className="hidden sm:block w-1.5 h-1.5 rounded-full bg-white/20"></div>
              <div className="flex items-center gap-1.5">
                <Award className="w-4 h-4 text-brand-orange" />
                <span>Premium Quality Warranty</span>
              </div>
            </div>
          </div>

          {/* Interactive Cinematic TV Stick Mockup */}
          <div className="lg:col-span-5 flex justify-center mt-8 lg:mt-0 relative" id="hero-visual-card">
            
            {/* Visual glow backdrop for visual representation */}
            <div className="absolute inset-0 bg-brand-orange/5 rounded-3xl blur-2xl transform rotate-3 scale-95 -z-10"></div>
            
            {/* Main Visual Display Shield */}
            <div className="relative w-full max-w-[400px] border border-white/10 bg-brand-card/90 rounded-3xl p-6 shadow-2xl shadow-black/80 flex flex-col gap-6 transform hover:scale-[1.02] transition-transform duration-500">
              
              {/* Card Title Bar */}
              <div className="flex justify-between items-center border-b border-white/5 pb-4">
                <div className="flex items-center gap-2">
                  <Flame className="w-5 h-5 text-brand-orange" />
                  <span className="font-mono text-xs font-bold text-gray-300">AMAZON FIRE TV STICK 4K</span>
                </div>
                <span className="px-2 py-0.5 rounded bg-brand-orange/10 border border-brand-orange/30 text-brand-orange text-[10px] font-bold font-mono">
                  RESIDUAL VALUE PACK
                </span>
              </div>

              {/* STYLISH DEVICE IMAGE SHOWCASE */}
              <div className="relative flex justify-center items-center py-6 bg-brand-dark/40 rounded-2xl border border-white/5 overflow-hidden">
                <div className="absolute top-3 right-3 flex gap-1.5 z-10">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                  <span className="text-[9px] font-mono text-gray-300 uppercase">Sealed & Genuine</span>
                </div>

                <div className="relative w-full max-w-[280px] h-60 flex items-center justify-center p-2 rounded-xl">
                  <img
                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSU0FcE2BKvyWueLguH2-nK6y8Ky_5a6MzGw&s"
                    alt="Amazon Fire TV Stick 4K alongside Alexa Voice Remote"
                    className="w-full h-full object-contain rounded-xl transition-transform duration-500 hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* floating stats badge overlay */}
                <div className="absolute left-4 bottom-4 bg-[#1f1a14]/95 backdrop-blur-md border border-brand-orange/30 p-2.5 rounded-xl shadow-lg z-30">
                  <div className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-orange animate-ping"></span>
                    <span className="text-[10px] font-mono text-orange-200 uppercase font-bold tracking-tight">Active Setup support</span>
                  </div>
                  <span className="text-[11px] font-semibold text-white">100% Free Assistance</span>
                </div>
              </div>

              {/* Showcase highlights bar */}
              <div className="grid grid-cols-3 gap-2 text-center text-[10px] text-gray-400">
                <div className="p-2 rounded bg-white/5 border border-white/5">
                  <span className="block font-bold text-white text-xs">4K Ultra</span>
                  Cinematic UHD
                </div>
                <div className="p-2 rounded bg-white/5 border border-white/5">
                  <span className="block font-bold text-white text-xs">Dolby</span>
                  Atmos Audio
                </div>
                <div className="p-2 rounded bg-white/5 border border-white/5">
                  <span className="block font-bold text-white text-xs">WiFi 6</span>
                  Fast & Stable
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
