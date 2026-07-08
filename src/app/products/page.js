"use client";

import { useState, useRef, useLayoutEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useCart } from "@/context/CartContext";
import { products, bundles, heatColors } from "@/lib/products";
import { toast } from "react-toastify";
import { isLoggedIn } from "@/lib/auth";

gsap.registerPlugin(ScrollTrigger);

function StarRating({ rating }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <svg key={s} className={`w-3.5 h-3.5 ${s <= Math.round(rating) ? "text-brand-gold" : "text-border-subtle"} fill-current`} viewBox="0 0 24 24">
          <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
        </svg>
      ))}
    </div>
  );
}

export default function ProductsPage() {
  const rootRef = useRef(null);
  const router = useRouter();
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeHeat, setActiveHeat] = useState("All");
  const [sortBy, setSortBy] = useState("default");
  const { addToCart } = useCart();
  const [addedIds, setAddedIds] = useState({});
  const [form, setForm] = useState({ company: "", businessType: "Retailer", email: "", message: "" });
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray("[data-slide]").forEach((el) => {
        gsap.fromTo(el, { y: 40, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.8, ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 88%", toggleActions: "play none none none" },
        });
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  const categories = ["All", "Suya Pepper", "Pepper Soup"];
  const heatLevels = ["All", "Mild", "Medium", "Hot"];

  let filtered = products
    .filter((p) => activeCategory === "All" || p.category === activeCategory)
    .filter((p) => activeHeat === "All" || p.heatLevel === activeHeat);

  if (sortBy === "price-asc") filtered = [...filtered].sort((a, b) => a.price - b.price);
  if (sortBy === "price-desc") filtered = [...filtered].sort((a, b) => b.price - a.price);
  if (sortBy === "rating") filtered = [...filtered].sort((a, b) => b.rating - a.rating);

  const handleAdd = (e, product) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isLoggedIn()) {
      toast.info("Please log in to add items to your cart.");
      router.push("/login");
      return;
    }
    addToCart(product, product.variants[0], 1);
    setAddedIds((prev) => ({ ...prev, [product.id]: true }));
    setTimeout(() => setAddedIds((prev) => ({ ...prev, [product.id]: false })), 1500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success("Application submitted! Our team typically responds within 24–48 business hours.");
    setForm({ company: "", businessType: "Retailer", email: "", message: "" });
  };

  return (
    <div ref={rootRef} className="min-h-screen bg-background pt-[140px] md:pt-[180px]">

      {/* Page Header */}
      <section className="py-12 md:py-16 bg-card-alt border-b border-border-subtle text-center" data-slide>
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-brand-gold mb-3">The Collection</p>
        <h1 className="text-4xl md:text-5xl font-bold text-brand-chocolate tracking-tight mb-4">
          Authentic African Spice Blends
        </h1>
        <p className="text-base text-foreground/60 font-medium max-w-xl mx-auto px-4">
          Sourced direct from West African farms. Small-batch. 100% natural. No shortcuts.
        </p>
      </section>

      {/* Main Layout */}
      <section className="py-12 md:py-16">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Mobile Filter Toggle */}
          <div className="md:hidden flex justify-between items-center mb-6">
            <button 
              onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
              className="flex items-center gap-2 px-4 py-2 border border-border-subtle rounded-xl text-sm font-bold bg-card"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"></path></svg>
              Filters
            </button>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="text-xs font-bold text-muted bg-transparent border border-border-subtle rounded-xl px-3 py-2 focus:outline-none"
            >
              <option value="default">Featured</option>
              <option value="price-asc">Price: Low–High</option>
              <option value="price-desc">Price: High–Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>

          <div className="flex flex-col md:flex-row gap-10">
            
            {/* Left Sidebar */}
            <div className={`md:w-64 flex-shrink-0 ${mobileFilterOpen ? 'block' : 'hidden md:block'}`}>
              <div className="sticky top-[160px]">
                
                {/* Desktop Sort (Hidden on mobile) */}
                <div className="hidden md:block mb-8">
                  <h3 className="text-sm font-bold uppercase tracking-widest text-brand-chocolate mb-4 border-b border-border-subtle pb-2">Sort By</h3>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-full text-sm font-bold text-foreground bg-card border border-border-subtle rounded-xl px-4 py-3 focus:outline-none focus:border-brand-chocolate transition-colors cursor-pointer"
                  >
                    <option value="default">Featured</option>
                    <option value="price-asc">Price: Low–High</option>
                    <option value="price-desc">Price: High–Low</option>
                    <option value="rating">Top Rated</option>
                  </select>
                </div>

                {/* Category Filters */}
                <div className="mb-8">
                  <h3 className="text-sm font-bold uppercase tracking-widest text-brand-chocolate mb-4 border-b border-border-subtle pb-2">Categories</h3>
                  <div className="flex flex-col gap-2">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        className={`text-left px-4 py-2.5 rounded-xl text-sm font-bold transition-all ${
                          activeCategory === cat
                            ? "bg-brand-chocolate text-white"
                            : "bg-transparent text-muted hover:bg-card hover:text-foreground"
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Heat Filters */}
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-widest text-brand-chocolate mb-4 border-b border-border-subtle pb-2">Heat Level</h3>
                  <div className="flex flex-col gap-2">
                    {heatLevels.map((h) => {
                      const hc = h !== "All" ? heatColors[h] : null;
                      return (
                        <button
                          key={h}
                          onClick={() => setActiveHeat(h)}
                          className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-bold transition-all ${
                            activeHeat === h
                              ? (hc ? `${hc.bg} ${hc.text}` : "bg-brand-chocolate text-white")
                              : "bg-transparent text-muted hover:bg-card hover:text-foreground"
                          }`}
                        >
                          {hc && <span className={`w-2 h-2 rounded-full ${hc.dot}`} />}
                          {h}
                        </button>
                      );
                    })}
                  </div>
                </div>
                
              </div>
            </div>

            {/* Right Side Grid */}
            <div className="flex-1">
              <p className="hidden md:block text-sm text-muted font-semibold mb-6 pb-2 border-b border-border-subtle">
                Showing {filtered.length} product{filtered.length !== 1 ? "s" : ""}
              </p>

              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                {filtered.map((product) => {
                  const heat = heatColors[product.heatLevel];
                  const isAdded = addedIds[product.id];
                  return (
                    <Link
                      key={product.id}
                      href={`/products/${product.slug}`}
                      className="group bg-card rounded-2xl border border-border-subtle shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden"
                      data-slide
                    >
                      {/* Image */}
                      <div className="relative w-full aspect-square bg-[#F9F5EC] dark:bg-[#111] flex items-center justify-center p-6 md:p-8 overflow-hidden">
                        <div className="absolute top-3 left-3 z-10 bg-brand-gold text-white text-[9px] md:text-[10px] uppercase font-bold tracking-widest py-1 px-2.5 rounded-full">
                          {product.label}
                        </div>
                        <div className={`absolute top-3 right-3 z-10 flex items-center gap-1 text-[9px] md:text-[10px] font-bold px-2 py-1 rounded-full ${heat.bg} ${heat.text}`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${heat.dot}`} />
                          <span className="hidden sm:inline">{product.heatLevel}</span>
                        </div>
                        {product.comparePrice > product.price && (
                          <div className="absolute bottom-3 left-3 z-10 bg-green-600 text-white text-[9px] md:text-[10px] font-bold px-2 py-1 rounded-full">
                            Save ${product.comparePrice - product.price}
                          </div>
                        )}
                        <div className={`relative w-full h-full mix-blend-multiply dark:mix-blend-screen transition-transform duration-500 group-hover:scale-110 ${product.filterClass}`}>
                          <Image src={product.image} alt={product.name} fill className="object-contain" sizes="(max-width: 640px) 50vw, 33vw" />
                        </div>
                      </div>

                      {/* Details */}
                      <div className="flex flex-col flex-1 p-4 md:p-5">
                        <p className="text-[9px] md:text-[10px] font-bold uppercase tracking-widest text-brand-gold mb-1">{product.category}</p>
                        <h3 className="text-sm md:text-base font-bold text-foreground leading-tight group-hover:text-brand-chocolate transition-colors mb-2 line-clamp-2">{product.name}</h3>
                        <div className="flex items-center gap-2 mb-3">
                          <StarRating rating={product.rating} />
                          <span className="text-[10px] md:text-[11px] text-muted">({product.reviewCount})</span>
                        </div>

                        <div className="mt-auto flex items-center justify-between pt-4 border-t border-border-subtle/50">
                          <div>
                            <p className="text-base md:text-lg font-bold text-foreground">${product.price}</p>
                            <p className="text-[10px] md:text-xs text-muted line-through">${product.comparePrice}</p>
                          </div>
                          <button
                            onClick={(e) => handleAdd(e, product)}
                            className={`flex items-center justify-center w-8 h-8 md:w-auto md:px-3 md:py-2 md:gap-1.5 rounded-full text-[11px] font-bold transition-all shadow-md uppercase tracking-wide ${
                              isAdded ? "bg-green-600 text-white" : "bg-brand-chocolate text-white hover:bg-brand-gold hover:-translate-y-0.5"
                            }`}
                            aria-label={`Add ${product.name} to cart`}
                          >
                            {isAdded ? (
                              <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                            ) : (
                              <svg className="w-4 h-4 md:w-3.5 md:h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                            )}
                            <span className="hidden md:inline">{isAdded ? "Added" : "Add"}</span>
                          </button>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>

              {filtered.length === 0 && (
                <div className="text-center py-20 bg-card rounded-2xl border border-border-subtle mt-4">
                  <p className="text-4xl mb-4">🌶️</p>
                  <p className="text-lg font-bold text-foreground mb-2">No products match your filters</p>
                  <button onClick={() => { setActiveCategory("All"); setActiveHeat("All"); setSortBy("default"); }} className="text-brand-gold font-bold hover:underline text-sm">Clear all filters</button>
                </div>
              )}
            </div>

          </div>
        </div>
      </section>

      {/* Bundles Section */}
      <section className="py-16 bg-brand-chocolate">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12" data-slide>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-brand-gold mb-3">Best Value</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white">Curated Bundles</h2>
            <p className="text-white/60 mt-3 text-base">Save more when you shop our expertly paired collections.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6" data-slide>
            {bundles.map((bundle) => (
              <div key={bundle.id} className="bg-white/10 border border-white/20 rounded-2xl p-8 flex flex-col md:flex-row items-center gap-8 hover:bg-white/15 transition-all">
                <div className="relative w-28 h-28 flex-shrink-0 bg-white/10 rounded-2xl overflow-hidden flex items-center justify-center p-4">
                  <Image src={bundle.image} alt={bundle.name} fill className="object-contain mix-blend-luminosity" sizes="112px" />
                </div>
                <div className="flex-1 text-center md:text-left">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-brand-gold mb-1">{bundle.label}</p>
                  <h3 className="text-xl font-bold text-white mb-1">{bundle.name}</h3>
                  <p className="text-white/60 text-sm mb-3">{bundle.tagline}</p>
                  <ul className="space-y-1 mb-4">
                    {bundle.includes.map((item) => (
                      <li key={item} className="text-xs text-white/70 flex items-center gap-2">
                        <span className="text-brand-gold">✓</span>{item}
                      </li>
                    ))}
                  </ul>
                  <div className="flex items-center gap-3 justify-center md:justify-start">
                    <p className="text-2xl font-bold text-white">${bundle.price}</p>
                    <p className="text-sm text-white/50 line-through">${bundle.comparePrice}</p>
                  </div>
                </div>
                <a
                  href={`https://wa.me/2347057952004?text=Hi! I'd like to order the ${bundle.name} bundle.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-shrink-0 px-6 py-3 bg-brand-gold text-white rounded-full text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-brand-chocolate transition-all"
                >
                  Order Bundle
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partner + Form */}
      <section className="py-24 bg-card-alt border-t border-border-subtle">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
            <div data-slide>
              <p className="text-xs font-semibold uppercase tracking-widest text-muted mb-4">Trade Programme</p>
              <h2 className="text-4xl font-light text-foreground mb-4">Become a Vidalia Partner</h2>
              <p className="text-muted mb-10 leading-relaxed">
                We seek partnerships with brands that share our commitment to organic purity. Our wholesale programme offers tiered pricing, marketing support, and exclusive access to seasonal blends.
              </p>
              <ul className="space-y-6">
                {[
                  { icon: "⚡", title: "Priority Fulfilment", desc: "Fast, tracked shipping for our regular restaurant and retail partners." },
                  { icon: "🌿", title: "Sustainable Sourcing", desc: "100% organic certification and plastic-free packaging for your ESG goals." },
                  { icon: "🤝", title: "Dedicated Account Management", desc: "Personalised support for menu integration and custom sizing." },
                ].map((item) => (
                  <li key={item.title} className="flex items-start gap-4">
                    <span className="text-2xl">{item.icon}</span>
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
                      className="w-full bg-card-alt border border-border-subtle rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted focus:outline-none focus:border-brand-chocolate transition" />
                  </div>
                  <div>
                    <label className="block text-xs text-muted mb-2 font-medium">Business Type</label>
                    <select value={form.businessType} onChange={(e) => setForm({ ...form, businessType: e.target.value })}
                      className="w-full bg-card-alt border border-border-subtle rounded-xl px-4 py-3 text-sm text-foreground focus:outline-none focus:border-brand-chocolate transition">
                      <option>Retailer</option><option>Restaurant</option>
                      <option>Distributor</option><option>Other</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs text-muted mb-2 font-medium">Work Email</label>
                  <input type="email" placeholder="partner@vidalia.com" value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full bg-card-alt border border-border-subtle rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted focus:outline-none focus:border-brand-chocolate transition" />
                </div>
                <div>
                  <label className="block text-xs text-muted mb-2 font-medium">Tell us about your business</label>
                  <textarea rows={4} placeholder="Briefly describe your interest in Vidalia products..." value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full bg-card-alt border border-border-subtle rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted focus:outline-none focus:border-brand-chocolate transition resize-none" />
                </div>
                <button type="submit" className="w-full py-4 bg-brand-chocolate text-white rounded-full text-sm font-bold uppercase tracking-widest hover:bg-brand-gold transition-all">
                  Submit Application
                </button>
                <p className="text-xs text-center text-muted">Our team typically responds within 24–48 business hours.</p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="py-16 bg-background border-t border-border-subtle">
        <div className="max-w-[1440px] mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[["50+", "Global Partners"], ["100%", "Organic Certified"], ["24h", "Dispatch Guarantee"], ["6", "Iconic Blends"]].map(([v, l]) => (
              <div key={l} data-slide>
                <p className="text-3xl font-bold text-brand-chocolate mb-1">{v}</p>
                <p className="text-xs uppercase tracking-widest text-muted font-semibold">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
