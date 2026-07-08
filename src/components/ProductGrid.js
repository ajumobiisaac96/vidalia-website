"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useLayoutEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useCart } from "@/context/CartContext";
import { products, heatColors } from "@/lib/products";
import { isLoggedIn } from "@/lib/auth";

gsap.registerPlugin(ScrollTrigger);

function StarRating({ rating }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className={`w-3.5 h-3.5 ${star <= Math.round(rating) ? "text-brand-gold" : "text-border-subtle"} fill-current`}
          viewBox="0 0 24 24"
        >
          <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
        </svg>
      ))}
      <span className="text-[11px] text-muted ml-1 font-medium">({rating})</span>
    </div>
  );
}

function ProductCard({ product }) {
  const { addToCart } = useCart();
  const router = useRouter();
  const [added, setAdded] = useState(false);
  const heat = heatColors[product.heatLevel];

  const handleAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isLoggedIn()) {
      toast.info("Please log in to add items to your cart.");
      router.push("/login");
      return;
    }
    addToCart(product, product.variants[0], 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group bg-card dark:bg-card rounded-2xl border border-border-subtle shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden"
      data-slide-product
    >
      {/* Image area */}
      <div className="relative w-full aspect-square bg-[#F9F5EC] dark:bg-[#111] overflow-hidden flex items-center justify-center p-8">
        {/* Label badge */}
        <div className="absolute top-3 left-3 z-10 bg-brand-gold text-white text-[10px] uppercase font-bold tracking-widest py-1 px-3 rounded-full">
          {product.label}
        </div>

        {/* Heat badge */}
        <div className={`absolute top-3 right-3 z-10 flex items-center gap-1 text-[10px] font-bold px-2.5 py-1 rounded-full ${heat.bg} ${heat.text}`}>
          <span className={`w-1.5 h-1.5 rounded-full ${heat.dot}`} />
          {product.heatLevel}
        </div>

        {/* Out of stock overlay */}
        {!product.inStock && (
          <div className="absolute inset-0 bg-background/60 z-20 flex items-center justify-center">
            <span className="text-sm font-bold text-muted border border-border-subtle bg-card px-4 py-2 rounded-full">
              Out of Stock
            </span>
          </div>
        )}

        <div className={`relative w-full h-full mix-blend-multiply dark:mix-blend-screen transition-transform duration-500 group-hover:scale-110 ${product.filterClass}`}>
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-contain relative z-0"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          />
        </div>
      </div>

      {/* Info area */}
      <div className="flex flex-col flex-1 p-5">
        <p className="text-[10px] font-semibold uppercase tracking-widest text-brand-gold mb-1.5">
          {product.category}
        </p>
        <h3 className="text-base font-bold text-foreground leading-tight group-hover:text-brand-chocolate transition-colors mb-2">
          {product.name}
        </h3>
        <StarRating rating={product.rating} />
        <p className="text-xs text-muted mt-1 mb-3">({product.reviewCount} reviews)</p>

        {/* Price + CTA */}
        <div className="mt-auto flex items-center justify-between pt-4 border-t border-border-subtle/50">
          <div>
            <p className="text-lg font-bold text-foreground">
              ${product.price}
              <span className="text-xs font-medium text-muted ml-1 line-through">${product.comparePrice}</span>
            </p>
            <p className="text-[10px] text-muted">{product.variants[0].label}</p>
          </div>
          <button
            onClick={handleAdd}
            disabled={!product.inStock}
            className={`flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-bold transition-all shadow-md uppercase tracking-wide ${
              added
                ? "bg-green-600 text-white scale-95"
                : "bg-brand-chocolate text-white hover:bg-brand-gold hover:-translate-y-0.5"
            }`}
            aria-label={`Add ${product.name} to cart`}
          >
            {added ? (
              <>
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                Added!
              </>
            ) : (
              <>
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                Add
              </>
            )}
          </button>
        </div>
      </div>
    </Link>
  );
}

export default function ProductGrid({ limit }) {
  const containerRef = useRef(null);
  const displayProducts = limit ? products.slice(0, limit) : products;

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray("[data-slide-product]").forEach((el, index) => {
        gsap.fromTo(
          el,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            delay: index * 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              toggleActions: "play none none none",
            },
          }
        );
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-5 md:gap-6"
    >
      {displayProducts.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
