"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";

function FieldError({ message }) {
  if (!message) return null;
  return (
    <p className="text-red-500 text-xs font-semibold mt-1.5 flex items-center gap-1">
      <svg className="w-3 h-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
      </svg>
      {message}
    </p>
  );
}

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!email.trim()) {
      errs.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errs.email = "Please enter a valid email address.";
    }
    if (!password) {
      errs.password = "Password is required.";
    } else if (password.length < 6) {
      errs.password = "Password must be at least 6 characters.";
    }
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setIsLoading(true);
    sessionStorage.setItem("auth_user", JSON.stringify({ email, name: email.split("@")[0] }));
    setTimeout(() => {
      setIsLoading(false);
      router.push("/");
    }, 1000);
  };

  const inputClass = (field) =>
    `w-full px-4 py-3.5 bg-[#F9F5EC] border rounded-xl text-sm focus:outline-none focus:border-brand-chocolate transition-colors placeholder:text-black/30 ${
      errors[field] ? "border-red-400 bg-red-50/50" : "border-black/10"
    }`;

  return (
    <div className="w-full max-w-md px-4">
      {/* Card */}
      <div className="bg-white rounded-3xl border border-black/10 shadow-xl overflow-hidden">
        {/* Top Brand Strip */}
        <div className="bg-brand-chocolate px-8 pt-8 pb-6 text-center">
          <p className="text-brand-gold text-xs font-bold uppercase tracking-widest mb-1">Welcome Back</p>
          <h1 className="text-2xl font-bold text-white">Sign in to Vidalia</h1>
          <p className="text-white/60 text-sm mt-1">Your spice journey continues here.</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} noValidate className="px-8 py-8 space-y-5">
          <div>
            <label className="block text-xs font-bold text-brand-chocolate uppercase tracking-wider mb-2">Email Address</label>
            <input
              type="email"
              inputMode="email"
              autoComplete="email"
              value={email}
              onChange={(e) => { setEmail(e.target.value); if (errors.email) setErrors((p) => ({ ...p, email: "" })); }}
              placeholder="you@example.com"
              className={inputClass("email")}
            />
            <FieldError message={errors.email} />
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="block text-xs font-bold text-brand-chocolate uppercase tracking-wider">Password</label>
              <Link href="#" className="text-xs text-brand-gold hover:underline font-semibold">Forgot?</Link>
            </div>
            <div className="relative">
              <input
                type={showPass ? "text" : "password"}
                autoComplete="current-password"
                value={password}
                onChange={(e) => { setPassword(e.target.value); if (errors.password) setErrors((p) => ({ ...p, password: "" })); }}
                placeholder="••••••••"
                className={`${inputClass("password")} pr-12`}
              />
              <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-4 top-1/2 -translate-y-1/2 text-muted hover:text-foreground transition-colors">
                {showPass ? (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" /></svg>
                ) : (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                )}
              </button>
            </div>
            <FieldError message={errors.password} />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-4 bg-brand-chocolate text-white font-bold rounded-xl hover:bg-brand-gold transition-colors flex items-center justify-center gap-2 disabled:opacity-70 mt-2 uppercase tracking-widest text-sm"
          >
            {isLoading ? (
              <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>
            ) : "Sign In"}
          </button>

          {/* Social divider */}
          <div className="relative flex items-center gap-4">
            <div className="flex-1 h-px bg-black/10" />
            <span className="text-xs text-muted font-semibold">or continue with</span>
            <div className="flex-1 h-px bg-black/10" />
          </div>

          {/* Social buttons */}
          <div className="grid grid-cols-2 gap-3">
            <button type="button" className="flex items-center justify-center gap-2 py-3 border border-black/10 rounded-xl text-sm font-semibold hover:bg-[#F9F5EC] transition-colors">
              <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" className="w-5 h-5" />
              Google
            </button>
            <button type="button" className="flex items-center justify-center gap-2 py-3 border border-black/10 rounded-xl text-sm font-semibold hover:bg-[#F9F5EC] transition-colors">
              <img src="https://www.svgrepo.com/show/475647/facebook-color.svg" alt="Facebook" className="w-5 h-5" />
              Facebook
            </button>
          </div>
        </form>
      </div>

      <p className="mt-6 text-center text-sm text-foreground/60">
        Don&apos;t have an account?{" "}
        <Link href="/register" className="font-bold text-brand-chocolate hover:text-brand-gold transition-colors">
          Create one for free
        </Link>
      </p>
    </div>
  );
}
