import Image from "next/image";

export default function Wholesale() {
  return (
    <div className="flex flex-col min-h-screen bg-[#fdfdfc]">
      {/* Header Section */}
      <section className="pt-[200px] md:pt-[220px] pb-16 text-center max-w-4xl mx-auto px-4">
        <div className="inline-block bg-[#e3eadc] px-4 py-1.5 rounded-full mb-8">
          <span className="text-xs font-semibold text-[#1b2e21] uppercase tracking-widest">Premium Wholesale</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-light text-[#1c231e] tracking-tight mb-6">
          Elevate Your Menu with Vidalia's Daily Ritual.
        </h1>
        <p className="text-base text-[#1c231e]/70 max-w-2xl mx-auto leading-relaxed">
          Bring the essence of organic heat to your boutique, restaurant, or gourmet shop. Our artisanal spice blends are crafted for those who appreciate the finer notes of intensity.
        </p>
      </section>

      {/* Product Collection */}
      <section className="py-12 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex justify-between items-center border-b border-[#eaeaea] pb-4 mb-12">
          <h2 className="text-sm font-medium text-[#1c231e]">The Daily Ritual Collection</h2>
          <span className="text-xs font-semibold text-[#1c231e]/50 uppercase tracking-widest">3 Distinct Intensities</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Product 1 */}
          <div className="bg-white rounded-2xl p-6 border border-[#eaeaea] shadow-sm hover:shadow-md transition-shadow flex flex-col items-center text-center">
            <div className="relative w-full h-64 mb-8 bg-[#f8f9f8] rounded-xl overflow-hidden">
              <Image src="/images/pouch_black_vge.png" alt="Mini Hot" fill className="object-contain" />
            </div>
            <h3 className="text-lg font-medium text-[#1c231e] mb-3">Mini Hot</h3>
            <p className="text-sm text-[#1c231e]/70 mb-8 leading-relaxed flex-grow">
              A gentle introduction to our spice world. Perfect for subtle warmth in everyday dressings and delicate dishes.
            </p>
            <div className="flex space-x-2 mb-8">
              <div className="w-2 h-2 rounded-full bg-[#1c231e]"></div>
              <div className="w-2 h-2 rounded-full bg-[#eaeaea]"></div>
              <div className="w-2 h-2 rounded-full bg-[#eaeaea]"></div>
            </div>
            <button className="w-full py-3 bg-[#1b2e21] text-white rounded-lg text-sm font-medium hover:bg-black transition-colors">
              Wholesale Pricing
            </button>
          </div>

          {/* Product 2 */}
          <div className="bg-white rounded-2xl p-6 border border-[#eaeaea] shadow-sm hover:shadow-md transition-shadow flex flex-col items-center text-center relative overflow-hidden">
            <div className="absolute top-0 inset-x-0 h-1 bg-[#1b2e21]"></div>
            <div className="relative w-full h-64 mb-6 bg-[#f8f9f8] rounded-xl overflow-hidden">
              <Image src="/images/pouch_kraft.png" alt="Medium Hot" fill className="object-contain" />
            </div>
            <div className="inline-block bg-[#e3eadc] px-3 py-1 rounded-full mb-4">
              <span className="text-[10px] font-bold text-[#1b2e21] uppercase tracking-wider">Bestseller</span>
            </div>
            <h3 className="text-lg font-medium text-[#1c231e] mb-3">Medium Hot</h3>
            <p className="text-sm text-[#1c231e]/70 mb-8 leading-relaxed flex-grow">
              Our signature balance. Bold enough to be noticed, refined enough to let the ingredients speak for themselves.
            </p>
            <div className="flex space-x-2 mb-8">
              <div className="w-2 h-2 rounded-full bg-[#1c231e]"></div>
              <div className="w-2 h-2 rounded-full bg-[#1c231e]"></div>
              <div className="w-2 h-2 rounded-full bg-[#eaeaea]"></div>
            </div>
            <button className="w-full py-3 bg-[#1b2e21] text-white rounded-lg text-sm font-medium hover:bg-black transition-colors">
              Wholesale Pricing
            </button>
          </div>

          {/* Product 3 */}
          <div className="bg-white rounded-2xl p-6 border border-[#eaeaea] shadow-sm hover:shadow-md transition-shadow flex flex-col items-center text-center">
            <div className="relative w-full h-64 mb-8 bg-[#f8f9f8] rounded-xl overflow-hidden">
              <Image src="/images/pouch_black_vge.png" alt="Maxi Hot" fill className="object-contain" />
            </div>
            <h3 className="text-lg font-medium text-[#1c231e] mb-3">Maxi Hot</h3>
            <p className="text-sm text-[#1c231e]/70 mb-8 leading-relaxed flex-grow">
              For the connoisseur of intensity. A powerful, clean heat that lingers beautifully and transforms the palate.
            </p>
            <div className="flex space-x-2 mb-8">
              <div className="w-2 h-2 rounded-full bg-[#1c231e]"></div>
              <div className="w-2 h-2 rounded-full bg-[#1c231e]"></div>
              <div className="w-2 h-2 rounded-full bg-[#1c231e]"></div>
            </div>
            <button className="w-full py-3 bg-[#1b2e21] text-white rounded-lg text-sm font-medium hover:bg-black transition-colors">
              Wholesale Pricing
            </button>
          </div>
        </div>
      </section>

      {/* Application Section */}
      <section className="py-24 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="bg-[#faf9f6] rounded-3xl p-8 md:p-16 flex flex-col lg:flex-row gap-16">
          
          {/* Left: Info */}
          <div className="flex-1">
            <h2 className="text-2xl font-medium text-[#1c231e] mb-6">Become a Vidalia Partner</h2>
            <p className="text-sm text-[#1c231e]/70 mb-12 leading-relaxed">
              We seek partnerships with brands that share our commitment to organic purity and artisanal excellence. Our wholesale program offers tiered pricing, marketing support, and exclusive access to seasonal blends.
            </p>
            
            <div className="space-y-8">
              <div className="flex">
                <div className="flex-shrink-0 mt-1">
                  <div className="w-10 h-10 rounded-full bg-[#e3eadc] flex items-center justify-center text-[#1b2e21]">
                    <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                </div>
                <div className="ml-4">
                  <h4 className="text-base font-medium text-[#1c231e]">Priority Fulfillment</h4>
                  <p className="mt-1 text-sm text-[#1c231e]/70 leading-relaxed">Fast-tracked shipping for our regular restaurant and retail partners.</p>
                </div>
              </div>
              
              <div className="flex">
                <div className="flex-shrink-0 mt-1">
                  <div className="w-10 h-10 rounded-full bg-[#e3eadc] flex items-center justify-center text-[#1b2e21]">
                    <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                  </div>
                </div>
                <div className="ml-4">
                  <h4 className="text-base font-medium text-[#1c231e]">Sustainable Sourcing</h4>
                  <p className="mt-1 text-sm text-[#1c231e]/70 leading-relaxed">100% organic certification and plastic-free packaging for your ESG goals.</p>
                </div>
              </div>

              <div className="flex">
                <div className="flex-shrink-0 mt-1">
                  <div className="w-10 h-10 rounded-full bg-[#e3eadc] flex items-center justify-center text-[#1b2e21]">
                    <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                </div>
                <div className="ml-4">
                  <h4 className="text-base font-medium text-[#1c231e]">Dedicated Account Management</h4>
                  <p className="mt-1 text-sm text-[#1c231e]/70 leading-relaxed">Personalized support for menu integration and custom sizing.</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Right: Application Form */}
          <div className="flex-1">
            <div className="bg-white rounded-2xl p-8 border border-[#eaeaea] shadow-sm">
              <h3 className="text-lg font-medium text-[#1c231e] mb-6">Wholesale Application</h3>
              <form className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm text-[#1c231e]/70 mb-2" htmlFor="companyName">Company Name</label>
                    <input type="text" id="companyName" className="w-full px-4 py-3 rounded-lg border border-[#eaeaea] bg-[#fdfdfc] text-sm focus:outline-none focus:border-[#1b2e21]" placeholder="Vidalia Foods" />
                  </div>
                  <div>
                    <label className="block text-sm text-[#1c231e]/70 mb-2" htmlFor="businessType">Business Type</label>
                    <select id="businessType" className="w-full px-4 py-3 rounded-lg border border-[#eaeaea] bg-[#fdfdfc] text-sm focus:outline-none focus:border-[#1b2e21] appearance-none">
                      <option>Retailer</option>
                      <option>Restaurant</option>
                      <option>Distributor</option>
                    </select>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm text-[#1c231e]/70 mb-2" htmlFor="email">Work Email</label>
                  <input type="email" id="email" className="w-full px-4 py-3 rounded-lg border border-[#eaeaea] bg-[#fdfdfc] text-sm focus:outline-none focus:border-[#1b2e21]" placeholder="partners@vidalia.com" />
                </div>
                
                <div>
                  <label className="block text-sm text-[#1c231e]/70 mb-2" htmlFor="description">Tell us about your business</label>
                  <textarea id="description" rows="4" className="w-full px-4 py-3 rounded-lg border border-[#eaeaea] bg-[#fdfdfc] text-sm focus:outline-none focus:border-[#1b2e21]" placeholder="Briefly describe your interest in Vidalia products..."></textarea>
                </div>
                
                <button type="submit" className="w-full py-4 bg-[#1b2e21] text-white rounded-lg text-sm font-medium hover:bg-black transition-colors">
                  Submit Application
                </button>
                <p className="text-center text-xs text-[#1c231e]/50 mt-4">
                  Our team typically responds within 24-48 business hours.
                </p>
              </form>
            </div>
          </div>
          
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-12 border-t border-[#eaeaea] bg-white">
        <div className="max-w-[1440px] mx-auto px-4 flex flex-wrap justify-between items-center text-center gap-8 text-[#1c231e]/70 text-sm">
          <div>
            <p className="font-semibold text-lg text-[#1c231e]">50+</p>
            <p className="text-xs">Global Partners</p>
          </div>
          <div>
            <p className="font-semibold text-lg text-[#1c231e]">100%</p>
            <p className="text-xs">Organic Certified</p>
          </div>
          <div>
            <p className="font-semibold text-lg text-[#1c231e]">24h</p>
            <p className="text-xs">Dispatch Guarantee</p>
          </div>
          <div>
            <p className="font-semibold text-lg text-[#1c231e]">Tiered</p>
            <p className="text-xs">Pricing Model</p>
          </div>
        </div>
      </section>
    </div>
  );
}
