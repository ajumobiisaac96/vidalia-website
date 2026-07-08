"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { useCart } from "@/context/CartContext";

const navLinks = [
  { label: "Shop", href: "/products" },
  { label: "About Us", href: "/about-us" },
  { label: "Wholesale", href: "/wholesale" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { setIsOpen: openCart, totalItems } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsMobileSearchOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={`fixed top-[40px] left-0 right-0 z-50 transition-all duration-300 bg-background ${
          scrolled ? "border-b border-border-subtle shadow-md" : "border-b border-border-subtle"
        }`}
      >
        {/* Top Row: Logo, Search, Icons */}
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20 gap-8">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center">
              <Link href="/" aria-label="Vidalia Home" className="flex items-center gap-1 sm:gap-2">
                <Image
                  src="/logo.png"
                  alt="Vidalia Logo"
                  width={180}
                  height={60}
                  className="object-contain h-10 sm:h-12 w-auto"
                  priority
                />
                <span className="font-extrabold text-xs sm:text-lg md:text-xl tracking-tight text-brand-chocolate uppercase">African Spice by VGE</span>
              </Link>
            </div>

            {/* Desktop Search Bar (Centered, expansive) */}
            <form onSubmit={(e) => { e.preventDefault(); window.location.href = '/products'; }} className="hidden md:flex flex-1 max-w-2xl relative">
              <input
                type="text"
                placeholder="Search for spices, blends, and more..."
                className="w-full bg-card-alt border-2 border-border-subtle rounded-full py-2.5 pl-5 pr-12 text-sm text-foreground focus:outline-none focus:border-brand-chocolate transition-colors"
              />
              <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-brand-chocolate p-1">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
                </svg>
              </button>
            </form>

            {/* Desktop Icons */}
            <div className="hidden md:flex items-center space-x-5">
              <Link href="/login" className="text-sm font-bold uppercase tracking-wider text-muted hover:text-brand-chocolate transition-colors">
                Log In
              </Link>
              <Link href="/register" className="text-sm font-bold uppercase tracking-wider text-white bg-brand-chocolate hover:bg-brand-gold px-5 py-2 rounded-full transition-colors">
                Register
              </Link>
              
              <button
                onClick={() => openCart(true)}
                className="relative text-foreground hover:text-brand-chocolate transition-colors p-1"
                aria-label="Open cart"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/>
                  <path d="M3 6h18"/>
                  <path d="M16 10a4 4 0 0 1-8 0"/>
                </svg>
                {totalItems > 0 && (
                  <span className="absolute -top-1.5 -right-2 bg-brand-gold text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-background">
                    {totalItems > 99 ? "99+" : totalItems}
                  </span>
                )}
              </button>
            </div>

            {/* Mobile Actions */}
            <div className="flex items-center md:hidden space-x-3">
              <button 
                onClick={() => { setIsMobileSearchOpen(!isMobileSearchOpen); setIsMobileMenuOpen(false); }} 
                className="text-foreground p-1 hover:text-brand-chocolate transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
                </svg>
              </button>
              <button onClick={() => openCart(true)} className="relative text-foreground p-1">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>
                </svg>
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-brand-gold text-white text-[10px] font-bold w-4.5 h-4.5 rounded-full flex items-center justify-center leading-none">
                    {totalItems}
                  </span>
                )}
              </button>
              <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-foreground p-1 focus:outline-none">
                <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  {isMobileMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Row: Navigation Links (Desktop only) */}
        <div className="hidden md:block border-t border-border-subtle bg-card-alt">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-center space-x-12 h-12">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-bold uppercase tracking-widest relative group transition-colors duration-200 ${
                    pathname === link.href ? "text-brand-chocolate" : "text-muted hover:text-brand-chocolate"
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute -bottom-3.5 left-0 h-[2px] bg-brand-gold transition-all duration-300 origin-left ${
                      pathname === link.href ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile Search Dropdown */}
        {isMobileSearchOpen && (
          <div className="md:hidden border-t border-border-subtle bg-background px-4 py-4 absolute w-full left-0 top-[80px] shadow-md animate-in slide-in-from-top-2">
            <form onSubmit={(e) => { e.preventDefault(); window.location.href = '/products'; }} className="relative">
              <input
                type="text"
                autoFocus
                placeholder="Search for spices, blends..."
                className="w-full bg-card-alt border border-border-subtle rounded-full py-3 pl-5 pr-12 text-sm text-foreground focus:outline-none focus:border-brand-chocolate transition-colors shadow-sm"
              />
              <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-muted p-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
              </button>
            </form>
          </div>
        )}
      </header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 top-[120px] bg-background z-40 flex flex-col overflow-y-auto">

          <div className="flex flex-col px-6 pt-4 pb-10 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`text-xl font-bold py-4 border-b border-border-subtle transition-colors ${
                  pathname === link.href ? "text-brand-chocolate" : "text-foreground hover:text-brand-chocolate"
                }`}
              >
                {link.label}
              </Link>
            ))}
            
            {/* Mobile Auth Links */}
            <div className="pt-8 flex flex-col gap-4">
              <Link 
                href="/login" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full py-3.5 border-2 border-brand-chocolate text-brand-chocolate rounded-full font-bold text-center uppercase tracking-widest"
              >
                Log In
              </Link>
              <Link 
                href="/register" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full py-3.5 bg-brand-chocolate text-white rounded-full font-bold text-center uppercase tracking-widest"
              >
                Create Account
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
