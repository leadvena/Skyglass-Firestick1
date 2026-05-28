import React, { useState, useEffect } from "react";
import { MessageSquare, Calculator, ShoppingBag, Sparkles, Send, ShieldCheck } from "lucide-react";

export default function OrderSection() {
  const [cableBill, setCableBill] = useState<number>(60); // Default £60/month cable bill
  const [savingsYear, setSavingsYear] = useState<number>(0);
  const [savingsFiveYears, setSavingsFiveYears] = useState<number>(0);

  // Checkout Form State
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [currency, setCurrency] = useState("GBP");
  const [packageType, setPackageType] = useState<"standard" | "ownstick" | "loadedstick">("loadedstick");
  const [customMsg, setCustomMsg] = useState("");
  const [orderProcessed, setOrderProcessed] = useState(false);

  // Reseller Price Matrix
  const unitPrices: Record<string, number> = {
    GBP: 35,
    USD: 45,
    EUR: 39,
  };

  const currencySymbols: Record<string, string> = {
    GBP: "£",
    USD: "$",
    EUR: "€",
  };

  // Resolve dynamic package unit price based on settings
  const getUnitPrice = (): number => {
    if (currency === "GBP") {
      if (packageType === "loadedstick") return 80;
      if (packageType === "ownstick") return 60;
      return 35; // standard stick only
    } else {
      const base = unitPrices[currency];
      if (packageType === "loadedstick") return base + 45; // Proportionate scaling
      if (packageType === "ownstick") return base + 25;
      return base;
    }
  };

  // Calculate savings whenever cable bill or pricing changes
  useEffect(() => {
    const oneTimeCost = getUnitPrice() * Number(quantity);
    const annualCable = cableBill * 12;
    const yearSaved = annualCable - oneTimeCost;
    const fiveSaved = (annualCable * 5) - oneTimeCost;

    setSavingsYear(Math.max(0, yearSaved));
    setSavingsFiveYears(Math.max(0, fiveSaved));
  }, [cableBill, quantity, currency, packageType]);

  const handleWhatsAppSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) {
      alert("Please provide your Name and Contact Phone Number to format your order.");
      return;
    }

    // Format the WhatsApp text message
    const itemPrice = getUnitPrice();
    const totalPrice = itemPrice * Number(quantity);
    const textSymbol = currencySymbols[currency];

    const packageLabels = {
      loadedstick: "Loaded Stick + 12 Months Subscription (£80)",
      ownstick: "Setup subscription on my own stick (£60)",
      standard: "Pre-certified Standard Stick hardware (£35)",
    };

    const packageLabel = packageLabels[packageType];

    // Placeholder support number
    const sellerWhatsApp = "447123456789"; 

    const messageText = `Hello Skyglass! I want to order from the configuration desk.
Over 4 years of continuous service!
-----------------------------------
📝 CONFIGURATION COMPILATION:
• Customer: ${name}
• Contact: ${phone}
• Selected Package: ${packageLabel}
• Quantity: ${quantity} Unit(s)
• Unit Rate: ${textSymbol}${itemPrice} each
• Total Bill: ${textSymbol}${totalPrice}
• Notes: ${customMsg || "Please arrange direct premium setup support."}
-----------------------------------
Thank you! Let's organize the delivery/activation options.`;

    const encodedMessage = encodeURIComponent(messageText);
    const whatsappUrl = `https://wa.me/${sellerWhatsApp}?text=${encodedMessage}`;

    // Action: open WhatsApp
    window.open(whatsappUrl, "_blank", "noreferrer");
    setOrderProcessed(true);
  };

  return (
    <section id="order" className="py-24 bg-gradient-to-b from-brand-card to-brand-dark relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[85vw] h-[45vw] bg-brand-orange/5 rounded-full blur-[130px] pointer-events-none -z-10 animate-pulse duration-[10000ms]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-brand-orange text-xs font-mono font-bold uppercase tracking-widest bg-brand-orange/10 px-3 py-1 rounded-full border border-brand-orange/20">
            Order Desk
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
            Ready to Cut the Cable?
          </h2>
          <p className="text-gray-400 text-sm sm:text-base">
            Configure your pricing preferences, calculate your actual cable bill savings, and ping our WhatsApp Desk to finalize shipping details.
          </p>
        </div>

        {/* 2-Column Desktop Grid: Savings Calculator vs Checkout Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start" id="checkout-savings-grid">
          
          {/* Column Left: Savings Calculator */}
          <div className="lg:col-span-5 bg-brand-dark border border-white/5 rounded-3xl p-8 shadow-2xl space-y-8">
            <div className="space-y-2">
              <span className="text-[10px] font-mono text-brand-orange uppercase font-bold tracking-widest flex items-center gap-1.5">
                <Calculator className="w-3.5 h-3.5" /> Core Saving Estimator
              </span>
              <h3 className="font-display font-extrabold text-xl sm:text-2xl text-white">Compare Cable vs Firestick</h3>
              <p className="text-xs text-gray-400">See how much capital returns to your pocket by moving from monthly providers to a simple one-time hardware setup.</p>
            </div>

            {/* Input Slider */}
            <div className="space-y-4 bg-white/5 p-5 rounded-2xl border border-white/5">
              <div className="flex justify-between items-center text-xs text-gray-400 font-mono">
                <span>Monthly Cable Bill:</span>
                <span className="text-white font-bold text-base">
                  {currencySymbols[currency]}{cableBill.toLocaleString()}
                </span>
              </div>
              <input
                type="range"
                min={10}
                max={250}
                step={5}
                value={cableBill}
                onChange={(e) => setCableBill(Number(e.target.value))}
                className="w-full accent-brand-orange bg-brand-dark h-2 rounded-lg cursor-pointer"
                id="savings-range-slider"
              />
              <div className="flex justify-between text-[10px] font-mono text-gray-500">
                <span>Min: {currencySymbols[currency]}10</span>
                <span>Max: {currencySymbols[currency]}250</span>
              </div>
            </div>

            {/* Savings projection displays */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-gradient-to-br from-brand-orange/10 to-transparent border border-brand-orange/20 text-center">
                <span className="block text-[10px] text-gray-400 font-mono uppercase font-semibold">Saved Year 1</span>
                <span className="block text-2xl font-display font-black text-brand-orange mt-1">
                  {currencySymbols[currency]}{Math.round(savingsYear).toLocaleString()}
                </span>
                <span className="text-[9px] text-gray-500 block mt-1 font-mono">Cost subtracted</span>
              </div>
              
              <div className="p-4 rounded-xl bg-gradient-to-br from-emerald-500/10 to-transparent border border-emerald-500/20 text-center">
                <span className="block text-[10px] text-gray-400 font-mono uppercase font-semibold">Saved 5 Years</span>
                <span className="block text-2xl font-display font-black text-green-400 mt-1">
                  {currencySymbols[currency]}{Math.round(savingsFiveYears).toLocaleString()}
                </span>
                <span className="text-[9px] text-gray-500 block mt-1 font-mono">Insane long-term!</span>
              </div>
            </div>

            {/* Guarantee block */}
            <div className="p-4 rounded-xl bg-white/5 border border-white/5 text-xs text-gray-300 space-y-2">
              <span className="font-bold text-white uppercase text-[9px] font-mono tracking-wider block">Warranty Included:</span>
              <p className="leading-relaxed font-sans text-gray-400 text-[11px]">
                Every Fire TV Stick resold by Skyglass includes a 1-Year hardware replacement warranty and lifetime free basic configuration guides over voice/audio calls.
              </p>
            </div>
          </div>

          {/* Column Right: Order details submission desk */}
          <div className="lg:col-span-7 bg-brand-card border border-brand-orange/20 rounded-3xl p-8 shadow-2xl relative">
            <div className="absolute top-3 right-6 flex items-center gap-1.5 text-[9px] font-mono text-green-400">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              WhatsApp response under 3 mins
            </div>

            <div className="space-y-6">
              <div className="space-y-1">
                <h3 className="font-display font-extrabold text-xl sm:text-2xl text-white">Configure Your Order Box</h3>
                <p className="text-xs text-gray-400">Fill in your information to compile a pre-formatted WhatsApp chat text. No credit card is stored here.</p>
              </div>

              {/* Order Form */}
              <form onSubmit={handleWhatsAppSend} className="space-y-4 font-sans text-sm">
                
                {/* 2-Column Inputs for Name / Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs text-gray-300 font-semibold font-mono uppercase" htmlFor="order-name">
                      Full Name *
                    </label>
                    <input
                      id="order-name"
                      type="text"
                      required
                      placeholder="e.g. John Doe"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-3 bg-brand-dark/95 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-brand-orange transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs text-gray-300 font-semibold font-mono uppercase" htmlFor="order-phone">
                      WhatsApp / Phone Number *
                    </label>
                    <input
                      id="order-phone"
                      type="tel"
                      required
                      placeholder="e.g. +63 912 345 6789"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-4 py-3 bg-brand-dark/95 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-brand-orange transition-colors"
                    />
                  </div>
                </div>

                {/* 2-Column settings for Quantity / Currency */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs text-gray-300 font-semibold font-mono uppercase" htmlFor="order-quantity">
                      Order Quantity
                    </label>
                    <select
                      id="order-quantity"
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                      className="w-full px-4 py-3 bg-brand-dark/95 border border-white/10 rounded-xl text-white focus:outline-none focus:border-brand-orange transition-colors selection:bg-brand-orange cursor-pointer"
                    >
                      <option value="1">1 Unit — Standard Pack</option>
                      <option value="2">2 Units — Save 5% Bulk Bundle</option>
                      <option value="3">3 Units — Save 10% Family Pack</option>
                      <option value="4">4+ Units — Custom Reseller Tier</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs text-gray-300 font-semibold font-mono uppercase" htmlFor="order-currency">
                      Currency Setup
                    </label>
                    <select
                      id="order-currency"
                      value={currency}
                      onChange={(e) => {
                        const nextCurr = e.target.value;
                        setCurrency(nextCurr);
                      }}
                      className="w-full px-4 py-3 bg-brand-dark/95 border border-white/10 rounded-xl text-white focus:outline-none focus:border-brand-orange transition-colors cursor-pointer"
                    >
                      <option value="GBP">GBP — £ Pound Sterling</option>
                      <option value="USD">USD — $ US Dollar</option>
                      <option value="EUR">EUR — € Euro Zone</option>
                    </select>
                  </div>
                </div>

                {/* Package Type Selector */}
                <div className="space-y-1.5">
                  <label className="text-xs text-gray-300 font-semibold font-mono uppercase" htmlFor="order-package-type">
                    Select Package / Subscription Deal
                  </label>
                  <select
                    id="order-package-type"
                    value={packageType}
                    onChange={(e) => setPackageType(e.target.value as any)}
                    className="w-full px-4 py-3 bg-brand-dark/95 border border-white/10 rounded-xl text-white focus:outline-none focus:border-brand-orange transition-colors cursor-pointer"
                  >
                    <option value="loadedstick">Loaded Fire Stick + 12 Months Subscription — {currencySymbols[currency]}{currency === "GBP" ? 80 : (unitPrices[currency] + 45)}</option>
                    <option value="ownstick">Configure Subscription on My Own Stick — {currencySymbols[currency]}{currency === "GBP" ? 60 : (unitPrices[currency] + 25)}</option>
                    <option value="standard">Standard Fire TV Stick 4K (Hardware Only) — {currencySymbols[currency]}{currency === "GBP" ? 35 : unitPrices[currency]}</option>
                  </select>
                </div>

                {/* Custom Message box */}
                <div className="space-y-1.5">
                  <label className="text-xs text-gray-300 font-semibold font-mono uppercase" htmlFor="order-message">
                    Custom Message or Inquiries
                  </label>
                  <textarea
                    id="order-message"
                    rows={3}
                    placeholder="e.g. Please arrange payment/delivery info. I've been looking for 12 months subscription deals!"
                    value={customMsg}
                    onChange={(e) => setCustomMsg(e.target.value)}
                    className="w-full px-4 py-3 bg-brand-dark/95 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-brand-orange transition-colors resize-none"
                  ></textarea>
                </div>

                {/* Sub-total output estimation preview */}
                <div className="p-4 bg-brand-dark/60 rounded-xl border border-white/5 flex items-center justify-between text-xs font-mono">
                  <span className="text-gray-400 uppercase">Estimated Total Cost:</span>
                  <span className="text-white font-bold text-base">
                    {currencySymbols[currency]}
                    {(getUnitPrice() * Number(quantity)).toLocaleString()}{" "}
                    <span className="text-[10px] text-brand-orange font-bold uppercase">{currency}</span>
                  </span>
                </div>

                {/* Primary WhatsApp anchor button */}
                <button
                  type="submit"
                  className="w-full py-4 bg-green-600 hover:bg-green-500 text-white font-bold rounded-xl transition-all shadow-lg shadow-green-600/10 hover:shadow-green-500/30 flex items-center justify-center gap-2 text-base transform hover:-translate-y-0.5"
                >
                  <MessageSquare className="w-5 h-5 fill-white" />
                  Send Order via WhatsApp Now (Free Setup)
                </button>
              </form>

              {/* Status validation popup helper */}
              {orderProcessed && (
                <div className="p-4 rounded-xl bg-green-500/10 border border-green-500/30 text-green-400 text-xs text-center flex items-center justify-center gap-2">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Success! Your order templates are prepared and sent. Check your WhatsApp tab to coordinate with our reps!</span>
                </div>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
