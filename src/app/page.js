"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useLayoutEffect } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ProductGrid from "@/components/ProductGrid";
import TestimonialsSection from "@/components/TestimonialsSection";
import FAQSection from "@/components/FAQSection";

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
      <div ref={innerRef} className="opacity-0">{children}</div>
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

      {/* ════════════════ HERO ════════════════ */}
      <section id="hero" className="relative w-full min-h-[calc(100vh-120px)] md:min-h-[calc(100vh-168px)] bg-background overflow-hidden pt-[140px] md:pt-[180px]">

        {/*
          On very wide screens the decorative art below is positioned
          absolutely, so it must share the same capped-width container as
          the text — otherwise it drifts to the true viewport edge while
          the text stays centered, leaving a huge disconnected gap.
        */}
        <div className="relative w-full h-full max-w-[1440px] mx-auto">
          {/* Bottom Left Scatter Spices — desktop only */}
          <div
            data-hero-image
            className="hidden md:block absolute bottom-0 left-0 w-36 h-36 md:w-52 md:h-52 lg:w-64 lg:h-64 pointer-events-none z-0 mix-blend-multiply dark:mix-blend-screen"
          >
            <Image
              src="/images/hero section top left image new.webp"
              alt="Spices scatter bottom"
              fill
              className="object-contain object-left-bottom"
              sizes="(max-width: 1024px) 208px, 256px"
            />
          </div>

          {/* ── DESKTOP LAYOUT (Side-by-side) ── */}
          <div
            className="hidden md:block absolute top-[62%] -translate-y-1/2 right-0 w-[450px] h-[450px] lg:w-[500px] lg:h-[500px] rounded-full overflow-hidden pointer-events-none z-0 mix-blend-multiply dark:mix-blend-screen"
          >
            <div className="relative w-full h-full animate-spin-slow origin-center">
              <Image
                src="/images/hero_spice_tray.webp"
                alt="Brass tray of African Spices"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 450px, 500px"
              />
            </div>
          </div>

          <div className="hidden md:flex relative z-10 w-full h-full items-center px-4 sm:px-6 lg:px-8">
            <div className="max-w-[480px] lg:max-w-[560px] pl-0 md:pl-12 lg:pl-24">
              <h1 className="text-5xl lg:text-[54px] font-bold tracking-tight text-brand-chocolate dark:text-[#E8DCC4] mb-5 leading-[1.1]">
                <SlideText from="top" delay={0.25}>
                  <span className="block">Authentic African</span>
                </SlideText>
                <SlideText from="bottom" delay={0.4}>
                  <span className="block">Spices, Delivered</span>
                </SlideText>
                <SlideText from="bottom" delay={0.55}>
                  <span className="block">to Your Doorstep</span>
                </SlideText>
              </h1>
              <SlideText from="bottom" delay={0.7} className="mb-8">
                <p className="text-base text-brand-chocolate dark:text-[#E8DCC4] font-medium leading-relaxed max-w-sm">
                  From Mini Hot Suya Pepper to Maxi Hot Pepper Soup Spice — discover the taste of Africa in every pinch.
                </p>
              </SlideText>
              <SlideText from="bottom" delay={0.85} className="mb-16">
                <Link
                  href="/products"
                  className="inline-flex items-center px-9 py-3.5 bg-brand-gold text-white rounded-full text-sm font-bold shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all"
                >
                  Shop Now
                </Link>
              </SlideText>
            </div>
          </div>
        </div>

        {/* ── MOBILE LAYOUT (Stacked) ── */}
        <div className="flex flex-col w-full h-full md:hidden px-6 pt-6 pb-4">
          <div className="flex-shrink-0 z-10 text-center sm:text-left mt-4">
            <h1 className="text-[2.2rem] sm:text-4xl leading-[1.1] font-bold tracking-tight text-brand-chocolate mb-4">
              <SlideText from="top" delay={0.25}>
                <span className="block">Authentic African</span>
              </SlideText>
              <SlideText from="bottom" delay={0.4}>
                <span className="block">Spices, Delivered</span>
              </SlideText>
              <SlideText from="bottom" delay={0.55}>
                <span className="block">to Your Doorstep</span>
              </SlideText>
            </h1>
            <SlideText from="bottom" delay={0.7} className="mb-6 flex justify-center sm:justify-start">
              <p className="text-sm sm:text-base text-brand-chocolate font-medium leading-relaxed max-w-xs">
                From Mini Hot Suya Pepper to Maxi Hot Pepper Soup Spice — discover the taste of Africa in every pinch.
              </p>
            </SlideText>
            <SlideText from="bottom" delay={0.85} className="flex justify-center sm:justify-start">
              <Link
                href="/products"
                className="inline-flex items-center px-8 py-3 bg-brand-gold text-white rounded-full text-sm font-bold shadow-lg hover:shadow-xl transition-all"
              >
                Shop Now
              </Link>
            </SlideText>
          </div>
          
          {/* Mobile Image (centered below text, filling remaining space) */}
          <div className="flex-1 relative mt-4 min-h-[280px]">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative w-[320px] h-[320px] sm:w-[360px] sm:h-[360px] rounded-full overflow-hidden animate-spin-slow mix-blend-multiply">
                <Image
                  src="/images/hero_spice_tray.webp"
                  alt="African Spices tray"
                  fill
                  className="object-cover"
                  priority
                  sizes="360px"
                />
              </div>
            </div>
          </div>
        </div>

      </section>

      {/* ════════════════ MARQUEE ════════════════ */}
      <div className="w-full bg-card border-y border-border-subtle py-6 overflow-hidden flex">
        <div
          className="animate-marquee whitespace-nowrap flex shrink-0 text-sm md:text-base font-bold uppercase tracking-widest text-muted"
          style={{ gap: "3rem" }}
        >
          <span>Authentic African Spices</span>
          <span>•</span>
          <span>100% Natural Ingredients</span>
          <span>•</span>
          <span>Sourced from the Motherland</span>
          <span>•</span>
          <span>Premium Quality</span>
          <span>•</span>
          <span>Authentic African Spices</span>
          <span>•</span>
          <span>100% Natural Ingredients</span>
          <span>•</span>
          <span>Sourced from the Motherland</span>
          <span>•</span>
          <span>Premium Quality</span>
        </div>
      </div>

      {/* ════════════════ EDITORIAL COLLECTIONS ════════════════ */}
      <section id="collections" className="py-24 bg-[#F9F5EC] dark:bg-[#111]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16" data-slide>
            <h2 className="text-3xl md:text-5xl font-light text-brand-chocolate tracking-tight mb-4">Discover The Spice House Difference</h2>
            <p className="text-brand-chocolate/70 max-w-2xl mx-auto">Elevate your daily rituals with our globally sourced, small-batch milled spice collections.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-12">
            {/* Editorial Feature Large */}
            <Link href="/products" className="group relative col-span-1 md:col-span-2 row-span-2 h-[400px] md:h-full rounded-2xl overflow-hidden" data-slide>
              <Image src="/images/pouch_black_vge.png" alt="Black Pouch" fill className="object-cover transition-transform duration-700 group-hover:scale-105 relative z-0" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none z-10" />
              <div className="absolute bottom-8 left-8 text-white">
                <p className="text-xs font-bold uppercase tracking-widest mb-2 text-brand-gold">Best Sellers</p>
                <h3 className="text-3xl font-bold mb-4">The Essentials</h3>
                <span className="inline-flex items-center text-sm font-bold hover:text-brand-gold transition-colors">
                  Shop Collection
                  <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                </span>
              </div>
            </Link>

            {/* Standard Grid integration */}
            <div className="col-span-1 md:col-span-2 lg:col-span-2">
              <ProductGrid limit={2} />
            </div>
            <div className="col-span-1 md:col-span-2 lg:col-span-4 mt-6">
              <ProductGrid limit={3} />
            </div>
          </div>

          <div className="text-center" data-slide>
            <Link href="/products" className="inline-flex items-center px-10 py-4 bg-brand-chocolate text-white rounded-full font-bold uppercase tracking-widest hover:bg-brand-gold transition-colors">
              View All Spices
            </Link>
          </div>
        </div>
      </section>

      {/* ════════════════ WHY CHOOSE US ════════════════ */}
      <section className="relative py-24 bg-white dark:bg-[#0a0a0a] overflow-hidden">
        <div className="relative w-full max-w-[1440px] mx-auto">
          {/* Top Right Image (AI Generated Cinnamon Sticks) — capped to the same width as the text below so it doesn't drift to the viewport edge on wide screens */}
          <div className="absolute top-0 right-0 w-72 h-72 md:w-[450px] md:h-[450px] translate-x-4 -translate-y-4 md:translate-x-8 md:-translate-y-8 opacity-95 pointer-events-none mix-blend-multiply dark:mix-blend-screen z-0">
            <Image
              src="/images/cinnamon_sticks_corner.webp"
              alt="Cinnamon sticks and turmeric"
              fill
              className="object-contain object-right-top"
              sizes="(max-width: 768px) 288px, 450px"
            />
          </div>

          <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-8 text-center" data-slide>
          <h2 className="text-3xl md:text-[42px] font-bold text-brand-chocolate tracking-tight mb-3">Why Choose Us</h2>
          <p className="text-base md:text-lg text-brand-chocolate/80 font-medium tracking-wide">"What Makes Our Spices Special?"</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12 mt-16 max-w-3xl mx-auto text-left">
            {/* Item 1 */}
            <div className="flex items-start gap-5">
              <div className="text-brand-gold shrink-0 mt-1">
                <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2c0 0-5.4 6.75-7.6 10.3C3.1 14.4 3 17 4.7 18.9 6.2 20.6 8.7 21 12 21s5.8-.4 7.3-2.1c1.7-1.9 1.6-4.5.3-6.6C17.4 8.75 12 2 12 2zm0 16.5c-2.45 0-3.8-1.5-3.8-1.5s.4.1.9.1c2 0 3.7-1.4 4.1-3.3.4 1.9 1 2.3 2 2.7-.4 1.1-1.7 2-3.2 2z"/>
                </svg>
              </div>
              <div>
                <h4 className="text-xl font-bold text-brand-chocolate mb-1.5">100% Pure</h4>
                <p className="text-base text-brand-chocolate/70 font-semibold">No additives, no shortcuts</p>
              </div>
            </div>

            {/* Item 2 */}
            <div className="flex items-start gap-5">
              <div className="text-brand-gold shrink-0 mt-1">
                <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 3L4 7v10l8 4 8-4V7l-8-4zm0 2.2l6.4 3.2L12 11.6 5.6 8.4 12 5.2zm-7 13v-8l6.4 3.2v8l-6.4-3.2zm14 0l-6.4 3.2v-8l6.4-3.2v8z"/>
                  <path d="M12 14.4l4.2-2.1-1-1-3.2 1.6-3.2-1.6-1 1 4.2 2.1z"/>
                </svg>
              </div>
              <div>
                <h4 className="text-xl font-bold text-brand-chocolate mb-1.5">Eco-packaging</h4>
                <p className="text-base text-brand-chocolate/70 font-semibold">Because the earth matters too</p>
              </div>
            </div>

            {/* Item 3 */}
            <div className="flex items-start gap-5">
              <div className="text-brand-gold shrink-0 mt-1">
                <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2c0 0-4 3.8-4 8 0 2.3 1.1 4.3 2.8 5.6L9 22h2l.5-4h1l.5 4h2l-1.8-6.4c1.7-1.3 2.8-3.3 2.8-5.6 0-4.2-4-8-4-8zm0 13c-1.3 0-2.4-1.1-2.4-2.4 0-.8.4-1.5 1-2v3.4h1.4v-3.4c.6.5 1 1.2 1 2 0 1.3-1.1 2.4-2.4 2.4z"/>
                  <path d="M5.5 10c0 3.3 1.9 6.2 4.6 7.6L9 22h1.5l1-7.1C7.8 13.9 5.5 11 5.5 10zM18.5 10c0 3.3-1.9 6.2-4.6 7.6L15 22h-1.5l-1-7.1c3.7-1 6-3.9 6-3.9z"/>
                </svg>
              </div>
              <div>
                <h4 className="text-xl font-bold text-brand-chocolate mb-1.5">Sourced from African farms</h4>
                <p className="text-base text-brand-chocolate/70 font-semibold">Direct from origin</p>
              </div>
            </div>

            {/* Item 4 */}
            <div className="flex items-start gap-5">
              <div className="text-brand-gold shrink-0 mt-1">
                <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17 6h-3.3l-2.4-4.8c-.2-.4-.8-.4-1 0L7.9 6H5c-1.1 0-2 .9-2 2v2c0 1.1.9 2 2 2h2v4c0 2.2 1.8 4 4 4h2c2.2 0 4-1.8 4-4v-4h2c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zM5 10V8h2v2H5zm14 0h-2V8h2v2zm-4.3-4l-2.7 3.6L9.3 6h7.4zM9 16v-4h6v4c0 1.1-.9 2-2 2h-2c-1.1 0-2-.9-2-2z"/>
                </svg>
              </div>
              <div>
                <h4 className="text-xl font-bold text-brand-chocolate mb-1.5">Traditional processing</h4>
                <p className="text-base text-brand-chocolate/70 font-semibold">Stone-ground, sun-dried</p>
              </div>
            </div>
          </div>
          </div>
        </div>
      </section>

      {/* ════════════════ OUR PROCESS – sticky stacked ════════════════ */}
      <section className="py-24 bg-background">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div data-slide className="text-center mb-20">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-gold mb-4">The Vidalia Method</p>
            <h2 className="text-4xl md:text-5xl font-bold text-brand-chocolate dark:text-[#E8DCC4] mb-4">Our Process</h2>
            <p className="text-brand-chocolate/60 dark:text-[#E8DCC4]/60 max-w-xl mx-auto text-lg">&quot;From African Farms to Your Kitchen&quot;</p>
          </div>

          {/* Sticky stack */}
          <div style={{ paddingBottom: "30vh" }}>
            {[
              {
                num: "01", title: "Sourcing", subtitle: "Direct from African farmers",
                desc: "We partner directly with trusted smallholder farmers across Nigeria and West Africa. Every batch is traceable, ethically sourced, and harvested at peak potency — no middlemen, no compromise.",
                tags: ["Farmer-Direct", "Traceable Origin", "Ethically Sourced"],
                bg: "bg-card", top: "6rem"
              },
              {
                num: "02", title: "Processing", subtitle: "Sun-dried, hand-ground, small-batch",
                desc: "Our spices are never rushed. They are sun-dried under natural conditions, hand-ground in small batches to preserve their full essential oil profile and that unmistakable freshness.",
                tags: ["No Artificial Heat", "Small-Batch", "Full Flavour Retained"],
                bg: "bg-[#F9F5EC] dark:bg-[#111]", top: "8rem"
              },
              {
                num: "03", title: "Packaging", subtitle: "Eco-friendly, freshness-sealed",
                desc: "Delivered in premium Kraft paper pouches and airtight plastic containers. Each package is sealed for freshness, labelled with care, and dispatched within 24 hours of your order.",
                tags: ["Kraft Paper", "Airtight Seal", "24h Dispatch"],
                bg: "bg-card", top: "10rem"
              },
            ].map((step) => (
              <div
                key={step.num}
                className={`sticky rounded-[32px] ${step.bg} border border-border-subtle p-8 md:p-14 flex flex-col md:flex-row items-center gap-12 shadow-xl mb-6`}
                style={{ top: step.top }}
              >
                {/* Number badge */}
                <div className="shrink-0 flex items-center justify-center w-24 h-24 rounded-full bg-brand-gold text-white text-4xl font-bold shadow-lg">
                  {step.num}
                </div>
                <div className="flex-1">
                  <h3 className="text-3xl md:text-4xl font-bold text-brand-chocolate dark:text-[#E8DCC4] mb-2">{step.title}</h3>
                  <p className="text-brand-gold font-semibold mb-4 text-base">{step.subtitle}</p>
                  <p className="text-foreground/70 leading-relaxed mb-8 max-w-xl">{step.desc}</p>
                  <div className="flex gap-3 flex-wrap">
                    {step.tags.map(tag => (
                      <span key={tag} className="px-4 py-2 rounded-full border border-brand-gold/40 text-brand-chocolate dark:text-brand-gold text-sm font-semibold bg-brand-gold/10">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════ TESTIMONIALS ════════════════ */}
      <TestimonialsSection />

      {/* ════════════════ FAQ ════════════════ */}
      <FAQSection />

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

      {/* ════════════════ CONTACT ════════════════ */}
      <section className="relative overflow-hidden bg-brand-chocolate">
        <div className="relative max-w-[1440px] mx-auto px-6 lg:px-16">
          {/* Subtle decorative glow — kept inside the capped container so it stays tethered to the content on ultra-wide screens */}
          <div className="absolute top-0 right-6 lg:right-16 w-96 h-96 bg-brand-gold/10 rounded-full blur-[120px] pointer-events-none" />

          <div className="relative flex flex-col md:flex-row items-center min-h-[480px]">

            {/* Left: Text + CTA buttons */}
            <div data-slide className="flex-1 py-20 md:py-24 z-10">
              <p className="text-brand-gold text-xs font-semibold uppercase tracking-[0.3em] mb-6">Stay Connected</p>
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white leading-[1.1] mb-6 tracking-tight">
                Taste Africa.
                <br />
                <span className="text-brand-gold">Anywhere.</span>
              </h2>
              <p className="text-white/70 text-lg mb-10 max-w-md leading-relaxed">
                Order authentic African spice blends for delivery. Chat with us on WhatsApp or follow our journey on Instagram.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                {/* WhatsApp button */}
                <a
                  href="https://wa.me/2347057952004"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-7 py-4 bg-white text-brand-chocolate rounded-2xl text-sm font-bold hover:bg-brand-gold hover:text-white transition-all shadow-lg"
                >
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" /></svg>
                  <div className="text-left">
                    <div className="text-[10px] opacity-70 font-normal">Chat with us on</div>
                    <div className="text-base font-bold">WhatsApp</div>
                  </div>
                </a>

                {/* Instagram button */}
                <a
                  href="https://www.instagram.com/africanspicesbyvge?igsh=MXBvbWlpOXlua3kzOA%3D%3D&utm_source=qr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-7 py-4 bg-white/10 border border-white/20 text-white rounded-2xl text-sm font-bold hover:bg-white/20 transition-all"
                >
                  <svg width="22" height="22" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" /></svg>
                  <div className="text-left">
                    <div className="text-[10px] opacity-70 font-normal">Follow us on</div>
                    <div className="text-base font-bold">Instagram</div>
                  </div>
                </a>
              </div>
            </div>

            {/* Right: Phone mockup — overflows the banner at the top */}
            <div className="hidden md:flex flex-1 justify-end items-end self-stretch relative">
              <div className="absolute bottom-0 right-0 w-[420px] xl:w-[500px]">
                <Image
                  src="/images/vidalia_phone_hero.png"
                  alt="Vidalia on mobile"
                  width={500}
                  height={700}
                  className="object-contain w-full mix-blend-luminosity hover:mix-blend-normal transition-all duration-500"
                  priority
                />
              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
