"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { useRouter } from "next/navigation";

const STEPS = ["Shipping", "Payment", "Review"];

function StepIndicator({ current }) {
  return (
    <div className="flex items-center justify-center gap-0 mb-10">
      {STEPS.map((s, i) => (
        <div key={s} className="flex items-center">
          <div className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-colors ${i <= current ? "bg-brand-chocolate text-white" : "bg-border-subtle text-muted"}`}>
            <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${i < current ? "bg-white text-brand-chocolate" : "bg-white/20 text-white"}`}>
              {i < current ? (
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
              ) : i + 1}
            </span>
            {s}
          </div>
          {i < STEPS.length - 1 && <div className={`w-8 h-0.5 ${i < current ? "bg-brand-chocolate" : "bg-border-subtle"}`} />}
        </div>
      ))}
    </div>
  );
}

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

function InputField({ label, name, type = "text", value, onChange, placeholder, half, error }) {
  return (
    <div className={half ? "col-span-1" : "col-span-2"}>
      <label className="block text-xs font-bold text-brand-chocolate uppercase tracking-wider mb-2">{label}</label>
      <input
        type={type} name={name} value={value} onChange={onChange}
        placeholder={placeholder}
        className={`w-full px-4 py-3 border rounded-xl text-sm focus:outline-none focus:border-brand-chocolate transition-colors ${
          error ? "border-red-400 bg-red-50/50" : "bg-background border-border-subtle"
        }`}
      />
      <FieldError message={error} />
    </div>
  );
}

export default function CheckoutPage() {
  const { cartItems, totalPrice, clearCart } = useCart();
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderNumber] = useState(() => "VID-" + Math.floor(100000 + Math.random() * 900000));

  const [shipping, setShipping] = useState({ firstName: "", lastName: "", email: "", phone: "", address: "", city: "", state: "", zip: "" });
  const [payment, setPayment] = useState({ method: "card", cardNumber: "", expiry: "", cvv: "", name: "" });
  const [shippingErrors, setShippingErrors] = useState({});

  const handleShipping = (e) => {
    const { name, value } = e.target;
    setShipping((p) => ({ ...p, [name]: value }));
    if (shippingErrors[name]) setShippingErrors((p) => ({ ...p, [name]: "" }));
  };
  const handlePayment = (e) => setPayment({ ...payment, [e.target.name]: e.target.value });

  const validateShipping = () => {
    const errs = {};
    if (!shipping.firstName.trim()) errs.firstName = "First name is required.";
    if (!shipping.lastName.trim()) errs.lastName = "Last name is required.";
    if (!shipping.email.trim()) errs.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(shipping.email)) errs.email = "Enter a valid email.";
    if (!shipping.phone.trim()) errs.phone = "Phone number is required.";
    if (!shipping.address.trim()) errs.address = "Delivery address is required.";
    if (!shipping.city.trim()) errs.city = "City is required.";
    if (!shipping.state.trim()) errs.state = "State is required.";
    return errs;
  };

  const safeTotalPrice = totalPrice || 0;
  const shippingFee = safeTotalPrice >= 25000 ? 0 : 1500;
  const total = safeTotalPrice + shippingFee;

  const handlePay = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      clearCart?.();
      setStep(3); // success
    }, 2500);
  };

  if (cartItems?.length === 0 && step !== 3) {
    return (
      <div className="min-h-screen bg-[#F9F5EC] pt-[180px] pb-24 flex flex-col items-center justify-center px-4">
        <div className="text-center">
          <svg className="w-16 h-16 mx-auto mb-6 text-brand-chocolate/30" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
          <h1 className="text-2xl font-bold text-brand-chocolate mb-3">Your cart is empty</h1>
          <p className="text-foreground/60 mb-8">Add some spices before checking out.</p>
          <Link href="/products" className="px-8 py-3.5 bg-brand-chocolate text-white rounded-full font-bold hover:bg-brand-gold transition-colors">Browse Products</Link>
        </div>
      </div>
    );
  }

  // Success screen
  if (step === 3) {
    return (
      <div className="min-h-screen bg-[#F9F5EC] pt-[180px] pb-24 flex flex-col items-center justify-center px-4">
        <div className="bg-white rounded-3xl border border-border-subtle shadow-xl p-10 md:p-14 max-w-md w-full text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" /></svg>
          </div>
          <p className="text-xs font-bold uppercase tracking-widest text-brand-gold mb-2">Order Confirmed!</p>
          <h1 className="text-3xl font-bold text-brand-chocolate mb-2">Thank You!</h1>
          <p className="text-foreground/60 mb-6">Your order <span className="font-bold text-brand-chocolate">{orderNumber}</span> has been placed successfully.</p>
          <div className="bg-[#F9F5EC] rounded-2xl p-5 mb-8 text-left space-y-2">
            <p className="text-xs font-bold uppercase tracking-widest text-muted mb-3">Delivery Details</p>
            <p className="text-sm"><span className="font-semibold">Name:</span> {shipping.firstName} {shipping.lastName}</p>
            <p className="text-sm"><span className="font-semibold">Address:</span> {shipping.address}, {shipping.city}</p>
            <p className="text-sm"><span className="font-semibold">Total Paid:</span> ₦{total.toLocaleString()}</p>
          </div>
          <p className="text-xs text-muted mb-6">A confirmation will be sent to {shipping.email}. Our team will process your order within 24 hours.</p>
          <Link href="/products" className="block w-full py-3.5 bg-brand-chocolate text-white rounded-full font-bold hover:bg-brand-gold transition-colors uppercase tracking-widest text-sm">Continue Shopping</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F9F5EC] pt-[180px] pb-24 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link href="/products" className="inline-flex items-center gap-2 text-sm text-muted hover:text-brand-chocolate transition-colors mb-4">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
            Back to shop
          </Link>
          <h1 className="text-3xl font-bold text-brand-chocolate">Checkout</h1>
        </div>

        <StepIndicator current={step} />

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-8">
          {/* Left — Form */}
          <div className="bg-white rounded-3xl border border-border-subtle shadow-sm p-6 md:p-8">

            {/* STEP 0 — Shipping */}
            {step === 0 && (
              <form onSubmit={(e) => { e.preventDefault(); const errs = validateShipping(); if (Object.keys(errs).length > 0) { setShippingErrors(errs); return; } setShippingErrors({}); setStep(1); }}>
                <h2 className="text-xl font-bold text-brand-chocolate mb-6">Shipping Information</h2>
                <div className="grid grid-cols-2 gap-4">
                  <InputField half label="First Name" name="firstName" value={shipping.firstName} onChange={handleShipping} placeholder="Amara" error={shippingErrors.firstName} />
                  <InputField half label="Last Name" name="lastName" value={shipping.lastName} onChange={handleShipping} placeholder="Okafor" error={shippingErrors.lastName} />
                  <InputField label="Email Address" name="email" type="email" value={shipping.email} onChange={handleShipping} placeholder="amara@email.com" error={shippingErrors.email} />
                  <InputField label="Phone Number" name="phone" type="tel" value={shipping.phone} onChange={handleShipping} placeholder="+234 800 000 0000" error={shippingErrors.phone} />
                  <InputField label="Delivery Address" name="address" value={shipping.address} onChange={handleShipping} placeholder="14 Wole Soyinka Close" error={shippingErrors.address} />
                  <InputField half label="City" name="city" value={shipping.city} onChange={handleShipping} placeholder="Lagos" error={shippingErrors.city} />
                  <InputField half label="State" name="state" value={shipping.state} onChange={handleShipping} placeholder="Lagos State" error={shippingErrors.state} />
                </div>

                <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-2xl flex items-center gap-3">
                  <svg className="w-5 h-5 text-green-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8 13-4-4" /></svg>
                  <p className="text-sm text-green-800 font-medium">
                    {safeTotalPrice >= 25000 ? "🎉 You qualify for FREE shipping!" : `Add ₦${(25000 - safeTotalPrice).toLocaleString()} more for free shipping`}
                  </p>
                </div>

                <button type="submit" className="mt-8 w-full py-4 bg-brand-chocolate text-white rounded-xl font-bold hover:bg-brand-gold transition-colors uppercase tracking-widest">
                  Continue to Payment →
                </button>
              </form>
            )}

            {/* STEP 1 — Payment */}
            {step === 1 && (
              <div>
                <h2 className="text-xl font-bold text-brand-chocolate mb-6">Payment Method</h2>

                {/* Paystack-style tabs */}
                <div className="flex gap-3 mb-6 flex-wrap">
                  {[
                    { id: "card", label: "Debit/Credit Card", icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg> },
                    { id: "transfer", label: "Bank Transfer", icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" /></svg> },
                    { id: "ussd", label: "USSD", icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg> },
                  ].map((m) => (
                    <button key={m.id} type="button" onClick={() => setPayment({ ...payment, method: m.id })}
                      className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-bold transition-all ${payment.method === m.id ? "bg-brand-chocolate text-white border-brand-chocolate" : "border-border-subtle text-muted hover:border-brand-chocolate"}`}>
                      {m.icon}{m.label}
                    </button>
                  ))}
                </div>

                {payment.method === "card" && (
                  <div className="space-y-4">
                    {/* Paystack-style card UI */}
                    <div className="bg-gradient-to-br from-brand-chocolate to-[#7a3e1a] rounded-2xl p-6 text-white mb-6 relative overflow-hidden">
                      <div className="absolute top-4 right-4 opacity-20">
                        <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 24 24"><circle cx="8" cy="12" r="7" /><circle cx="16" cy="12" r="7" /></svg>
                      </div>
                      <p className="text-white/60 text-xs mb-4 uppercase tracking-widest">Card Number</p>
                      <p className="text-xl font-mono tracking-widest mb-6">
                        {payment.cardNumber ? payment.cardNumber.replace(/(.{4})/g, "$1 ").trim() : "•••• •••• •••• ••••"}
                      </p>
                      <div className="flex justify-between">
                        <div><p className="text-white/60 text-[10px] uppercase">Card Holder</p><p className="font-semibold text-sm">{payment.name || "YOUR NAME"}</p></div>
                        <div><p className="text-white/60 text-[10px] uppercase">Expires</p><p className="font-semibold text-sm">{payment.expiry || "MM/YY"}</p></div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="col-span-2">
                        <label className="block text-xs font-bold text-brand-chocolate uppercase tracking-wider mb-2">Card Number</label>
                        <input type="text" name="cardNumber" value={payment.cardNumber} onChange={(e) => setPayment({ ...payment, cardNumber: e.target.value.replace(/\D/g, "").slice(0, 16) })}
                          placeholder="0000 0000 0000 0000" className="w-full px-4 py-3 bg-background border border-border-subtle rounded-xl text-sm focus:outline-none focus:border-brand-chocolate font-mono" />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-brand-chocolate uppercase tracking-wider mb-2">Expiry</label>
                        <input type="text" name="expiry" value={payment.expiry} onChange={(e) => setPayment({ ...payment, expiry: e.target.value })}
                          placeholder="MM/YY" className="w-full px-4 py-3 bg-background border border-border-subtle rounded-xl text-sm focus:outline-none focus:border-brand-chocolate" />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-brand-chocolate uppercase tracking-wider mb-2">CVV</label>
                        <input type="text" name="cvv" value={payment.cvv} onChange={(e) => setPayment({ ...payment, cvv: e.target.value.slice(0, 3) })}
                          placeholder="•••" className="w-full px-4 py-3 bg-background border border-border-subtle rounded-xl text-sm focus:outline-none focus:border-brand-chocolate" />
                      </div>
                      <div className="col-span-2">
                        <label className="block text-xs font-bold text-brand-chocolate uppercase tracking-wider mb-2">Name on Card</label>
                        <input type="text" name="name" value={payment.name} onChange={handlePayment}
                          placeholder="AMARA OKAFOR" className="w-full px-4 py-3 bg-background border border-border-subtle rounded-xl text-sm focus:outline-none focus:border-brand-chocolate uppercase" />
                      </div>
                    </div>
                  </div>
                )}

                {payment.method === "transfer" && (
                  <div className="bg-[#F9F5EC] rounded-2xl p-6 border border-border-subtle">
                    <p className="text-xs font-bold uppercase tracking-widest text-muted mb-4">Transfer to this account</p>
                    <div className="space-y-3">
                      <div className="flex justify-between"><span className="text-sm text-muted">Bank</span><span className="text-sm font-bold">Access Bank</span></div>
                      <div className="flex justify-between"><span className="text-sm text-muted">Account Number</span><span className="text-sm font-bold font-mono">0123456789</span></div>
                      <div className="flex justify-between"><span className="text-sm text-muted">Account Name</span><span className="text-sm font-bold">Vidalia Global Enterprises</span></div>
                      <div className="flex justify-between"><span className="text-sm text-muted">Amount</span><span className="text-sm font-bold text-brand-gold">₦{total.toLocaleString()}</span></div>
                    </div>
                  </div>
                )}

                {payment.method === "ussd" && (
                  <div className="bg-[#F9F5EC] rounded-2xl p-6 border border-border-subtle text-center">
                    <p className="text-xs font-bold uppercase tracking-widest text-muted mb-4">Dial this code on your phone</p>
                    <p className="text-4xl font-bold font-mono text-brand-chocolate mb-2">*901#</p>
                    <p className="text-sm text-muted">Select "Pay Bills" › "Vidalia" › Enter amount ₦{total.toLocaleString()}</p>
                  </div>
                )}

                <div className="flex items-center gap-2 mt-5 p-3 bg-[#F9F5EC] rounded-xl">
                  <svg className="w-4 h-4 text-green-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                  <p className="text-xs text-muted">Your payment is secured and encrypted by Paystack</p>
                </div>

                <div className="flex gap-3 mt-6">
                  <button onClick={() => setStep(0)} className="px-6 py-3.5 border border-border-subtle rounded-xl text-sm font-bold hover:border-brand-chocolate transition-colors">← Back</button>
                  <button onClick={() => setStep(2)} className="flex-1 py-3.5 bg-brand-chocolate text-white rounded-xl font-bold hover:bg-brand-gold transition-colors uppercase tracking-widest">
                    Review Order →
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2 — Review */}
            {step === 2 && (
              <div>
                <h2 className="text-xl font-bold text-brand-chocolate mb-6">Review Your Order</h2>
                <div className="space-y-4 mb-6">
                  <div className="bg-[#F9F5EC] rounded-2xl p-5">
                    <p className="text-xs font-bold uppercase tracking-widest text-muted mb-3">Shipping To</p>
                    <p className="font-semibold text-sm">{shipping.firstName} {shipping.lastName}</p>
                    <p className="text-sm text-muted">{shipping.address}, {shipping.city}, {shipping.state}</p>
                    <p className="text-sm text-muted">{shipping.phone} · {shipping.email}</p>
                  </div>
                  <div className="bg-[#F9F5EC] rounded-2xl p-5">
                    <p className="text-xs font-bold uppercase tracking-widest text-muted mb-3">Payment</p>
                    <p className="text-sm font-semibold capitalize">{payment.method === "card" ? `Card ending ••••${payment.cardNumber.slice(-4) || "••••"}` : payment.method}</p>
                  </div>
                </div>

                <div className="flex gap-3 mt-6">
                  <button onClick={() => setStep(1)} className="px-6 py-3.5 border border-border-subtle rounded-xl text-sm font-bold hover:border-brand-chocolate transition-colors">← Back</button>
                  <button onClick={handlePay} disabled={isProcessing}
                    className="flex-1 py-3.5 bg-brand-gold text-white rounded-xl font-bold hover:bg-brand-chocolate transition-colors uppercase tracking-widest flex items-center justify-center gap-2 disabled:opacity-70">
                    {isProcessing ? (
                      <><svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>Processing…</>
                    ) : `Pay ₦${total.toLocaleString()}`}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right — Order Summary */}
          <div className="bg-white rounded-3xl border border-border-subtle shadow-sm p-6 h-fit lg:sticky lg:top-[200px]">
            <h3 className="text-base font-bold text-brand-chocolate mb-5">Order Summary</h3>
            <div className="space-y-4 mb-5 max-h-64 overflow-y-auto pr-1">
              {cartItems?.map((item) => (
                <div key={item.id + item.variant?.size} className="flex items-center gap-3">
                  <div className="relative w-14 h-14 bg-[#F9F5EC] rounded-xl overflow-hidden flex-shrink-0">
                    <Image src={item.image} alt={item.name} fill className="object-contain p-1" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-foreground line-clamp-1">{item.name}</p>
                    <p className="text-xs text-muted">{item.variant?.size} · Qty {item.quantity}</p>
                  </div>
                  <p className="text-sm font-bold flex-shrink-0">₦{(item.price * item.quantity).toLocaleString()}</p>
                </div>
              ))}
            </div>
            <div className="border-t border-border-subtle pt-4 space-y-3">
              <div className="flex justify-between text-sm text-muted">
                <span>Subtotal</span><span>₦{safeTotalPrice.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm text-muted">
                <span>Shipping</span>
                <span className={shippingFee === 0 ? "text-green-600 font-bold" : ""}>{shippingFee === 0 ? "FREE" : `₦${shippingFee.toLocaleString()}`}</span>
              </div>
              <div className="flex justify-between font-bold text-base border-t border-border-subtle pt-3">
                <span>Total</span><span className="text-brand-chocolate">₦{total.toLocaleString()}</span>
              </div>
            </div>
            <div className="mt-5 flex items-center gap-2 text-xs text-muted">
              <svg className="w-3.5 h-3.5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
              Secured by SSL encryption
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
