import { useState, useEffect } from "react";
import { MessageCircle, X, ChevronRight, Phone } from "lucide-react";

export default function FloatingWhatsApp() {
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    // Show tooltips briefly after 4 seconds to grab visitor attention
    const timer = setTimeout(() => {
      setShowTooltip(true);
    }, 4000);
    return () => clearTimeout(timer);
  }, []);

  const triggerDirectChat = () => {
    const defaultText = "Hello Skyglass! I am on your landing page and had a question regarding the Amazon Fire TV Stick 4K Resell package.";
    const sellerWhatsApp = "639123456789"; 
    window.open(`https://wa.me/${sellerWhatsApp}?text=${encodeURIComponent(defaultText)}`, "_blank", "noreferrer");
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 font-sans flex flex-col items-end gap-3 pointer-events-none">
      
      {/* Onboarding Dialog Card */}
      {showTooltip && (
        <div className="bg-brand-card border border-brand-orange/20 rounded-2xl p-4 shadow-2xl max-w-xs text-left animate-in fade-in slide-in-from-bottom-2 duration-300 pointer-events-auto relative">
          
          {/* Close trigger */}
          <button
            onClick={() => setShowTooltip(false)}
            className="absolute top-2 right-2 p-1 text-gray-500 hover:text-white rounded-full hover:bg-white/5 transition-colors focus:outline-none"
            aria-label="Close tooltip"
          >
            <X className="w-3.5 h-3.5" />
          </button>

          <div className="space-y-3 pr-2">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse shrink-0"></span>
              <span className="text-[10px] font-mono font-bold text-green-400 uppercase tracking-widest">Skyglass Support Desk</span>
            </div>
            
            <p className="text-xs text-gray-300 leading-normal">
              Need assistance? Speak direct with an installation setup expert before ordering.
            </p>

            <button
              onClick={triggerDirectChat}
              className="text-xs font-bold font-mono text-brand-orange hover:text-brand-orange-hover flex items-center gap-1 group/btn"
            >
              Start Live Chat <ChevronRight className="w-3.5 h-3.5 transform group-hover/btn:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </div>
      )}

      {/* Primary Floating action button */}
      <button
        onClick={triggerDirectChat}
        className="relative p-4 bg-green-600 hover:bg-green-500 text-white rounded-2xl shadow-xl shadow-green-600/20 hover:shadow-green-500/40 transition-all duration-300 transform hover:-translate-y-1 hover:scale-110 cursor-pointer pointer-events-auto flex items-center justify-center group"
        aria-label="Chat on WhatsApp"
        id="floating-whatsapp-btn"
      >
        {/* Absolute pulse halo */}
        <span className="absolute inset-0 bg-green-500 rounded-2xl blur-md -z-10 group-hover:opacity-100 opacity-30 transition-opacity"></span>
        
        {/* Interactive icons mapping */}
        <MessageCircle className="w-6 h-6 fill-white" />
        
        {/* Floating pulse marker */}
        <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-red-500 border-2 border-brand-dark animate-pulse"></span>
      </button>
    </div>
  );
}
