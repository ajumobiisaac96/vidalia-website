import { Manrope } from "next/font/google";
import Link from "next/link";
import Image from "next/image";
import "../globals.css";

const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"] });

export const metadata = {
  title: "Account | Vidalia",
  description: "Sign in or create your Vidalia account.",
};

export default function AuthLayout({ children }) {
  return (
    <html lang="en" className={`${manrope.variable} antialiased`}>
      <body className="min-h-screen bg-[#F9F5EC] text-foreground flex flex-col">
        {/* Auth Top Bar */}
        <header className="fixed top-0 left-0 right-0 z-50 bg-[#F9F5EC]/90 backdrop-blur-sm border-b border-black/10">
          <div className="max-w-[1440px] mx-auto px-6 h-16 flex items-center justify-between">
            <Link href="/">
              <Image src="/logo.png" alt="Vidalia" width={140} height={50} className="h-10 w-auto object-contain" priority />
            </Link>
            <Link href="/products" className="text-sm font-bold text-foreground/60 hover:text-brand-chocolate transition-colors">
              Continue Shopping →
            </Link>
          </div>
        </header>

        <main className="flex-grow flex flex-col items-center justify-center pt-20 pb-10">
          {children}
        </main>

        {/* Minimal Footer */}
        <footer className="py-6 text-center text-xs text-muted border-t border-black/10">
          <p>© {new Date().getFullYear()} Vidalia Global Enterprises · <Link href="/products" className="hover:text-brand-chocolate">Shop</Link> · <Link href="/about-us" className="hover:text-brand-chocolate">About Us</Link></p>
        </footer>
      </body>
    </html>
  );
}
