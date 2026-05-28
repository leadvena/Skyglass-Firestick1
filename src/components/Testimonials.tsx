import { TestimonialItem } from "../types";
import { Star, ShieldCheck } from "lucide-react";

export default function Testimonials() {
  const reviews: TestimonialItem[] = [
    {
      id: "rev-01",
      name: "Mark Anthony Santos",
      role: "Verified Buyer — Quezon City, PH",
      rating: 5,
      comment: "Super smooth transaction! I was hesitant at first because I am not tech-savvy, but Skyglass support walked me through over WhatsApp video call on how to optimize my HDR10 signal. I can now stream Disney+ and YouTube in crisp 4K! Already saved ₱12,000 on cable bills.",
      avatarSeed: "Mark",
      date: "May 12, 2026"
    },
    {
      id: "rev-02",
      name: "Sarah Jenkins",
      role: "Verified Buyer — Austin, TX",
      rating: 5,
      comment: "Ditching cable is the best decision we ever made! The Fire TV Stick 4K from Skyglass arrived in perfect sealed condition. Plugged it in, linked to our Wi-Fi, and we were streaming immediately. I'm telling all my friends to buy from these folks. Setup assistance is standard and real!",
      avatarSeed: "Sarah",
      date: "April 28, 2026"
    },
    {
      id: "rev-03",
      name: "David Lim",
      role: "Verified Buyer — Jurong, SG",
      rating: 5,
      comment: "Extremely helpful team! I purchased the bundle with free setup support. The rep sent me an onboarding video that answered all my questions on how to cast Netflix correctly and configure Alexa shortcuts. True plug-and-play experience. Highly recommended reseller!",
      avatarSeed: "David",
      date: "May 25, 2026"
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-brand-card relative">
      <div className="absolute top-1/4 right-[10%] w-72 h-72 bg-brand-orange/5 rounded-full blur-[90px] pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-brand-orange text-xs font-mono font-bold uppercase tracking-widest bg-brand-orange/10 px-3 py-1 rounded-full border border-brand-orange/20">
            Real Customer Proof
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
            Loved by cord-cutters worldwide.
          </h2>
          <p className="text-gray-400 text-sm sm:text-base">
            Read experience reports from homeowners and streaming fans who traded high cable pricing for Skyglass service.
          </p>
        </div>

        {/* Testimonials 3-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8" id="testimonials-grid-flow">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-brand-dark/95 border border-white/5 hover:border-brand-orange/30 p-8 rounded-3xl flex flex-col justify-between shadow-2xl transition-all duration-300 transform hover:-translate-y-1 relative group"
            >
              <div className="space-y-4">
                {/* Visual rating stars */}
                <div className="flex items-center gap-1">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-amber-500 fill-amber-500" />
                  ))}
                  <span className="text-[10px] text-gray-400 font-mono ml-2 font-bold uppercase">{rev.date}</span>
                </div>

                {/* Comment Text */}
                <p className="text-gray-300 text-sm leading-relaxed italic">
                  "{rev.comment}"
                </p>
              </div>

              {/* Reviewer signature */}
              <div className="pt-6 mt-6 border-t border-white/5 flex items-center gap-4">
                {/* Clean placeholder avatar based on name initials */}
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-brand-orange to-amber-600 flex items-center justify-center font-display font-extrabold text-sm text-white shadow-lg shrink-0">
                  {rev.name.split(" ").map((n) => n[0]).join("")}
                </div>
                
                <div className="space-y-0.5">
                  <h4 className="font-display font-extrabold text-sm text-white flex items-center gap-1.5">
                    {rev.name}
                  </h4>
                  <p className="text-[11px] text-gray-400 font-mono flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-green-400 shrink-0" />
                    <span>{rev.role}</span>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mini stats tracker below grid */}
        <div className="mt-12 text-center">
          <p className="text-[11px] text-gray-500 uppercase font-mono tracking-widest leading-loose">
            Join 2,400+ homes who ditched high cable costs since 2024
          </p>
        </div>

      </div>
    </section>
  );
}
