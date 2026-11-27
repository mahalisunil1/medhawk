import React from 'react';
import EquipmentCatalog from '@/components/EquipmentCatalog/EquipmentCatalog';
import { COMPANY_DETAILS } from '@/data/equipment';
import { FiCheckCircle, FiShield, FiPackage, FiTruck } from 'react-icons/fi';

export const metadata = {
  title: 'Medical & Assistive Equipment Catalog | Medhawk Innovatives Private Limited',
  description: 'Official product catalog of 35 certified scientific, medical, and assistive devices across 5 categories distributed by Medhawk Innovatives Private Limited, Bhubaneswar, Odisha.',
};

export default function EquipmentPage() {
  return (
    <main className="bg-[var(--dark-color)] text-white min-h-screen overflow-x-clip">
      {/* Catalog Hero Banner with Signature Blue Background */}
      <section className="relative pt-12 md:pt-16 pb-16 px-6 md:px-10 border-b border-white/10 bg-gradient-to-b from-[#0B84D8]/20 to-[var(--dark-color)]">
        <div className="max-w-[1400px] mx-auto">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-white text-xs font-semibold uppercase tracking-wider mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            Official Product Catalog • 35 Products / 5 Categories
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-normal tracking-tight text-white max-w-4xl leading-[1.12] mb-6">
            Certified Medical, Assistive &amp;<br className="hidden md:inline" />
            Clinical Diagnostic Equipment
          </h1>

          <p className="text-white/90 text-base md:text-xl max-w-3xl leading-relaxed mb-10 font-normal">
            Medhawk Innovatives Private Limited is an Indian medical machinery and healthcare supply distributor headquartered in Bhubaneswar, Odisha. Explore our complete portfolio of vision aids, daily living assistive devices, accessible health monitors, power mobility chairs, and clinical hearing solutions.
          </p>

          {/* Key Value Proposition Chips */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-4xl pt-6 border-t border-white/10">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-white/10 text-white">
                <FiPackage className="text-xl" />
              </div>
              <div>
                <p className="text-xl font-bold text-white leading-tight">35</p>
                <p className="text-xs text-white/70">Certified Products</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-white/10 text-white">
                <FiShield className="text-xl" />
              </div>
              <div>
                <p className="text-xl font-bold text-white leading-tight">5</p>
                <p className="text-xs text-white/70">Specialized Categories</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-white/10 text-white">
                <FiTruck className="text-xl" />
              </div>
              <div>
                <p className="text-xl font-bold text-white leading-tight">Odisha</p>
                <p className="text-xs text-white/70">Regional Logistics</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-white/10 text-white">
                <FiCheckCircle className="text-xl" />
              </div>
              <div>
                <p className="text-xl font-bold text-white leading-tight">RoC Cuttack</p>
                <p className="text-xs text-white/70">CIN: U46596OD2026PTC053348</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Catalog Component */}
      <EquipmentCatalog />
    </main>
  );
}
