"use client";

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { 
  FiSearch, 
  FiArrowRight, 
  FiCheckCircle, 
  FiEye, 
  FiClock, 
  FiActivity, 
  FiCompass, 
  FiHeadphones,
  FiFilter,
  FiPhoneCall,
  FiFileText
} from 'react-icons/fi';
import { 
  EQUIPMENT_CATEGORIES, 
  PRODUCTS_CATALOG, 
  COMPANY_DETAILS 
} from '@/data/equipment';

const categoryIcons: Record<string, React.ReactNode> = {
  'vision-assistance': <FiEye className="text-xl" />,
  'daily-living': <FiClock className="text-xl" />,
  'health-monitoring': <FiActivity className="text-xl" />,
  'seating-mobility': <FiCompass className="text-xl" />,
  'hearing-communication': <FiHeadphones className="text-xl" />
};

export default function EquipmentCatalog() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredProducts = useMemo(() => {
    return PRODUCTS_CATALOG.filter((item) => {
      const matchesCategory = 
        activeCategory === 'all' || item.categorySlug === activeCategory;
      
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch = 
        !query || 
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        (item.specs && item.specs.some(s => s.toLowerCase().includes(query)));

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="w-full text-white bg-[var(--dark-color)]">
      {/* Search & Filter Toolbar in Warm Cream / Dark Contrast */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 mb-12">
        <div className="bg-[#EAE8E3] text-[#1a1a1a] rounded-[1.75rem] p-5 md:p-7 shadow-2xl flex flex-col lg:flex-row gap-6 items-stretch lg:items-center justify-between border border-black/5">
          
          {/* Search Input */}
          <div className="relative flex-1">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-black/50 text-xl" />
            <input 
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search equipment by name or clinical specification (e.g. Oximeter, Cane, Wheelchair, Hearing Aid)..."
              className="w-full bg-white border border-black/10 rounded-xl py-3.5 pl-12 pr-4 text-[#1a1a1a] placeholder-black/40 focus:outline-none focus:border-[#0B84D8] transition-colors text-sm md:text-base shadow-sm"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-black/50 hover:text-black font-semibold"
              >
                Clear
              </button>
            )}
          </div>

          {/* Result Count */}
          <div className="flex items-center justify-between lg:justify-end gap-4 text-sm text-[#333333] px-2">
            <span className="flex items-center gap-2 font-medium">
              <FiFilter className="text-[#0B84D8]" />
              Showing <strong className="text-[#1a1a1a] font-bold">{filteredProducts.length}</strong> of {PRODUCTS_CATALOG.length} Products
            </span>
          </div>
        </div>

        {/* Category Pills with Original Pastel Aesthetic */}
        <div className="flex items-center gap-3 overflow-x-auto pb-4 pt-6 scrollbar-none">
          <button
            onClick={() => setActiveCategory('all')}
            className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all whitespace-nowrap flex items-center gap-2 cursor-pointer ${
              activeCategory === 'all'
                ? 'bg-white text-[#1a1a1a] shadow-md'
                : 'bg-white/10 text-white/80 hover:bg-white/20 hover:text-white border border-white/10'
            }`}
          >
            <span>All Categories</span>
            <span className={`text-xs px-2 py-0.5 rounded-full ${
              activeCategory === 'all' ? 'bg-[#1a1a1a] text-white' : 'bg-white/20 text-white'
            }`}>
              {PRODUCTS_CATALOG.length}
            </span>
          </button>

          {EQUIPMENT_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.slug;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.slug)}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all whitespace-nowrap flex items-center gap-2.5 cursor-pointer ${
                  isActive
                    ? 'bg-white text-[#1a1a1a] shadow-md'
                    : 'bg-white/10 text-white/80 hover:bg-white/20 hover:text-white border border-white/10'
                }`}
              >
                <span className="opacity-80">{categoryIcons[cat.slug]}</span>
                <span>{cat.name}</span>
                <span className={`text-xs px-2 py-0.5 rounded-full ${
                  isActive ? 'bg-[#1a1a1a] text-white' : 'bg-white/20 text-white'
                }`}>
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Products Grid in Crisp White Cards (Exact Match for Services Cards) */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 pb-24">
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-[2rem] p-10 max-w-xl mx-auto text-[#1a1a1a] shadow-xl">
            <FiSearch className="text-5xl text-gray-300 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-2">No matching products found</h3>
            <p className="text-gray-600 text-sm max-w-sm mx-auto mb-6">
              We couldn&apos;t find any equipment matching &quot;{searchQuery}&quot;. Try resetting your filters.
            </p>
            <button
              onClick={() => { setActiveCategory('all'); setSearchQuery(''); }}
              className="bg-[#0B84D8] text-white px-6 py-2.5 rounded-xl text-sm font-semibold hover:bg-[#0070c0] transition-colors"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filteredProducts.map((product) => {
              const icon = categoryIcons[product.categorySlug];
              return (
                <div 
                  key={product.id}
                  className="bg-white text-[#1a1a1a] rounded-[1.75rem] p-6 sm:p-7 md:p-8 flex flex-col justify-between shadow-xl hover:-translate-y-1 transition-all duration-300 border border-black/5 group overflow-hidden"
                >
                  <div>
                    {/* Header: Category & Badge (Wrap safely without overflow) */}
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#063B66] uppercase tracking-wider bg-[#063B66]/5 px-2.5 py-1 rounded-md max-w-[calc(100%-80px)] sm:max-w-none">
                        <span className="text-[#063B66] shrink-0 text-sm">
                          {icon}
                        </span>
                        <span className="truncate text-[0.7rem] font-bold tracking-wide">
                          {product.category}
                        </span>
                      </div>
                      {product.badge && (
                        <span className="text-[0.68rem] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#f9dbcd] text-[#f06126] shrink-0 whitespace-nowrap">
                          {product.badge}
                        </span>
                      )}
                    </div>

                    {/* Product Image Showcase */}
                    <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-[#F6F5F0] mb-5 flex items-center justify-center p-4 border border-black/5 group-hover:border-[#0B84D8]/20 transition-all duration-300">
                      <img 
                        src={product.image} 
                        alt={product.name}
                        className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300 drop-shadow-sm"
                        loading="lazy"
                      />
                    </div>

                    {/* Product Name */}
                    <h3 className="text-[1.3rem] sm:text-[1.4rem] font-semibold tracking-tight mb-3 text-[#1a1a1a] leading-snug group-hover:text-[#0B84D8] transition-colors">
                      {product.name}
                    </h3>

                    {/* Description */}
                    <p className="text-[#444444] text-[0.92rem] sm:text-[0.95rem] leading-relaxed mb-6 font-normal">
                      {product.description}
                    </p>

                    {/* Specifications */}
                    {product.specs && product.specs.length > 0 && (
                      <div className="mb-6 space-y-2 border-t border-gray-100 pt-4">
                        <p className="text-[0.7rem] font-bold uppercase tracking-wider text-gray-400 mb-2">
                          Specifications:
                        </p>
                        <div className="grid grid-cols-1 gap-1.5">
                          {product.specs.map((spec, sIdx) => (
                            <div key={sIdx} className="flex items-start gap-2 text-xs text-gray-700">
                              <FiCheckCircle className="text-[#0B84D8] mt-0.5 shrink-0 text-sm" />
                              <span className="break-words">{spec}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Card Action Footer */}
                  <div className="border-t border-gray-100 pt-4 mt-auto flex flex-wrap items-center justify-between gap-2.5">
                    <span className="text-xs text-gray-400 font-medium">
                      RoC Cuttack Certified
                    </span>
                    <Link
                      href={`/contact?product=${encodeURIComponent(product.name)}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold bg-[#f06126] text-white hover:bg-[#e05015] px-3.5 py-2 rounded-lg transition-all duration-200 shadow-sm shrink-0"
                    >
                      Request Quotation <FiArrowRight className="text-xs group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Institutional Procurement Banner in Warm Cream (Exact Original CTA Style) */}
      <section className="px-6 md:px-10 pb-24">
        <div className="max-w-[1400px] mx-auto bg-[#EBEAE3] text-[#1a1a1a] rounded-[2rem] p-10 md:p-14 lg:p-16 flex flex-col lg:flex-row items-center justify-between gap-10 shadow-2xl">
          <div className="max-w-[700px]">
            <span className="bg-black text-white text-[0.75rem] font-bold uppercase tracking-wider px-4 py-1.5 rounded-full mb-4 inline-block">
              Institutional Supply Line
            </span>
            <h2 className="text-[2.2rem] md:text-[2.6rem] font-normal tracking-tight text-[#1a1a1a] leading-tight mb-4">
              Need Bulk Hospital Equipment or Tender Specifications?
            </h2>
            <p className="text-[#333333] text-[1rem] leading-relaxed mb-6 font-normal">
              Our Bhubaneswar procurement desk assists hospital administrators, clinical procurement directors, and tender committees across Odisha with certified equipment compliance, OEM warranties, and responsive institutional delivery.
            </p>
            <div className="flex flex-wrap items-center gap-4 text-xs md:text-sm text-gray-600 font-medium">
              <span className="flex items-center gap-1.5">
                <FiCheckCircle className="text-emerald-600" /> RoC-Cuttack Statutory Record
              </span>
              <span className="flex items-center gap-1.5">
                <FiCheckCircle className="text-emerald-600" /> Direct OEM Warranties
              </span>
              <span className="flex items-center gap-1.5">
                <FiCheckCircle className="text-emerald-600" /> Regional Delivery across Odisha
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-4 w-full sm:w-auto shrink-0">
            <Link
              href="/contact"
              className="bg-[#f06126] hover:bg-[#e05015] text-white font-bold px-8 py-4 rounded-xl text-center flex items-center justify-center gap-2.5 shadow-md hover:-translate-y-0.5 transition-all text-sm md:text-base"
            >
              <FiFileText className="text-lg" />
              Request Quotation
            </Link>
            <a
              href={`tel:${COMPANY_DETAILS.phone.replace(/[^0-9+]/g, '')}`}
              className="bg-white hover:bg-gray-100 text-[#1a1a1a] font-semibold px-8 py-4 rounded-xl text-center flex items-center justify-center gap-2 border border-black/10 transition-all text-sm md:text-base shadow-sm"
            >
              <FiPhoneCall className="text-lg text-[#f06126]" />
              Call: {COMPANY_DETAILS.phone}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
