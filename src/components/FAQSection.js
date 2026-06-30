"use client";
import { useState } from "react";

const faqs = [
  {
    q: "Are your spices 100% organic?",
    a: "Yes! All of our African Spice by VGE products are made with 100% natural ingredients sourced directly from trusted farms in Nigeria and across West Africa. We use no artificial additives, preservatives, or shortcuts — ever.",
  },
  {
    q: "How long does delivery take?",
    a: "We dispatch orders within 24 hours. Domestic deliveries (Nigeria) typically arrive within 2–5 business days. International orders are shipped via tracked courier and usually arrive within 7–14 business days.",
  },
  {
    q: "How do I store the spices?",
    a: "Store your spices in a cool, dry place away from direct sunlight. Keep the packaging sealed tightly after each use. Properly stored, our spices retain their full potency for up to 24 months.",
  },
  {
    q: "Do you ship internationally?",
    a: "Yes, we ship worldwide! We have customers in the UK, USA, Canada, and across Europe. International shipping rates are calculated at checkout based on your location.",
  },
  {
    q: "What is the difference between Mini, Medium, and Maxi Hot?",
    a: "Our three heat levels cater to every palate. Mini Hot is a gentle, warm heat perfect for everyday cooking. Medium Hot is our signature balanced blend — bold but refined. Maxi Hot is for the serious spice lover — intense, clean heat with real depth of flavour.",
  },
  {
    q: "Can I order in bulk or for wholesale?",
    a: "Absolutely. We offer tiered wholesale pricing for restaurants, retailers, and distributors. Visit our Products page and fill out the wholesale application form, or reach out to us directly on WhatsApp.",
  },
];

export default function FAQSection() {
  const [open, setOpen] = useState(null);

  return (
    <section className="py-24 bg-[#F9F5EC] dark:bg-[#0f0f0f] border-t border-border-subtle">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-gold mb-4">Got Questions?</p>
          <h2 className="text-4xl md:text-5xl font-bold text-brand-chocolate mb-3">FAQs</h2>
          <p className="text-brand-chocolate/60 text-lg">&quot;Got Questions? We&apos;ve Got Answers&quot;</p>
        </div>

        {/* Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="bg-white dark:bg-[#1a1a1a] rounded-2xl border border-border-subtle shadow-sm overflow-hidden transition-shadow hover:shadow-md"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between px-8 py-6 text-left group"
              >
                <span className="flex items-center gap-3 md:gap-4">
                  <span className="w-8 h-8 rounded-full bg-brand-gold/15 border border-brand-gold/30 flex items-center justify-center text-brand-gold text-sm font-bold shrink-0">
                    {i + 1}
                  </span>
                  <span className="text-sm md:text-lg font-bold text-brand-chocolate dark:text-[#E8DCC4] group-hover:text-brand-gold transition-colors">
                    {faq.q}
                  </span>
                </span>
                <span
                  className="text-brand-gold ml-4 shrink-0 transition-transform duration-300"
                  style={{ transform: open === i ? "rotate(45deg)" : "rotate(0deg)" }}
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 6v6m0 0v6m0-6h6m-6 0H6"/>
                  </svg>
                </span>
              </button>

              {/* Answer */}
              <div
                style={{
                  maxHeight: open === i ? "400px" : "0",
                  overflow: "hidden",
                  transition: "max-height 0.4s ease",
                }}
              >
                <div className="px-6 md:px-8 pb-7 pl-14 md:pl-20 text-brand-chocolate/70 dark:text-[#E8DCC4]/70 leading-relaxed text-sm md:text-base">
                  {faq.a}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
