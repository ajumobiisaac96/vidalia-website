"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useRef, useLayoutEffect } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function SlideText({ children, className = "", from = "bottom", delay = 0 }) {
  const innerRef = useRef(null);
  useLayoutEffect(() => {
    gsap.fromTo(
      innerRef.current,
      { yPercent: from === "top" ? -110 : 110, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 1.1, ease: "power3.out", delay }
    );
  }, [from, delay]);
  return (
    <div className={`overflow-hidden ${className}`}>
      <div ref={innerRef}>{children}</div>
    </div>
  );
}

export default function AboutUsPage() {
  const pathname = usePathname();
  const rootRef = useRef(null);
  const [videoOpen, setVideoOpen] = useState(false);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray("[data-slide]").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 50, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 0.9, ease: "power2.out",
            scrollTrigger: {
              trigger: el, start: "top 88%",
              toggleActions: "play none none none",
            },
          }
        );
      });
    }, rootRef);
    return () => ctx.revert();
  }, [pathname]);

  return (
    <div ref={rootRef} className="flex flex-col min-h-screen bg-background">

      {/* ── Hero ── */}
      <section className="pt-[200px] md:pt-[220px] pb-20 text-center max-w-4xl mx-auto px-6">
        <SlideText from="top" delay={0.1}>
          <p className="text-xs font-semibold text-brand-gold uppercase tracking-widest mb-6">Our Heritage</p>
        </SlideText>
        <SlideText from="bottom" delay={0.25}>
          <h1 className="text-[2.5rem] md:text-6xl font-bold text-brand-chocolate tracking-tight leading-[1.1] md:leading-[1.15] mb-8 max-w-3xl mx-auto px-2">
            Authentic African Spices, Delivered to Your Doorstep.
          </h1>
        </SlideText>
        <SlideText from="bottom" delay={0.55} className="max-w-2xl mx-auto">
          <p className="text-base md:text-lg text-foreground/70 leading-relaxed">
            From Mini Hot Suya Pepper to Maxi Hot Pepper Soup Spice — discover the taste of Africa in every pinch. We are on a mission to bring authentic, unadulterated Nigerian flavor to the global conscious consumer.
          </p>
        </SlideText>
      </section>

      {/* ── Video Mockup ── */}
      <section className="py-12 bg-brand-chocolate" data-slide>
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-brand-gold mb-3">Watch & Discover</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white">See Our Spices Come to Life</h2>
          </div>

          {/* Inline Looping GIF/Video */}
          <div className="relative w-full rounded-2xl overflow-hidden shadow-2xl border border-white/10 h-[300px] sm:h-[400px] md:h-[500px] bg-black">
            <video
              autoPlay
              loop
              muted
              playsInline
              className="absolute inset-0 w-full h-full object-cover opacity-80"
            >
              {/* Using a placeholder food/spice related royalty-free video. Replace with your own 10s MP4 or GIF in /public/images/ */}
              <source src="https://cdn.pixabay.com/video/2021/08/04/83896-584742517_tiny.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end justify-center pb-8">
              <p className="text-white font-semibold tracking-wider uppercase text-sm">Real Spices in Motion</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Philosophy ── */}
      <section className="py-16 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center gap-16">
          <div data-slide className="flex-1 relative w-full aspect-[4/5] md:aspect-square bg-[#F9F5EC] dark:bg-[#111] rounded-3xl overflow-hidden border border-border-subtle shadow-xl">
            <Image
              src="/images/suya_medium_bowl.webp"
              alt="Vidalia Products"
              fill
              className="object-contain p-10 drop-shadow-2xl hover:scale-105 transition-transform duration-700"
            />
          </div>

          <div data-slide className="flex-1">
            <p className="text-xs font-bold text-brand-gold uppercase tracking-widest mb-4">The Vidalia Promise</p>
            <h2 className="text-3xl md:text-4xl font-bold text-brand-chocolate dark:text-[#E8DCC4] mb-6">Real Heat, Real Depth, No Shortcuts.</h2>
            <p className="text-foreground/70 mb-6 leading-relaxed text-lg">
              It started with a simple observation: the spices we use daily had lost their connection to home. We envisioned a brand where "spice" wasn't just heat, but a promise of unadulterated flavor, tradition, and warmth.
            </p>
            <p className="text-foreground/70 mb-12 leading-relaxed text-lg">
              Every blend we craft is sourced directly from trusted smallholder farms across West Africa. We don't just sell spices; we curate culinary experiences that ground you in the present moment and transport you to the vibrant markets of Nigeria.
            </p>
            <div className="grid grid-cols-2 gap-8">
              {[["100%", "Natural Ingredients"], ["0%", "Artificial Additives"]].map(([val, label]) => (
                <div key={label}>
                  <h4 className="text-3xl font-bold text-brand-gold mb-2">{val}</h4>
                  <p className="text-xs font-semibold text-brand-chocolate dark:text-[#E8DCC4] uppercase tracking-wider">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Pillars ── */}
      <section className="py-24 bg-card border-y border-border-subtle">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h2 data-slide className="text-3xl md:text-4xl font-bold text-brand-chocolate dark:text-[#E8DCC4] text-center mb-16">Pillars of Excellence</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Wide card */}
            <div data-slide className="lg:col-span-2 relative h-[300px] rounded-2xl overflow-hidden bg-card-alt border border-border-subtle group">
              <Image src="/images/suya_maxi_bowl.webp" alt="Traditional Sourcing" fill className="object-contain p-8 group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-x-6 bottom-6 bg-white/90 dark:bg-black/80 backdrop-blur-sm p-6 rounded-xl border border-border-subtle">
                <h3 className="text-xl font-bold text-brand-chocolate dark:text-[#E8DCC4] mb-1">Traditional Sourcing</h3>
                <p className="text-sm text-foreground/70">Partnering directly with farmers to ensure authentic, sun-dried ingredients.</p>
              </div>
            </div>

            {/* Dark tall card */}
            <div data-slide className="lg:row-span-2 bg-brand-chocolate rounded-2xl p-8 text-[#F9F5EC] flex flex-col shadow-2xl">
              <div className="w-10 h-10 mb-8 opacity-50 text-brand-gold">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="12" cy="12" r="10" /><path d="M12 2V22M2 12H22" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-brand-gold">Premium Quality</h3>
              <p className="text-sm opacity-90 mb-8 leading-relaxed flex-grow">
                Our spices are meticulously packaged in Kraft paper pouches and airtight plastic containers to lock in freshness, essential oils, and robust flavor for up to 24 months.
              </p>
              <ul className="space-y-4 text-sm font-semibold opacity-90">
                {["Airtight freshness seal", "Small-batch hand grinding", "Eco-conscious packaging"].map(l => (
                  <li key={l} className="flex items-center gap-3"><span className="text-brand-gold">✓</span>{l}</li>
                ))}
              </ul>
            </div>

            {/* Small cards */}
            {[
              { icon: <svg className="w-8 h-8 text-brand-gold" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v8l9-11h-7z"/></svg>, title: "Authentic Suya", desc: "Available in Mini, Medium, and Maxi Hot for the perfect kick." },
              { icon: <svg className="w-8 h-8 text-brand-gold" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 3v18m9-9H3m15 7l-5-5m0 10l5-5M6 6l5 5m-5 0l5-5"/></svg>, title: "Pepper Soup Spice", desc: "A perfectly balanced blend for the ultimate comfort meal." },
            ].map((c) => (
              <div key={c.title} data-slide className="bg-[#F9F5EC] dark:bg-[#1a1a1a] border border-border-subtle rounded-2xl p-8 flex flex-col items-center text-center justify-center h-[250px] shadow-sm">
                <div className="mb-4">{c.icon}</div>
                <h3 className="text-lg font-bold text-brand-chocolate dark:text-[#E8DCC4] mb-3">{c.title}</h3>
                <p className="text-sm text-foreground/70 leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Quote ── */}
      <section className="py-24 text-center max-w-3xl mx-auto px-6">
        <p data-slide className="text-8xl font-serif text-brand-gold opacity-30 mb-6 leading-none select-none">"</p>
        <p data-slide className="text-2xl md:text-3xl font-medium italic text-brand-chocolate dark:text-[#E8DCC4] mb-12 leading-relaxed">
          Flavor doesn't hurry, yet everything is accomplished. We bring that same patience to every batch of our African Spices.
        </p>
        <div data-slide className="flex justify-center flex-wrap gap-4">
          <Link href="/products" className="px-10 py-4 bg-brand-gold text-white rounded-full text-sm font-bold hover:opacity-90 hover:shadow-xl hover:-translate-y-1 transition-all uppercase tracking-widest shadow-lg">
            Explore the Collection
          </Link>
        </div>
      </section>
    </div>
  );
}
