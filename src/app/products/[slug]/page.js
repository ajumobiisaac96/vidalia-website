"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useRef, useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useCart } from "@/context/CartContext";
import { products, getProductBySlug, heatColors } from "@/lib/products";
import { notFound, useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { isLoggedIn } from "@/lib/auth";

gsap.registerPlugin(ScrollTrigger);

function StarRating({ rating, count, size = "md" }) {
  const s = size === "lg" ? "w-5 h-5" : "w-4 h-4";
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg key={star} className={`${s} ${star <= Math.round(rating) ? "text-brand-gold" : "text-border-subtle"} fill-current`} viewBox="0 0 24 24">
          <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
        </svg>
      ))}
      {count && <span className="text-sm text-muted ml-2 font-medium">{rating} · {count} reviews</span>}
    </div>
  );
}

import { use } from "react";

export default function ProductDetailPage({ params: paramsPromise }) {
  const params = use(paramsPromise);
  const product = getProductBySlug(params.slug);
  if (!product) notFound();

  const { addToCart } = useCart();
  const router = useRouter();
  const [selectedVariant, setSelectedVariant] = useState(product.variants[0]);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [activeTab, setActiveTab] = useState("about");
  const rootRef = useRef(null);
  const heat = heatColors[product.heatLevel];

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray("[data-slide]").forEach((el, i) => {
        gsap.fromTo(el, { y: 40, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.8, delay: i * 0.1,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 88%", toggleActions: "play none none none" },
        });
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  const handleAddToCart = () => {
    if (!isLoggedIn()) {
      toast.info("Please log in to add items to your cart.");
      router.push("/login");
      return;
    }
    addToCart(product, { ...selectedVariant }, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  // Related products (others in same category)
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 3);

  return (
    <div ref={rootRef} className="min-h-screen bg-background pt-[140px] md:pt-[180px]">

      {/* Breadcrumb */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <nav className="flex items-center gap-2 text-xs text-muted">
          <Link href="/" className="hover:text-foreground transition-colors">Home</Link>
          <span>/</span>
          <Link href="/products" className="hover:text-foreground transition-colors">Shop</Link>
          <span>/</span>
          <span className="text-foreground font-medium">{product.name}</span>
        </nav>
      </div>

      {/* Main Product Section */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">

          {/* Left: Product Image */}
          <div className="flex flex-col gap-4">
            <div className="relative w-full aspect-square bg-[#F9F5EC] dark:bg-[#111] rounded-3xl overflow-hidden border border-border-subtle shadow-xl flex items-center justify-center p-12">
              <div className={`relative w-full h-full mix-blend-multiply dark:mix-blend-screen ${product.filterClass}`}>
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-contain drop-shadow-2xl"
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              {/* Heat badge overlay */}
              <div className={`absolute top-5 left-5 flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full ${heat.bg} ${heat.text}`}>
                <span className={`w-2 h-2 rounded-full ${heat.dot}`} />
                {product.heatLevel} Heat
              </div>
            </div>

            {/* Taste Notes pills */}
            <div className="flex flex-wrap gap-2">
              {product.tasteNotes.map((note) => (
                <span key={note} className="px-3 py-1.5 rounded-full bg-card border border-border-subtle text-xs font-semibold text-foreground/70">
                  {note}
                </span>
              ))}
            </div>
          </div>

          {/* Right: Product Details */}
          <div className="flex flex-col">
            {/* Category + Label */}
            <div className="flex items-center gap-3 mb-3">
              <span className="text-xs font-bold uppercase tracking-widest text-brand-gold">{product.category}</span>
              <span className="h-3 w-px bg-border-subtle" />
              <span className="text-xs font-bold uppercase tracking-widest text-muted">{product.label}</span>
            </div>

            {/* Product name */}
            <h1 className="text-3xl md:text-4xl font-bold text-brand-chocolate leading-tight mb-2">
              {product.name}
            </h1>
            <p className="text-base text-foreground/60 font-medium mb-4">{product.tagline}</p>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-6">
              <StarRating rating={product.rating} count={product.reviewCount} size="lg" />
            </div>

            {/* Price */}
            <div className="flex items-end gap-3 mb-8">
              <p className="text-4xl font-bold text-foreground">${selectedVariant.price}</p>
              <p className="text-xl font-medium text-muted line-through mb-0.5">${product.comparePrice}</p>
              <span className="mb-1 bg-green-100 text-green-800 text-xs font-bold px-2.5 py-1 rounded-full">
                Save ${product.comparePrice - selectedVariant.price}
              </span>
            </div>

            {/* Variant Selector */}
            <div className="mb-6">
              <p className="text-sm font-bold text-foreground mb-3">
                Size: <span className="text-brand-chocolate">{selectedVariant.label}</span>
              </p>
              <div className="flex flex-wrap gap-3">
                {product.variants.map((v) => (
                  <button
                    key={v.label}
                    onClick={() => setSelectedVariant(v)}
                    className={`px-4 py-2.5 rounded-xl border-2 text-sm font-bold transition-all ${
                      selectedVariant.label === v.label
                        ? "border-brand-chocolate bg-brand-chocolate text-white"
                        : "border-border-subtle text-foreground hover:border-brand-chocolate"
                    }`}
                  >
                    {v.label}
                    <span className="block text-xs font-medium opacity-70">${v.price}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity + Add to Cart */}
            <div className="flex items-center gap-4 mb-6">
              {/* Qty control */}
              <div className="flex items-center border-2 border-border-subtle rounded-xl overflow-hidden">
                <button
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  className="w-11 h-11 flex items-center justify-center text-muted hover:text-foreground hover:bg-card-alt transition-colors text-xl font-bold"
                >
                  −
                </button>
                <span className="px-4 text-base font-bold text-foreground">{qty}</span>
                <button
                  onClick={() => setQty(qty + 1)}
                  className="w-11 h-11 flex items-center justify-center text-muted hover:text-foreground hover:bg-card-alt transition-colors text-xl font-bold"
                >
                  +
                </button>
              </div>

              {/* Add to cart */}
              <button
                onClick={handleAddToCart}
                className={`flex-1 py-3.5 rounded-xl font-bold text-xs sm:text-sm uppercase tracking-widest transition-all shadow-lg flex items-center justify-center gap-2 whitespace-nowrap ${
                  added
                    ? "bg-green-600 text-white"
                    : "bg-brand-chocolate hover:bg-brand-gold text-white"
                }`}
              >
                {added ? (
                  <>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                    Added to Cart!
                  </>
                ) : (
                  <>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    Add to Cart — ${(selectedVariant.price * qty).toFixed(2)}
                  </>
                )}
              </button>
            </div>

            {/* WhatsApp Order */}
            <a
              href={`https://wa.me/2347057952004?text=Hi! I'd like to order ${qty}x ${product.name} (${selectedVariant.label})`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2.5 w-full py-3.5 rounded-xl border-2 border-[#25D366] text-[#25D366] font-bold text-sm hover:bg-[#25D366] hover:text-white transition-all mb-8"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
              </svg>
              Order via WhatsApp
            </a>

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-3 border-t border-border-subtle pt-6">
              {[
                { 
                  icon: <svg className="w-5 h-5 text-green-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg>, 
                  text: "100% Natural" 
                },
                { 
                  icon: <svg className="w-5 h-5 text-brand-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" /></svg>, 
                  text: "24h Dispatch" 
                },
                { 
                  icon: <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>, 
                  text: "Eco Packaging" 
                },
              ].map((b) => (
                <div key={b.text} className="flex flex-col items-center gap-2 text-center">
                  <span className="flex items-center justify-center w-10 h-10 rounded-full bg-card-alt border border-border-subtle">{b.icon}</span>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-muted">{b.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Tabs: About / Ingredients / Reviews */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        {/* Tab navigation */}
        <div className="flex border-b border-border-subtle mb-10 gap-1 overflow-x-auto">
          {[
            { key: "about", label: "About This Spice" },
            { key: "details", label: "Ingredients & Origin" },
            { key: "reviews", label: `Reviews (${product.reviewCount})` },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-5 py-3.5 text-sm font-bold whitespace-nowrap border-b-2 transition-all -mb-px ${
                activeTab === tab.key
                  ? "border-brand-chocolate text-brand-chocolate"
                  : "border-transparent text-muted hover:text-foreground"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* About Tab */}
        {activeTab === "about" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start" data-slide>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-brand-gold mb-4">About This Product</p>
              <p className="text-foreground/75 leading-relaxed text-base mb-6">{product.aboutProduct}</p>
              <p className="text-xs font-bold uppercase tracking-widest text-muted mb-3">Perfect For</p>
              <div className="flex flex-wrap gap-2">
                {product.perfectFor.map((use) => (
                  <span key={use} className="px-3 py-1.5 bg-card border border-border-subtle rounded-full text-xs font-semibold text-foreground/70">
                    {use}
                  </span>
                ))}
              </div>
            </div>
            <div className="bg-card-alt rounded-2xl border border-border-subtle p-8">
              <p className="text-xs font-bold uppercase tracking-widest text-brand-gold mb-6">Product Specs</p>
              <dl className="space-y-4">
                {[
                  ["Origin", product.origin],
                  ["Heat Level", product.heatLevel],
                  ["Category", product.category],
                  ["Shelf Life", product.shelfLife],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between items-start">
                    <dt className="text-sm text-muted font-semibold">{k}</dt>
                    <dd className="text-sm font-bold text-foreground text-right max-w-[60%]">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        )}

        {/* Ingredients Tab */}
        {activeTab === "details" && (
          <div className="max-w-3xl" data-slide>
            <p className="text-xs font-bold uppercase tracking-widest text-brand-gold mb-4">Full Ingredients</p>
            <p className="text-foreground/75 leading-relaxed text-base mb-8 bg-card-alt border border-border-subtle rounded-2xl p-6">
              {product.ingredients}
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-card border border-border-subtle rounded-2xl p-6">
                <p className="text-2xl font-bold text-brand-gold mb-1">100%</p>
                <p className="text-xs font-bold uppercase tracking-widest text-muted">Natural — No Preservatives</p>
              </div>
              <div className="bg-card border border-border-subtle rounded-2xl p-6">
                <p className="text-2xl font-bold text-brand-gold mb-1">0%</p>
                <p className="text-xs font-bold uppercase tracking-widest text-muted">Artificial Additives</p>
              </div>
            </div>
          </div>
        )}

        {/* Reviews Tab */}
        {activeTab === "reviews" && (
          <div data-slide>
            <div className="flex items-center gap-6 mb-8">
              <div className="text-center">
                <p className="text-6xl font-bold text-brand-chocolate">{product.rating}</p>
                <StarRating rating={product.rating} size="lg" />
                <p className="text-xs text-muted mt-1">{product.reviewCount} verified reviews</p>
              </div>
              <div className="flex-1 space-y-2">
                {[5, 4, 3, 2, 1].map((star) => {
                  const pct = star === 5 ? 78 : star === 4 ? 17 : star === 3 ? 4 : 1;
                  return (
                    <div key={star} className="flex items-center gap-3 text-xs">
                      <span className="text-muted w-4 text-right">{star}</span>
                      <svg className="w-3 h-3 text-brand-gold fill-current" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                      <div className="flex-1 bg-card-alt rounded-full h-2">
                        <div className="h-2 rounded-full bg-brand-gold" style={{ width: `${pct}%` }} />
                      </div>
                      <span className="text-muted w-8">{pct}%</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="space-y-6">
              {product.reviews.map((review, i) => (
                <div key={i} className="bg-card border border-border-subtle rounded-2xl p-6">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-brand-gold/20 flex items-center justify-center text-brand-chocolate font-bold text-sm">
                        {review.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-foreground">{review.name}</p>
                        <p className="text-xs text-muted">Verified Purchase</p>
                      </div>
                    </div>
                    <StarRating rating={review.stars} />
                  </div>
                  <p className="text-sm text-foreground/75 leading-relaxed">"{review.text}"</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="bg-[#F9F5EC] dark:bg-[#111] py-16 border-t border-border-subtle" data-slide>
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-10">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-brand-gold mb-2">More Like This</p>
                <h2 className="text-2xl md:text-3xl font-bold text-brand-chocolate">You Might Also Love</h2>
              </div>
              <Link href="/products" className="text-sm font-bold text-foreground/60 hover:text-brand-chocolate transition-colors flex items-center gap-1">
                View all
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
              {related.map((p) => {
                const RelatedHeat = heatColors[p.heatLevel];
                return (
                  <Link
                    key={p.id}
                    href={`/products/${p.slug}`}
                    className="group bg-card rounded-2xl border border-border-subtle shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col"
                  >
                    <div className="relative w-full aspect-square bg-[#F9F5EC] dark:bg-[#111] flex items-center justify-center p-8">
                      <div className={`absolute top-3 right-3 flex items-center gap-1 text-[10px] font-bold px-2.5 py-1 rounded-full ${RelatedHeat.bg} ${RelatedHeat.text}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${RelatedHeat.dot}`} />
                        {p.heatLevel}
                      </div>
                      <div className={`relative w-full h-full mix-blend-multiply dark:mix-blend-screen transition-transform duration-500 group-hover:scale-110 ${p.filterClass}`}>
                        <Image src={p.image} alt={p.name} fill className="object-contain" sizes="33vw" />
                      </div>
                    </div>
                    <div className="p-4">
                      <p className="text-sm font-bold text-foreground mb-1">{p.name}</p>
                      <p className="text-base font-bold text-foreground">${p.price}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
