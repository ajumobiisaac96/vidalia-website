"use client";
import Image from "next/image";
import { useRef, useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const products = [
  {
    id: 1,
    name: "Mini Hot Suya Pepper",
    price: "$20",
    label: "Bestseller",
    image: "/images/suya_mini_bowl.webp",
    filterClass: ""
  },
  {
    id: 2,
    name: "Medium Hot Suya Pepper",
    price: "$30",
    label: "100% Organic",
    image: "/images/suya_medium_bowl.webp",
    filterClass: ""
  },
  {
    id: 3,
    name: "Maxi Hot Suya Pepper",
    price: "$24",
    label: "Spicy",
    image: "/images/suya_maxi_bowl.webp",
    filterClass: ""
  },
  {
    id: 4,
    name: "Mini Hot Pepper Soup Spice",
    price: "$20",
    label: "New",
    image: "/images/suya_mini_bowl.webp",
    filterClass: "hue-rotate-[20deg] brightness-[0.8] saturate-[1.2]"
  },
  {
    id: 5,
    name: "Medium Hot Pepper Soup Spice",
    price: "$30",
    label: "Trending",
    image: "/images/suya_medium_bowl.webp",
    filterClass: "hue-rotate-[20deg] brightness-[0.8] saturate-[1.2]"
  },
  {
    id: 6,
    name: "Maxi Hot Pepper Soup Spice",
    price: "$24",
    label: "100% Organic",
    image: "/images/suya_maxi_bowl.webp",
    filterClass: "hue-rotate-[20deg] brightness-[0.8] saturate-[1.2]"
  }
];

export default function ProductGrid() {
  const containerRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray("[data-slide-product]").forEach((el, index) => {
        gsap.fromTo(
          el,
          { y: 80, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.1,
            delay: index * 0.15,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 overflow-hidden">
      {products.map((product) => (
        <div key={product.id} className="bg-card dark:bg-card-alt rounded-3xl p-6 border border-border-subtle shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col h-full relative" data-slide-product>
          <div className="absolute top-6 left-6 z-10 bg-brand-gold text-white text-[10px] uppercase font-bold tracking-widest py-1 px-3 rounded-full">
            {product.label}
          </div>
          <div className="relative w-full aspect-[4/3] mb-6 bg-[#F9F5EC] dark:bg-[#111] rounded-2xl flex items-center justify-center overflow-hidden p-6">
            <div className={`relative w-full h-full mix-blend-multiply dark:mix-blend-screen transition-transform duration-500 group-hover:scale-110 ${product.filterClass}`}>
              <Image src={product.image} alt={product.name} fill className="object-contain" sizes="(max-width: 768px) 100vw, 33vw" />
            </div>
          </div>
          <div className="flex flex-col flex-1">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted mb-2">African Spice by VGE</p>
            <h3 className="text-xl md:text-[22px] font-bold text-foreground leading-tight group-hover:text-brand-chocolate transition-colors">
              {product.name}
            </h3>
            
            {/* Rating Stars */}
            <div className="flex items-center gap-1 mt-2 mb-4">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-4 h-4 text-brand-gold fill-current" viewBox="0 0 24 24">
                  <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
                </svg>
              ))}
              <span className="text-xs text-muted ml-1 font-medium">(4.9)</span>
            </div>

            <div className="mt-auto flex items-center justify-between pt-4 border-t border-border-subtle/50">
              <p className="text-2xl font-bold text-foreground">{product.price}<span className="text-sm font-medium text-muted">/1kg</span></p>
              <button className="flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-brand-chocolate text-white hover:bg-brand-gold hover:-translate-y-1 transition-all shadow-md text-sm font-bold">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
