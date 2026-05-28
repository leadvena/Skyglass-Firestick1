import { useState } from "react";
import { FAQItem } from "../types";
import { Plus, Minus, HelpCircle } from "lucide-react";

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>("faq-01");

  const faqs: FAQItem[] = [
    {
      id: "faq-01",
      question: "Does it need a Smart TV?",
      answer: "Absolutely not! As long as your TV has a standard HDMI input port (the rectangular plug found on almost all flat screens made after 2010), the Fire TV Stick 4K will turn it into a high-powered Smart TV automatically. It handles the processing and Wi-Fi system completely on its own."
    },
    {
      id: "faq-02",
      question: "Does it need a Wi-Fi internet connection?",
      answer: "Yes, you need a high-speed Wi-Fi network. For smooth 1080p standard HD streaming, we recommend at least 10 Mbps. For premium cinematic 4K UHD streaming, 25 Mbps or faster is best to avoid standard buffering cycles."
    },
    {
      id: "faq-03",
      question: "Are there monthly subscription fees?",
      answer: "No monthly hardware fees! Buying the layout package from Skyglass is a single, one-time payment. There are hundreds of 100% free legal ad-supported movie and news channels (like YouTube, Tubi, Pluto TV, Freevee). If you already subscribe to Netflix, Prime Video, or HBO, you can log in with your existing accounts completely free."
    },
    {
      id: "faq-04",
      question: "How does the complimentary setup support work?",
      answer: "Once your package arrives, inside the box you will find a premium setup invitation. Point your phone camera at the QR code, which triggers a direct WhatsApp chat with our active support specialists. We will send simple screenshots, handle live voice chats, and guide you through configuration step-by-step."
    },
    {
      id: "faq-05",
      question: "Can I bring it with me when traveling?",
      answer: "Definitely! The Skyglass Fire TV Stick is incredibly compact (about the size of a matchbox). Just slip it and the Alexa Remote into your backpack. Plug it directly into any Hotel or Airbnb HDMI socket, connect to their local guest Wi-Fi, and pick up right where you left off from home!"
    }
  ];

  return (
    <section id="faq" className="py-24 bg-brand-dark relative overflow-hidden">
      {/* Decorative blurry graphics in background */}
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-brand-orange/5 rounded-full blur-[110px] pointer-events-none -z-10"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center mb-16 space-y-4">
          <span className="text-brand-orange text-xs font-mono font-bold uppercase tracking-widest bg-brand-orange/10 px-3 py-1 rounded-full border border-brand-orange/20">
            Got Questions?
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-400 text-sm sm:text-base">
            Everything you need to know about setting up your Amazon Fire TV Stick 4K resold packages.
          </p>
        </div>

        {/* FAQs list accordion */}
        <div className="space-y-4" id="faq-accordion-flow">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? "bg-brand-card border-brand-orange/30 shadow-lg shadow-brand-orange/5"
                    : "bg-brand-card/60 border-white/5 hover:border-white/10"
                }`}
              >
                {/* FAQ Header Click target */}
                <button
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  className="w-full flex items-center justify-between p-6 text-left focus:outline-none focus:ring-1 focus:ring-brand-orange/50 transition-colors"
                  aria-expanded={isOpen}
                >
                  <span className="font-display font-bold text-base sm:text-lg text-white pr-4">
                    {faq.question}
                  </span>
                  
                  {/* Plus/Minus triggers */}
                  <div className={`p-1.5 rounded-lg bg-brand-dark border border-white/10 text-white transition-all transform ${isOpen ? "rotate-180 border-brand-orange/30 text-brand-orange" : ""}`}>
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>

                {/* FAQ Content Box */}
                <div
                  className={`transition-all duration-300 ease-in-out ${
                    isOpen ? "max-h-[500px] border-t border-white/5 opacity-100" : "max-h-0 opacity-0"
                  } overflow-hidden`}
                >
                  <div className="p-6 bg-brand-dark/30 text-gray-300 text-sm leading-relaxed font-sans">
                    {faq.answer}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Dynamic support trigger text */}
        <div className="mt-12 text-center p-6 rounded-2xl bg-white/5 border border-white/5 flex flex-col sm:flex-row items-center justify-center gap-4">
          <p className="text-xs text-gray-400">Still have a unique question or custom smart setup to discuss?</p>
          <a
            href="#order"
            className="text-xs font-bold text-brand-orange hover:text-brand-orange-hover font-mono underline uppercase tracking-tight"
          >
            Chat Live on WhatsApp Now
          </a>
        </div>

      </div>
    </section>
  );
}
