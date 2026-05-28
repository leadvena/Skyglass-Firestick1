import React from "react";
import { Flame, Mail, MapPin, ExternalLink, ShieldAlert } from "lucide-react";

export default function Footer() {
  const handleScrollToHome = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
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

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#030305] border-t border-white/5 py-16 text-sans select-none" id="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          
          {/* Brand info column */}
          <div className="md:col-span-5 space-y-4">
            <a
              href="#hero"
              onClick={(e) => handleScrollToHome(e, "#hero")}
              className="flex items-center gap-2 group cursor-pointer"
            >
              <div className="relative flex items-center justify-center p-1.5 bg-brand-orange/10 rounded-lg border border-brand-orange/30 group-hover:border-brand-orange/50 transition-colors">
                <Flame className="w-5 h-5 text-brand-orange animate-pulse" />
              </div>
              <span className="font-display font-extrabold text-lg text-white tracking-tight">
                SKYGLASS
              </span>
            </a>
            
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
              Your premium streaming setup, simplified. We offer original certified streaming hardware alongside elite WhatsApp setup support to cut cable clutter forever.
            </p>

            <div className="flex items-center gap-2.5 text-xs text-gray-500 font-mono">
              <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
              <span>Independent Affiliate Reseller Program</span>
            </div>
          </div>

          {/* Directory Links column */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-display font-bold text-sm text-white uppercase tracking-wider font-mono text-xs">Navigation Directory</h4>
            <div className="flex flex-col gap-2.5 text-sm text-gray-400">
              <a
                href="#hero"
                onClick={(e) => handleScrollToHome(e, "#hero")}
                className="hover:text-brand-orange transition-colors w-fit"
              >
                Home Base
              </a>
              <a
                href="#showcase"
                onClick={(e) => handleScrollToHome(e, "#showcase")}
                className="hover:text-brand-orange transition-colors w-fit"
              >
                Specs & Showcase
              </a>
              <a
                href="#benefits"
                onClick={(e) => handleScrollToHome(e, "#benefits")}
                className="hover:text-brand-orange transition-colors w-fit"
              >
                What's Included
              </a>
              <a
                href="#order"
                onClick={(e) => handleScrollToHome(e, "#order")}
                className="hover:text-brand-orange transition-colors w-fit"
              >
                Configure Order Form
              </a>
            </div>
          </div>

          {/* Quick legal/social metrics column */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-display font-bold text-sm text-white uppercase tracking-wider font-mono text-xs">Help & Contact Channels</h4>
            <div className="flex flex-col gap-3 text-xs text-gray-400 font-mono">
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-brand-orange" />
                <span>support@skyglass-firetv.com</span>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-brand-orange" />
                <span>Manila, PH / Austin, TX</span>
              </div>
              <div className="pt-2 flex gap-2">
                <span className="px-2 py-1 rounded bg-white/5 border border-white/5 text-[10px] text-green-400 font-bold uppercase font-mono">
                  ● ACTIVE DIRECT VOICE ONLINE
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* Legal Disclaimer block and copyright details */}
        <div className="mt-12 pt-8 border-t border-white/5 space-y-4 text-center md:text-left">
          <p className="text-[11px] text-gray-500 leading-relaxed font-sans">
            <strong>Disclaimer:</strong> Skyglass is an independent aftermarket installer, reseller, and configuration services partner. We do not manufacture any physical hardware displayed. Amazon, Fire TV, Alexa, FireOS, Netflix, Disney+, Hulu, YouTube, and prime video are trademarks of their respective legal corporations. Standard premium third-party app access credentials require your own appropriate legal accounts.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-gray-400 font-mono border-t border-white/5 pt-4">
            <div className="flex flex-col gap-1.5 md:text-left text-center">
              <span>© {currentYear} Skyglass Firestick Resellers. All Rights Reserved. Over 4 Years of Certified Business Service.</span>
              <span className="text-brand-orange font-semibold block sm:inline">
                Pricing options: £80 for loaded stick with 12 months subscription | £60 if you have your own stick
              </span>
            </div>
            <div className="flex gap-4">
              <a href="#hero" onClick={(e) => handleScrollToHome(e, "#hero")} className="hover:underline">Back to top ↑</a>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}
