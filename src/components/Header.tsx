import React, { useState, useEffect } from "react";
import { Flame, Menu, X, PhoneCall, Tv } from "lucide-react";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    { label: "Hero", href: "#hero" },
    { label: "Showcase", href: "#showcase" },
    { label: "What You Get", href: "#benefits" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Reviews", href: "#testimonials" },
    { label: "FAQ", href: "#faq" },
  ];

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const offset = 80; // height of header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-brand-dark/90 backdrop-blur-md border-b border-white/10 py-3 shadow-lg shadow-black/40"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => handleScrollTo(e, "#hero")}
            className="flex items-center gap-2 group cursor-pointer"
            id="header-logo-container"
          >
            <div className="relative flex items-center justify-center p-2 bg-brand-orange/10 rounded-xl border border-brand-orange/30 group-hover:border-brand-orange/60 transition-colors">
              <Flame className="w-6 h-6 text-brand-orange animate-pulse" />
              <div className="absolute inset-0 bg-brand-orange/20 blur-md rounded-full -z-10 group-hover:opacity-100 opacity-50 transition-opacity"></div>
            </div>
            <div className="flex flex-col">
              <span className="font-display font-extrabold text-xl tracking-tight text-white flex items-center gap-1">
                SKYGLASS <span className="text-brand-orange text-xs font-mono uppercase bg-brand-orange/10 px-1.5 py-0.5 rounded border border-brand-orange/20">FIRESTICK</span>
              </span>
              <span className="text-[10px] text-gray-400 font-mono tracking-widest uppercase">Premium Streaming Setup</span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6" id="desktop-navigation">
            {menuItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleScrollTo(e, item.href)}
                className="text-sm font-medium text-gray-300 hover:text-brand-orange transition-colors relative py-1 group"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-orange transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </nav>

          {/* Desktop Call to Action */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="https://wa.me/message"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs text-green-400 hover:text-green-300 font-mono transition-colors"
            >
              <PhoneCall className="w-3.5 h-3.5" /> Support Online
            </a>
            <a
              href="#order"
              onClick={(e) => handleScrollTo(e, "#order")}
              className="px-5 py-2.5 bg-brand-orange hover:bg-brand-orange-hover text-white text-sm font-bold rounded-xl transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg shadow-brand-orange/20 hover:shadow-brand-orange/40 flex items-center gap-2"
              id="desktop-cta-btn"
            >
              <Tv className="w-4 h-4" />
              Get Yours Now
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-gray-300 hover:text-brand-orange transition-colors focus:outline-none"
            aria-label="Toggle menu"
            id="mobile-menu-toggle"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-brand-dark/95 backdrop-blur-lg border-b border-white/10 py-4 px-4 shadow-xl z-50 animate-in fade-in slide-in-from-top-4 duration-200">
          <nav className="flex flex-col gap-4">
            {menuItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleScrollTo(e, item.href)}
                className="text-base font-medium text-gray-300 hover:text-brand-orange py-1.5 border-b border-white/5 transition-colors"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-2 flex flex-col gap-3">
              <a
                href="#order"
                onClick={(e) => handleScrollTo(e, "#order")}
                className="w-full py-3 bg-brand-orange hover:bg-brand-orange-hover text-white text-center text-sm font-bold rounded-xl transition-all shadow-lg shadow-brand-orange/20 flex items-center justify-center gap-2"
              >
                <Tv className="w-4 h-4" />
                Get Yours Now
              </a>
              <div className="text-center">
                <span className="text-xs text-green-400 font-mono inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                  Active Support Online
                </span>
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
