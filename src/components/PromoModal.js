"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

export default function PromoModal() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Disabled sessionStorage check so the modal shows up during preview
    const t = setTimeout(() => setIsOpen(true), 1500);
    return () => clearTimeout(t);
  }, []);

  const close = () => {
    setIsOpen(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={close} />

      {/* Vertical Modal */}
      <div className="relative w-full max-w-sm rounded-3xl overflow-hidden shadow-2xl flex flex-col animate-scale-up">

        {/* Close */}
        <button
          onClick={close}
          className="absolute top-4 right-4 z-20 w-9 h-9 bg-black/40 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-black/60 transition-colors"
          aria-label="Close"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Top Image — 60% of modal */}
        <div className="relative w-full h-72 sm:h-80">
          <Image
            src="/images/pouch_black_vge.png"
            alt="Vidalia Bonanza"
            fill
            className="object-cover"
            priority
          />
          {/* Gold badge */}
          <div className="absolute top-5 left-5 bg-brand-gold text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full shadow-lg">
            🔥 Limited Offer
          </div>
        </div>

        {/* Bottom Content */}
        <div className="bg-background px-7 py-8 text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-gold mb-2">Bonanza Deal</p>
          <h2 className="text-2xl font-bold text-brand-chocolate mb-2 leading-tight">
            Save 25% Today
          </h2>
          <p className="text-sm text-foreground/60 mb-6">
            Master Chef Bundle — all 6 blends delivered.
          </p>
          <Link
            href="/products"
            onClick={close}
            className="block w-full py-3.5 bg-brand-chocolate text-white rounded-full text-sm font-bold shadow-lg hover:bg-brand-gold transition-all uppercase tracking-widest"
          >
            Shop the Bundle →
          </Link>
          <button onClick={close} className="mt-4 text-xs text-muted hover:text-foreground transition-colors">
            No thanks
          </button>
        </div>
      </div>
    </div>
  );
}
