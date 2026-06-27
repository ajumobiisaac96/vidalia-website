"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { toast } from "react-toastify";

export default function Navbar() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleShopClick = (e) => {
    e.preventDefault();
    toast.info("We are currently setting up our shop. Check back later!");
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background border-b border-border-subtle">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/">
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
              href="/products" 
              className={`text-lg font-medium relative group transition-opacity ${pathname === "/products" ? "opacity-100" : "hover:opacity-70"}`}
            >
              Products
              <span className={`absolute -bottom-1 left-0 w-full h-[2px] bg-foreground transition-transform duration-300 origin-left ${pathname === "/products" ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`}></span>
            </Link>
            <Link 
              href="/story" 
              className={`text-lg font-medium relative group transition-opacity ${pathname === "/story" ? "opacity-100" : "hover:opacity-70"}`}
            >
              Story
              <span className={`absolute -bottom-1 left-0 w-full h-[2px] bg-foreground transition-transform duration-300 origin-left ${pathname === "/story" ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`}></span>
            </Link>
          </div>

          {/* Theme Toggle & Shop Now (Desktop) */}
          <div className="hidden md:flex items-center space-x-6">
            {mounted && (
              <button 
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
                aria-label="Toggle Dark Mode"
              >
                {theme === "dark" ? (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
                ) : (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path></svg>
                )}
              </button>
            )}
            <button onClick={handleShopClick} className="bg-foreground text-background px-8 py-3 rounded-full text-base font-bold hover:opacity-80 transition-opacity">
              SHOP NOW
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden space-x-4">
            {mounted && (
              <button 
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="p-2"
              >
                {theme === "dark" ? "☀️" : "🌙"}
              </button>
            )}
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
            <Link href="/products" className="text-3xl font-medium hover:opacity-70" onClick={() => setIsMobileMenuOpen(false)}>
              Products
            </Link>
            <Link href="/story" className="text-3xl font-medium hover:opacity-70" onClick={() => setIsMobileMenuOpen(false)}>
              Story
            </Link>
          </div>
          <div className="px-8 mt-auto">
            <button onClick={(e) => { setIsMobileMenuOpen(false); handleShopClick(e); }} className="block w-full text-center bg-foreground text-background px-8 py-4 rounded-full text-lg font-bold">
              SHOP NOW
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
