"use client";

import Image from "next/image";
import { useState, useRef, useLayoutEffect } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { toast } from "react-toastify";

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

const products = [
  {
    id: 1,
    name: "Mini Hot",
    price: "$15",
    label: null,
    image: "/images/mini hot.png",
    description: "A gentle introduction to our spice world. Perfect for subtle warmth in everyday dressings and delicate dishes.",
    dots: 2,
  },
  {
    id: 2,
    name: "Medium Hot",
    price: "$25",
    label: "BEST SELLER",
    image: "/images/suys pepper medium hot.png",
    description: "Our signature balance. Bold enough to be noticed, refined enough to let the ingredients speak for themselves.",
    dots: 2,
  },
  {
    id: 3,
    name: "Maxi Hot",
    price: "$20",
    label: null,
    image: "/images/pepper soup spice.png",
    description: "For the connoisseur of intensity. A powerful, clean heat that lingers beautifully and transforms the palate.",
    dots: 3,
  },
];

export default function ProductsPage() {
  const pathname = usePathname();
  const rootRef = useRef(null);
  const [form, setForm] = useState({ company: "", businessType: "Retailer", email: "", message: "" });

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

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success("Application submitted! Our team typically responds within 24–48 business hours.");
    setForm({ company: "", businessType: "Retailer", email: "", message: "" });
  };

  return (
    <div ref={rootRef} className="min-h-screen bg-background">

      {/* ── Hero Banner ── */}
      <section className="pt-28 pb-20 text-center border-b border-border-subtle">
        <div className="max-w-3xl mx-auto px-6">
          <SlideText from="top" delay={0.1}>
            <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-card border border-border-subtle mb-6">
              <span className="text-xs font-semibold tracking-widest uppercase text-muted">Premium Products</span>
            </div>
          </SlideText>
          <SlideText from="bottom" delay={0.25}>
            <h1 className="text-5xl md:text-6xl font-light text-foreground mb-3 leading-tight">Elevate Your Menu with</h1>
          </SlideText>
          <SlideText from="top" delay={0.4}>
            <h1 className="text-5xl md:text-6xl font-semibold text-foreground mb-6 leading-tight">Vidalia's Daily Ritual.</h1>
          </SlideText>
          <SlideText from="bottom" delay={0.55} className="max-w-xl mx-auto">
            <p className="text-muted text-lg">
              Bring the essence of organic heat to your table. Our artisanal spice blends are crafted for those who appreciate the finer notes of intensity.
            </p>
          </SlideText>
        </div>
      </section>

      {/* ── Product List (Stacked) ── */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div data-slide className="flex items-end justify-between mb-20">
            <p className="text-xs uppercase tracking-widest text-muted font-semibold">The Daily Ritual Collection</p>
            <p className="text-xs uppercase tracking-widest text-muted font-semibold">3 Distinct Intensities</p>
          </div>

          <div style={{ paddingBottom: "30vh" }}>
            {products.map((p, i) => (
              <div
                key={p.id}
                className={`sticky rounded-[32px] border transition-all duration-300 shadow-xl ${
                  p.label
                    ? "border-border-subtle bg-card-alt"
                    : "border-border-subtle bg-card"
                } p-8 md:p-14 flex flex-col md:flex-row items-center gap-12 mb-6`}
                style={{ top: `${6 + i * 2}rem` }}
              >
                <div className="flex-1 w-full relative h-[340px] md:order-last">
                  {p.label && (
                    <div className="absolute top-0 right-0 inline-flex items-center px-4 py-1 rounded-full bg-foreground/10 border border-border-subtle z-10">
                      <span className="text-[10px] font-bold tracking-widest uppercase text-muted">{p.label}</span>
                    </div>
                  )}
                  <Image src={p.image} alt={p.name} fill className="object-contain" />
                </div>

                <div className="flex-1 flex flex-col items-start">
                  <div className="flex gap-1.5 mb-6">
                    {Array.from({ length: p.dots }).map((_, j) => (
                      <span key={j} className="w-3 h-3 rounded-full bg-foreground/20 inline-block" />
                    ))}
                  </div>
                  
                  <div className="flex items-center gap-6 mb-6">
                    <h3 className="text-4xl font-light text-foreground">{p.name}</h3>
                    <span className="text-3xl font-light text-foreground opacity-50">{p.price}</span>
                  </div>
                  
                  <p className="text-lg text-muted leading-relaxed mb-10 max-w-md">{p.description}</p>

                  <button
                    onClick={() => toast.info("Shop functionality launching soon!")}
                    className={`px-10 py-4 rounded-full text-sm font-bold uppercase tracking-widest transition-all ${
                      p.label
                        ? "bg-foreground text-background hover:opacity-80"
                        : "bg-card-alt text-foreground hover:bg-foreground hover:text-background border border-border-subtle"
                    }`}
                  >
                    Wholesale Pricing
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Partner + Form ── */}
      <section className="py-24 bg-card-alt border-t border-border-subtle">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
            <div data-slide>
              <p className="text-xs font-semibold uppercase tracking-widest text-muted mb-4">Trade Programme</p>
              <h2 className="text-4xl font-light text-foreground mb-4">Become a Vidalia Partner</h2>
              <p className="text-muted mb-10 leading-relaxed">
                We seek partnerships with brands that share our commitment to organic purity. Our wholesale programme offers tiered pricing, marketing support, and exclusive access to seasonal blends.
              </p>
              <ul className="space-y-6">
                {[
                  { icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>, title: "Priority Fulfilment", desc: "Fast, tracked shipping for our regular restaurant and retail partners." },
                  { icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M12 22S3 15 3 7a5 5 0 0110-2 5 5 0 0110 2c0 8-9 15-9 15z"/></svg>, title: "Sustainable Sourcing", desc: "100% organic certification and plastic-free packaging for your ESG goals." },
                  { icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>, title: "Dedicated Account Management", desc: "Personalised support for menu integration and custom sizing." },
                ].map((item) => (
                  <li key={item.title} className="flex items-start gap-4">
                    <span className="text-foreground opacity-70 mt-1">{item.icon}</span>
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">{item.title}</h4>
                      <p className="text-sm text-muted">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div data-slide className="bg-card border border-border-subtle rounded-3xl p-8 md:p-10">
              <h3 className="text-xl font-semibold text-foreground mb-8">Wholesale Application</h3>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-muted mb-2 font-medium">Company Name</label>
                    <input type="text" placeholder="Vidalia Foods" value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                      className="w-full bg-card-alt border border-border-subtle rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted focus:outline-none focus:border-foreground/30 transition" />
                  </div>
                  <div>
                    <label className="block text-xs text-muted mb-2 font-medium">Business Type</label>
                    <select value={form.businessType} onChange={(e) => setForm({ ...form, businessType: e.target.value })}
                      className="w-full bg-card-alt border border-border-subtle rounded-xl px-4 py-3 text-sm text-foreground focus:outline-none focus:border-foreground/30 transition">
                      <option>Retailer</option><option>Restaurant</option>
                      <option>Distributor</option><option>Other</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs text-muted mb-2 font-medium">Work Email</label>
                  <input type="email" placeholder="partner@vidalia.com" value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full bg-card-alt border border-border-subtle rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted focus:outline-none focus:border-foreground/30 transition" />
                </div>
                <div>
                  <label className="block text-xs text-muted mb-2 font-medium">Tell us about your business</label>
                  <textarea rows={4} placeholder="Briefly describe your interest in Vidalia products..." value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full bg-card-alt border border-border-subtle rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted focus:outline-none focus:border-foreground/30 transition resize-none" />
                </div>
                <button type="submit" className="w-full py-4 bg-foreground text-background rounded-full text-sm font-bold uppercase tracking-widest hover:opacity-80 transition-all">
                  Submit Application
                </button>
                <p className="text-xs text-center text-muted">Our team typically responds within 24–48 business hours.</p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats bar ── */}
      <section className="py-16 bg-background border-t border-border-subtle">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[["50+", "Global Partners"], ["100%", "Organic Certified"], ["24h", "Dispatch Guarantee"], ["Tiered", "Pricing Model"]].map(([v, l]) => (
              <div key={l} data-slide>
                <p className="text-3xl font-light text-foreground mb-1">{v}</p>
                <p className="text-xs uppercase tracking-widest text-muted font-semibold">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
