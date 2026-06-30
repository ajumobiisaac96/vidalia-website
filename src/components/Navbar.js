"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { toast } from "react-toastify";

export default function Navbar() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  const handleSmoothScroll = (e, targetId) => {
    if (pathname === "/") {
      e.preventDefault();
      const target = document.getElementById(targetId);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
      setIsMobileMenuOpen(false);
    }
  };

  useEffect(() => {
    setMounted(true);
  }, []);

  // Removed handleShopClick as it's now a direct link

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background border-b border-border-subtle shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/#hero" onClick={(e) => handleSmoothScroll(e, "hero")}>
              <Image
                src="/logo.png"
                alt="Vidalia Logo"
                width={200}
                height={70}
                className="object-contain h-14 w-auto dark:invert"
                priority
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center justify-center space-x-12 flex-1">
            <Link 
              href="/#collections" 
              onClick={(e) => handleSmoothScroll(e, "collections")}
              className={`text-lg font-medium relative group transition-opacity ${pathname === "/#collections" ? "opacity-100" : "hover:opacity-70"}`}
            >
              Products
              <span className={`absolute -bottom-1 left-0 w-full h-[2px] bg-foreground transition-transform duration-300 origin-left ${pathname === "/#collections" ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`}></span>
            </Link>
            <Link 
              href="/about-us" 
              className={`text-lg font-medium relative group transition-opacity ${pathname === "/about-us" ? "opacity-100" : "hover:opacity-70"}`}
            >
              About Us
              <span className={`absolute -bottom-1 left-0 w-full h-[2px] bg-foreground transition-transform duration-300 origin-left ${pathname === "/about-us" ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`}></span>
            </Link>
          </div>

          {/* Shop Now (Desktop) */}
          <div className="hidden md:flex items-center space-x-6">
            <Link href="/products" className="bg-foreground text-background px-8 py-3 rounded-full text-base font-bold hover:opacity-80 transition-opacity">
              SHOP NOW
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden space-x-4">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="hover:opacity-70 focus:outline-none"
            >
              <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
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

      {/* Full Screen Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 top-16 bg-background z-40 flex flex-col justify-between pb-10">
          <div className="flex flex-col items-center justify-center space-y-8 pt-20">
            <Link href="/#collections" className="text-3xl font-medium hover:opacity-70" onClick={(e) => handleSmoothScroll(e, "collections")}>
              Products
            </Link>
            <Link href="/about-us" className="text-3xl font-medium hover:opacity-70" onClick={() => setIsMobileMenuOpen(false)}>
              About Us
            </Link>
          </div>
          <div className="px-8 mt-auto">
            <Link href="/products" onClick={() => setIsMobileMenuOpen(false)} className="block w-full text-center bg-foreground text-background px-8 py-4 rounded-full text-lg font-bold">
              SHOP NOW
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
