"use client";

import Link from "next/link";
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

export default function RegisterPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({ firstName: "", lastName: "", email: "", password: "" });
  const [isLoading, setIsLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [errors, setErrors] = useState({});

  const handle = (e) => {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, [name]: value }));
    if (errors[name]) setErrors((p) => ({ ...p, [name]: "" }));
  };

  const validate = () => {
    const errs = {};
    if (!formData.firstName.trim()) errs.firstName = "First name is required.";
    if (!formData.lastName.trim()) errs.lastName = "Last name is required.";
    if (!formData.email.trim()) {
      errs.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = "Please enter a valid email address.";
    }
    if (!formData.password) {
      errs.password = "Password is required.";
    } else if (formData.password.length < 8) {
      errs.password = "Password must be at least 8 characters.";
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
    sessionStorage.setItem("auth_user", JSON.stringify({ email: formData.email, name: formData.firstName }));
    setTimeout(() => {
      setIsLoading(false);
      router.push("/");
    }, 1200);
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
          <p className="text-brand-gold text-xs font-bold uppercase tracking-widest mb-1">Join Vidalia</p>
          <h1 className="text-2xl font-bold text-white">Create Your Account</h1>
          <p className="text-white/60 text-sm mt-1">Faster checkout, exclusive offers, order tracking.</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} noValidate className="px-8 py-8 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-brand-chocolate uppercase tracking-wider mb-2">First Name</label>
              <input
                name="firstName" type="text" autoComplete="given-name"
                onChange={handle} placeholder="Amara"
                className={inputClass("firstName")}
              />
              <FieldError message={errors.firstName} />
            </div>
            <div>
              <label className="block text-xs font-bold text-brand-chocolate uppercase tracking-wider mb-2">Last Name</label>
              <input
                name="lastName" type="text" autoComplete="family-name"
                onChange={handle} placeholder="Okafor"
                className={inputClass("lastName")}
              />
              <FieldError message={errors.lastName} />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-brand-chocolate uppercase tracking-wider mb-2">Email Address</label>
            <input
              name="email" type="email" inputMode="email" autoComplete="email"
              onChange={handle} placeholder="you@example.com"
              className={inputClass("email")}
            />
            <FieldError message={errors.email} />
          </div>

          <div>
            <label className="block text-xs font-bold text-brand-chocolate uppercase tracking-wider mb-2">Password</label>
            <div className="relative">
              <input
                name="password" type={showPass ? "text" : "password"} autoComplete="new-password"
                onChange={handle} placeholder="Min. 8 characters"
                className={`${inputClass("password")} pr-12`}
              />
              <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-4 top-1/2 -translate-y-1/2 text-muted hover:text-foreground">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
              </button>
            </div>
            <FieldError message={errors.password} />
          </div>

          <p className="text-xs text-muted leading-relaxed">
            By creating an account, you agree to our <Link href="#" className="text-brand-chocolate font-semibold hover:underline">Terms of Service</Link> and <Link href="#" className="text-brand-chocolate font-semibold hover:underline">Privacy Policy</Link>.
          </p>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-4 bg-brand-chocolate text-white font-bold rounded-xl hover:bg-brand-gold transition-colors flex items-center justify-center gap-2 disabled:opacity-70 uppercase tracking-widest text-sm"
          >
            {isLoading ? (
              <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>
            ) : "Create My Account"}
          </button>

          {/* Social divider */}
          <div className="relative flex items-center gap-4">
            <div className="flex-1 h-px bg-black/10" />
            <span className="text-xs text-muted font-semibold">or sign up with</span>
            <div className="flex-1 h-px bg-black/10" />
          </div>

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
        Already have an account?{" "}
        <Link href="/login" className="font-bold text-brand-chocolate hover:text-brand-gold transition-colors">
          Sign in instead
        </Link>
      </p>
    </div>
  );
}
