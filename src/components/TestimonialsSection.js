"use client";
import { useState, useEffect, useCallback } from "react";

const testimonials = [
  {
    id: 1,
    quote: "Finally found a Suya Pepper that actually tastes like home! The aroma hits you the moment you open the pack. It reminds me exactly of the suya my dad used to make on weekends.",
    name: "Chidi O.",
    location: "Lagos, Nigeria",
    stars: 5,
    tag: "Mini Hot Suya Pepper",
  },
  {
    id: 2,
    quote: "I've been cooking pepper soup my whole life and I've never had it come out this good with a pre-made spice. The Maxi Hot is no joke — real heat, real depth, no shortcuts. Absolutely premium.",
    name: "Amaka N.",
    location: "Abuja, Nigeria",
    stars: 5,
    tag: "Maxi Hot Pepper Soup Spice",
  },
  {
    id: 3,
    quote: "I gifted a set to my sister in London and she called me the next day. Said it was the best thing she'd eaten since she left Nigeria. African Spice by VGE is the real deal.",
    name: "Bola A.",
    location: "Chicago, USA",
    stars: 5,
    tag: "African Spice by VGE",
  },
];

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [direction, setDirection] = useState("right");

  const go = useCallback((next) => {
    setCurrent(next);
  }, []);

  const prev = () => go(current === 0 ? testimonials.length - 1 : current - 1);
  const next = useCallback(() => go(current === testimonials.length - 1 ? 0 : current + 1), [current, go]);

  // Auto-advance
  useEffect(() => {
    const t = setInterval(next, 5000);
    return () => clearInterval(t);
  }, [next]);

  const t = testimonials[current];

  return (
    <section className="py-24 bg-white dark:bg-[#0a0a0a] border-t border-border-subtle overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-gold mb-4">Real Customers</p>
          <h2 className="text-4xl md:text-5xl font-bold text-brand-chocolate mb-3">What Our Customers Say</h2>
          <p className="text-brand-chocolate/60 text-lg">&quot;Our Customers Say It Best&quot;</p>
        </div>

        {/* Carousel */}
        <div className="relative flex flex-col md:flex-row items-center gap-4 md:gap-6 w-full">
          {/* Left arrow */}
          <button
            onClick={prev}
            className="hidden md:flex shrink-0 w-12 h-12 rounded-full border-2 border-brand-gold/40 items-center justify-center text-brand-gold hover:bg-brand-gold hover:text-white transition-all duration-300 hover:border-brand-gold hover:scale-110 shadow-sm"
            aria-label="Previous testimonial"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"/></svg>
          </button>

          {/* Card Wrapper */}
          <div className="flex-1 w-full max-w-full overflow-hidden rounded-3xl border border-border-subtle shadow-lg bg-[#F9F5EC] dark:bg-[#111]">
            <div 
              className="flex transition-transform duration-700 ease-in-out h-full"
              style={{ transform: `translateX(-${current * 100}%)` }}
            >
              {testimonials.map((t) => (
                <div key={t.id} className="w-full shrink-0 p-6 md:p-14">
                  {/* Big quote mark */}
                  <div className="text-brand-gold text-6xl md:text-8xl font-serif leading-none mb-4 opacity-30 select-none">&ldquo;</div>

                  {/* Stars */}
                  <div className="flex gap-1 mb-4 md:mb-6">
                    {[...Array(t.stars)].map((_, i) => (
                      <svg key={i} className="w-4 h-4 md:w-5 md:h-5 text-brand-gold fill-current" viewBox="0 0 24 24">
                        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
                      </svg>
                    ))}
                  </div>

                  <p className="text-lg md:text-2xl text-brand-chocolate dark:text-[#E8DCC4] font-medium leading-relaxed mb-8 italic">
                    &ldquo;{t.quote}&rdquo;
                  </p>

                  <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-brand-gold/20 flex items-center justify-center shrink-0">
                        <span className="text-brand-chocolate dark:text-[#E8DCC4] font-bold text-base md:text-lg">{t.name.charAt(0)}</span>
                      </div>
                      <div>
                        <p className="font-bold text-brand-chocolate dark:text-[#E8DCC4] text-sm md:text-base">{t.name}</p>
                        <p className="text-xs md:text-sm text-brand-chocolate/60 dark:text-[#E8DCC4]/60">{t.location}</p>
                      </div>
                    </div>
                    <span className="sm:ml-auto px-4 py-1.5 rounded-full bg-brand-gold/15 text-brand-chocolate dark:text-brand-gold text-[10px] md:text-xs font-bold border border-brand-gold/30 self-start sm:self-auto">
                      {t.tag}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right arrow */}
          <button
            onClick={next}
            className="hidden md:flex shrink-0 w-12 h-12 rounded-full border-2 border-brand-gold/40 items-center justify-center text-brand-gold hover:bg-brand-gold hover:text-white transition-all duration-300 hover:border-brand-gold hover:scale-110 shadow-sm"
            aria-label="Next testimonial"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"/></svg>
          </button>
        </div>

        {/* Dot indicators */}
        <div className="flex justify-center gap-3 mt-10">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => go(i)}
              className={`h-2 rounded-full transition-all duration-300 ${i === current ? "w-8 bg-brand-gold" : "w-2 bg-brand-gold/30 hover:bg-brand-gold/60"}`}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
