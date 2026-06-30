"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useLayoutEffect } from "react";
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

export default function StoryPage() {
  const pathname = usePathname();
  const rootRef = useRef(null);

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
      <section className="pt-32 pb-20 text-center max-w-4xl mx-auto px-6">
        <SlideText from="top" delay={0.1}>
          <p className="text-xs font-semibold text-muted uppercase tracking-widest mb-6">Rooted in Nature</p>
        </SlideText>
        <SlideText from="bottom" delay={0.25}>
          <h1 className="text-4xl md:text-6xl font-light text-foreground tracking-tight leading-tight mb-4">
            Crafting pure, organic wellness
          </h1>
        </SlideText>
        <SlideText from="top" delay={0.4}>
          <h1 className="text-4xl md:text-6xl font-semibold text-foreground tracking-tight leading-tight mb-8">
            for the refined soul.
          </h1>
        </SlideText>
        <SlideText from="bottom" delay={0.55} className="max-w-2xl mx-auto">
          <p className="text-base md:text-lg text-muted leading-relaxed">
            Vidalia began as a whisper of an idea in a small greenhouse, fueled by a desire to bring the uncompromising purity of nature into every home.
          </p>
        </SlideText>
      </section>

      {/* ── Philosophy ── */}
      <section className="py-16 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center gap-16">
          <div data-slide className="flex-1 relative w-full aspect-[4/5] md:aspect-square bg-card-alt rounded-3xl overflow-hidden border border-border-subtle">
            <Image
              src="/images/pepper soup spice.webp"
              alt="Vidalia Products"
              fill
              className="object-contain p-10"
            />
          </div>

          <div data-slide className="flex-1">
            <h2 className="text-3xl font-medium text-foreground mb-6">The Vidalia Philosophy</h2>
            <p className="text-muted mb-6 leading-relaxed">
              It started with a simple observation: the products we use daily had lost their connection to the earth. Founder Elena Vance envisioned a brand where "organic" wasn't just a label, but a promise of unadulterated excellence.
            </p>
            <p className="text-muted mb-12 leading-relaxed">
              Every essence, every leaf, and every drop used in Vidalia products is sourced from estates that share our commitment to sustainable harmony. We don't just create products; we curate experiences that ground you in the present moment.
            </p>
            <div className="grid grid-cols-2 gap-8">
              {[["100%", "Organic Certified"], ["0%", "Synthetic Additives"]].map(([val, label]) => (
                <div key={label}>
                  <h4 className="text-3xl font-light text-foreground mb-2">{val}</h4>
                  <p className="text-xs font-semibold text-muted uppercase tracking-wider">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Pillars ── */}
      <section className="py-24 bg-card-alt">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h2 data-slide className="text-3xl font-medium text-foreground text-center mb-16">Pillars of Excellence</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Wide card */}
            <div data-slide className="lg:col-span-2 relative h-[300px] rounded-2xl overflow-hidden bg-card border border-border-subtle">
              <Image src="/images/hero section.webp" alt="Sustainable Harvesting" fill className="object-contain p-8" />
              <div className="absolute inset-x-6 bottom-6 bg-card/90 dark:bg-card/80 backdrop-blur-sm p-6 rounded-xl border border-border-subtle">
                <h3 className="text-xl font-medium text-foreground mb-1">Sustainable Harvesting</h3>
                <p className="text-sm text-muted">We ensure every harvest replenishes the soil, maintaining a cyclical relationship with the land.</p>
              </div>
            </div>

            {/* Dark tall card */}
            <div data-slide className="lg:row-span-2 bg-foreground rounded-2xl p-8 text-background flex flex-col">
              <div className="w-10 h-10 mb-8 opacity-50">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="12" cy="12" r="10" /><path d="M12 2V22M2 12H22" />
                </svg>
              </div>
              <h3 className="text-xl font-medium mb-4">Purity Protocol</h3>
              <p className="text-sm opacity-70 mb-8 leading-relaxed flex-grow">
                Our rigorous three-stage purification process ensures that only the most potent botanical compounds make it into your Vidalia rituals. We test for over 200 environmental contaminants.
              </p>
              <ul className="space-y-4 text-sm opacity-70">
                {["Cold-pressed extracts", "Small-batch production", "Glass bottling"].map(l => (
                  <li key={l} className="flex items-center gap-3"><span>✓</span>{l}</li>
                ))}
              </ul>
            </div>

            {/* Small cards */}
            {[
              { icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M9 3h6m-3 0v5l-5 9a2 2 0 001.7 3h10.6a2 2 0 001.7-3l-5-9V3m-5 9h6"/></svg>, title: "Artisanal Science", desc: "Merging ancient botanical wisdom with modern extraction techniques." },
              { icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M12 3v18m9-9H3m15 7l-5-5m0 10l5-5M6 6l5 5m-5 0l5-5"/></svg>, title: "Sensory Rituals", desc: "Designing wellness moments that awaken the spirit and soothe the senses." },
            ].map((c) => (
              <div key={c.title} data-slide className="bg-card border border-border-subtle rounded-2xl p-8 flex flex-col items-center text-center justify-center h-[250px]">
                <div className="text-foreground mb-4 opacity-80">{c.icon}</div>
                <h3 className="text-lg font-medium text-foreground mb-3">{c.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Quote ── */}
      <section className="py-24 text-center max-w-3xl mx-auto px-6">
        <p data-slide className="text-6xl font-serif text-muted opacity-20 mb-6">"</p>
        <p data-slide className="text-2xl md:text-3xl font-light italic text-foreground mb-12 leading-relaxed">
          Nature doesn't hurry, yet everything is accomplished. We bring that same patience to every Vidalia formulation.
        </p>
        <div data-slide className="flex justify-center flex-wrap gap-4">
          <Link href="/products" className="px-8 py-3 bg-foreground text-background rounded-full text-sm font-medium hover:opacity-80 transition">
            Explore the Collection
          </Link>
          <button className="px-8 py-3 bg-card text-foreground border border-border-subtle rounded-full text-sm font-medium hover:opacity-70 transition">
            Read Our Journal
          </button>
        </div>
      </section>
    </div>
  );
}
