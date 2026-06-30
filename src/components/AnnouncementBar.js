"use client";

const messages = [
  "🌶️ FREE SHIPPING on orders over ₦25,000 — Shop Now",
  "🔥 NEW: Maxi Hot Pepper Soup Spice — Bold. Authentic. Irresistible.",
  "⭐ 100% Natural Ingredients. Zero Additives. Just Pure Spice.",
  "🎁 Order 3 packs, get 10% OFF automatically at checkout",
  "📦 Fast delivery across Nigeria & diaspora shipping available",
  "🌍 Proudly African. Crafted with love for your kitchen.",
];

export default function AnnouncementBar() {
  const repeated = [...messages, ...messages]; // duplicate for seamless loop

  return (
    <div className="w-full bg-brand-chocolate text-white overflow-hidden py-2.5 fixed top-0 left-0 right-0 z-[60]">
      <div className="flex animate-marquee whitespace-nowrap gap-0">
        {repeated.map((msg, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-3 px-10 text-xs sm:text-sm font-medium tracking-wide shrink-0"
          >
            {msg}
            <span className="text-brand-gold opacity-60 mx-2">✦</span>
          </span>
        ))}
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 35s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
}
