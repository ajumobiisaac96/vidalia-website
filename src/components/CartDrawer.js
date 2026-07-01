"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function CartDrawer() {
  const { items, isOpen, setIsOpen, removeFromCart, updateQty, subtotal, totalItems, clearCart } = useCart();

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[200]"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-[420px] bg-card z-[201] flex flex-col shadow-2xl transition-transform duration-500 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-border-subtle">
          <div>
            <h2 className="text-lg font-bold text-foreground">Your Cart</h2>
            <p className="text-xs text-muted mt-0.5">{totalItems} item{totalItems !== 1 ? "s" : ""}</p>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-card-alt transition-colors text-muted hover:text-foreground"
            aria-label="Close cart"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-5">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center gap-4 py-20">
              <div className="w-16 h-16 rounded-full bg-card-alt flex items-center justify-center text-brand-gold">
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
              </div>
              <p className="font-bold text-foreground">Your cart is empty</p>
              <p className="text-sm text-muted">Add some of our authentic African spices to get started.</p>
              <Link
                href="/products"
                onClick={() => setIsOpen(false)}
                className="mt-2 px-6 py-3 bg-brand-chocolate text-white rounded-full text-sm font-bold hover:bg-brand-gold transition-colors"
              >
                Shop Now
              </Link>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.key} className="flex gap-4 bg-card-alt rounded-2xl p-4 border border-border-subtle">
                <div className="relative w-16 h-16 flex-shrink-0 bg-[#F9F5EC] rounded-xl overflow-hidden border border-border-subtle">
                  <Image
                    src={item.product.image}
                    alt={item.product.name}
                    fill
                    className={`object-contain p-2 ${item.product.filterClass}`}
                    sizes="64px"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-foreground leading-tight truncate">{item.product.name}</p>
                  <p className="text-xs text-muted mt-0.5">{item.variant.label}</p>
                  <div className="flex items-center justify-between mt-3">
                    {/* Qty controls */}
                    <div className="flex items-center border border-border-subtle rounded-full overflow-hidden">
                      <button
                        onClick={() => updateQty(item.key, item.qty - 1)}
                        className="w-8 h-8 flex items-center justify-center text-muted hover:text-foreground hover:bg-card transition-colors text-lg leading-none"
                      >−</button>
                      <span className="px-3 text-sm font-bold text-foreground">{item.qty}</span>
                      <button
                        onClick={() => updateQty(item.key, item.qty + 1)}
                        className="w-8 h-8 flex items-center justify-center text-muted hover:text-foreground hover:bg-card transition-colors text-lg leading-none"
                      >+</button>
                    </div>
                    <p className="text-sm font-bold text-foreground">${(item.variant.price * item.qty).toFixed(2)}</p>
                  </div>
                </div>
                <button
                  onClick={() => removeFromCart(item.key)}
                  className="self-start text-muted hover:text-red-500 transition-colors mt-1 flex-shrink-0"
                  aria-label="Remove item"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/></svg>
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-border-subtle px-6 py-6 space-y-4 bg-card">
            {/* Free shipping notice */}
            <div className="bg-brand-gold/10 border border-brand-gold/30 rounded-xl px-4 py-3 text-xs text-brand-chocolate font-semibold flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="16" height="13" x="1" y="9" rx="2" ry="2"/><path d="M16 9V5a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v4"/><path d="m7.5 17 1.5-1.5L7.5 14"/></svg>
              {subtotal >= 75 ? "🎉 You qualify for free shipping!" : `Add $${(75 - subtotal).toFixed(2)} more for free shipping`}
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted font-semibold">Subtotal</span>
              <span className="text-xl font-bold text-foreground">${subtotal.toFixed(2)}</span>
            </div>
            <p className="text-xs text-muted text-center">Taxes and shipping calculated at checkout.</p>
            <Link
              href="/checkout"
              onClick={() => setIsOpen(false)}
              className="block w-full py-4 bg-brand-chocolate hover:bg-brand-gold text-white text-center rounded-full font-bold text-sm uppercase tracking-widest transition-colors shadow-lg"
            >
              Proceed to Checkout
            </Link>
            <button
              onClick={() => setIsOpen(false)}
              className="block w-full py-3 text-center text-sm text-muted hover:text-foreground transition-colors font-medium"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </>
  );
}
