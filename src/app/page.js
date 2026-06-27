"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useLayoutEffect } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* ─── SlideText: hero entrance only (no scroll trigger) ─── */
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

export default function Home() {
  const pathname = usePathname();
  const rootRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      /* Simple slide-up on scroll – fires once when entering viewport */
      gsap.utils.toArray("[data-slide]").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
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

      {/* ════════════════ HERO (100vh) ════════════════ */}
      <section className="relative w-full h-screen flex items-center bg-background overflow-hidden pt-16">
        <div className="absolute right-8 bottom-4 select-none opacity-[0.03] dark:opacity-[0.04] z-0 leading-none pointer-events-none">
          <span className="text-[38vw] font-black text-foreground">V</span>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full h-full flex flex-col md:flex-row items-center justify-between gap-10">
          {/* Copy */}
          <div className="flex-1 max-w-xl z-20">
            <SlideText from="top" delay={0.1} className="mb-6">
              <div className="inline-flex items-center px-4 py-2 rounded-full border border-border-subtle bg-card text-xs font-semibold uppercase tracking-wider text-muted">
                Organic Potency Redefined
              </div>
            </SlideText>

            <SlideText from="bottom" delay={0.25}>
              <h1 className="text-6xl md:text-8xl font-light tracking-tight leading-[1.05] text-foreground">
                Potency is
              </h1>
            </SlideText>
            <SlideText from="top" delay={0.35}>
              <h1 className="text-6xl md:text-8xl font-semibold tracking-tight leading-[1.05] text-foreground mb-8">
                Longevity.
              </h1>
            </SlideText>

            <SlideText from="bottom" delay={0.5} className="mb-10 max-w-md">
              <p className="text-base md:text-lg text-muted leading-relaxed">
                Vidalia brings clinical-grade phytochemical vitality to your daily ritual.
                Not just spice—engineered wellness delivered through the world's most potent organic extracts.
              </p>
            </SlideText>

            <SlideText from="bottom" delay={0.65}>
              <Link
                href="/products"
                className="inline-flex items-center px-10 py-4 bg-foreground text-background text-sm font-bold uppercase tracking-widest hover:opacity-80 transition-all"
              >
                Shop The Collection
              </Link>
            </SlideText>
          </div>

          {/* Hero image */}
          <div className="flex-1 w-full h-full relative hidden md:flex items-center justify-center">
            <div className="relative w-full h-[85%]">
              <Image
                src="/images/hero.png"
                alt="Vidalia Hero Image"
                fill
                className="object-contain drop-shadow-2xl"
                priority
              />
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30">
          <span className="text-[10px] uppercase tracking-widest font-semibold text-foreground">Scroll</span>
          <div className="w-px h-10 bg-foreground animate-pulse" />
        </div>
      </section>

      {/* ════════════════ MARQUEE ════════════════ */}
      <div className="mt-20 w-full bg-card border-y border-border-subtle py-6 overflow-hidden flex">
        <div
          className="animate-marquee whitespace-nowrap flex shrink-0 text-sm md:text-base font-bold uppercase tracking-widest text-muted"
          style={{ gap: "3rem" }}
        >
          {[...Array(2)].map((_, i) => (
            <span key={i} className="flex items-center" style={{ gap: "3rem" }}>
              {["MINI HOT", "MEDIUM HOT", "MAXI HOT", "EXTRA SPICY", "PEPPER SOUP SPICE", "SUYA PEPPER"].map((name, j) => (
                <span key={j} className="flex items-center gap-12">
                  <span>{name}</span>
                  <span className="opacity-30">❖</span>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* ════════════════ OUR PROCESS – sticky stacked ════════════════ */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">

          {/* Section heading */}
          <div data-slide className="text-center mb-20">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted mb-4">The Vidalia Method</p>
            <h2 className="text-5xl md:text-6xl font-light text-foreground mb-4">Our Process</h2>
            <p className="text-muted max-w-xl mx-auto">The science behind our unmatched organic potency.</p>
          </div>

          {/* Sticky stack – each card is position:sticky so they stack as you scroll */}
          <div style={{ paddingBottom: "30vh" }}>

            {/* Card 1 – sits lowest in stack */}
            <div
              className="sticky rounded-[32px] bg-card border border-border-subtle p-8 md:p-14 flex flex-col md:flex-row items-center gap-12 shadow-xl mb-6"
              style={{ top: "6rem" }}
            >
              <div className="flex-1">
                <p className="text-xs font-semibold uppercase tracking-widest mb-4 text-muted">01 · Metabolic Focus</p>
                <h3 className="text-4xl font-light text-foreground mb-6">The TRPV1 Pathway</h3>
                <p className="text-muted leading-relaxed mb-8">
                  Our extracts specifically target the TRPV1 receptor—the body's master regulator for metabolism, inflammation, and cellular rejuvenation. Metabolic activation, neuroprotection, and cardiovascular resilience.
                </p>
                <div className="flex gap-4 flex-wrap">
                  {[
                    { icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>, label: "Neuro-Gen" },
                    { icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>, label: "Metabolic Fit" }
                  ].map((item) => (
                    <div key={item.label} className="flex items-center gap-3 bg-card-alt px-4 py-3 rounded-xl border border-border-subtle">
                      <span className="text-foreground opacity-80">{item.icon}</span>
                      <span className="text-sm font-medium text-foreground">{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex-1 w-full relative h-[340px]">
                <Image src="/images/mini hot.png" alt="Mini Hot" fill className="object-contain" />
              </div>
            </div>

            {/* Card 2 – stacks over card 1 */}
            <div
              className="sticky rounded-[32px] bg-card-alt border border-border-subtle p-8 md:p-14 flex flex-col md:flex-row-reverse items-center gap-12 shadow-xl mb-6"
              style={{ top: "8rem" }}
            >
              <div className="flex-1">
                <p className="text-xs font-semibold uppercase tracking-widest mb-4 text-muted">02 · Bio-Engineering</p>
                <h3 className="text-4xl font-light text-foreground mb-6">Precision Extraction</h3>
                <p className="text-muted leading-relaxed mb-8">
                  Standard processing destroys 80% of active nutrients. Vidalia utilizes Cold-Chain Molecular Fracturing to achieve 99.9% phytochemical retainment—no heat, no oxidation.
                </p>
                <ul className="space-y-3 text-sm font-medium text-muted">
                  {["No thermal degradation", "Zero noxious CO₂ processing", "Bioavailability over 90%"].map(l => (
                    <li key={l} className="flex items-center gap-3">
                      <span className="text-green-500 font-bold">✓</span>{l}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex-1 w-full relative h-[340px]">
                <Image src="/images/pepper soup spice.png" alt="Pepper Soup Spice" fill className="object-contain" />
              </div>
            </div>

            {/* Card 3 – stacks on top */}
            <div
              className="sticky rounded-[32px] bg-card border border-border-subtle p-8 md:p-14 flex flex-col md:flex-row items-center gap-12 shadow-xl"
              style={{ top: "10rem" }}
            >
              <div className="flex-1">
                <p className="text-xs font-semibold uppercase tracking-widest mb-4 text-muted">03 · Integrity First</p>
                <h3 className="text-4xl font-light text-foreground mb-6">Vessels of Longevity</h3>
                <p className="text-muted leading-relaxed mb-8">
                  UV light is the enemy of potency. Our signature Violet Glass vessels block the full visible spectrum while allowing energizing UV-A and infrared light to penetrate—preserving molecular structure for 24 months.
                </p>
                <div className="flex gap-4 flex-wrap">
                  {[["0%", "Plastic"], ["100%", "UV Protected"]].map(([val, label]) => (
                    <div key={label} className="bg-card-alt px-8 py-6 rounded-xl border border-border-subtle">
                      <h4 className="text-4xl font-light text-foreground mb-1">{val}</h4>
                      <span className="text-xs font-medium text-muted uppercase tracking-widest">{label}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex-1 w-full relative h-[340px]">
                <Image src="/images/suys pepper medium hot.png" alt="Suya Pepper" fill className="object-contain" />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ════════════════ CHICAGO BRANCH ════════════════ */}
      <section className="py-28 bg-card-alt border-y border-border-subtle overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div data-slide className="flex-1">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted mb-4">Our Location</p>
              <h2 className="text-5xl md:text-6xl font-light text-foreground mb-6">
                Visit Us in<br /><span className="font-semibold">Chicago.</span>
              </h2>
              <p className="text-muted mb-8 leading-relaxed max-w-md">
                Experience the full Vidalia range in person at our flagship store in Chicago's West Loop. Our wellness advisors are on hand to guide your organic journey.
              </p>
              <div className="space-y-4 text-sm mb-8">
                {[
                  ["<svg xmlns='http://www.w3.org/2000/svg' width='18' height='18' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'><path d='M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z'/><circle cx='12' cy='10' r='3'/></svg>", "1234 West Randolph St, Chicago, IL 60607"],
                  ["<svg xmlns='http://www.w3.org/2000/svg' width='18' height='18' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'><circle cx='12' cy='12' r='10'/><polyline points='12 6 12 12 16 14'/></svg>", "Mon–Sat: 10am – 7pm · Sun: 12pm – 5pm"],
                  ["<svg xmlns='http://www.w3.org/2000/svg' width='18' height='18' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'><path d='M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z'/></svg>", "+1 (312) 555-0192"],
                ].map(([icon, text]) => (
                  <div key={text} className="flex items-center gap-4">
                    <span className="text-foreground opacity-80" dangerouslySetInnerHTML={{ __html: icon }} />
                    <span className="text-muted">{text}</span>
                  </div>
                ))}
              </div>
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-3 border border-border-subtle rounded-full text-sm font-bold uppercase tracking-widest text-foreground hover:bg-foreground hover:text-background transition-all"
              >
                Get Directions →
              </a>
            </div>

            <div data-slide className="flex-1 w-full rounded-3xl overflow-hidden border border-border-subtle" style={{ minHeight: "360px" }}>
              <div className="w-full h-full bg-card flex flex-col items-center justify-center py-16">
                <div className="text-foreground opacity-80 mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                </div>
                <p className="text-lg font-medium text-foreground mb-1">Vidalia Chicago</p>
                <p className="text-sm text-muted text-center px-8">1234 West Randolph St<br />West Loop, Chicago IL 60607</p>
                <div className="mt-6 flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-xs text-muted">Open Now</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════ ELEVATION BANNER ════════════════ */}
      <section className="py-40 bg-foreground text-background text-center relative overflow-hidden">
        <div data-slide className="max-w-3xl mx-auto px-6 relative z-10">
          <p className="text-xs font-semibold opacity-40 uppercase tracking-[0.3em] mb-6">Join The Evolution</p>
          <h2 className="text-5xl md:text-7xl font-medium mb-8 tracking-tight">
            EXPERIENCE<br />THE ELEVATION.
          </h2>
          <p className="opacity-60 mb-14 text-lg font-light max-w-xl mx-auto">
            Start your journey toward holistic wellness backed by centuries of tradition and modern validation.
          </p>
          <Link
            href="/products"
            className="inline-flex items-center px-12 py-5 bg-background text-foreground rounded-full text-sm font-bold hover:opacity-90 transition-all uppercase tracking-widest shadow-2xl"
          >
            SHOP THE COLLECTION
          </Link>
        </div>
      </section>

      {/* ════════════════ CONTACT / WHATSAPP ════════════════ */}
      <section className="py-28 bg-background border-t border-border-subtle">
        <div data-slide className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted mb-4">Get In Touch</p>
          <h2 className="text-4xl md:text-5xl font-light text-foreground mb-6">Connect With Us</h2>
          <p className="text-muted mb-10 max-w-lg mx-auto">
            Have questions about our organic extracts? Our wellness advisors are ready to assist you directly.
          </p>
          <a
            href="https://wa.me/2347057952004"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-10 py-4 bg-[#25D366] text-white rounded-full text-base font-bold hover:bg-[#128C7E] transition-colors shadow-lg"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
            </svg>
            Chat on WhatsApp
          </a>
        </div>
      </section>

    </div>
  );
}
