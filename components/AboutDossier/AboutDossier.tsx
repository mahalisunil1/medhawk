"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiCheckCircle, FiShield, FiCheck } from "react-icons/fi";
import { HiOutlineBuildingOffice2 } from "react-icons/hi2";

export default function AboutDossier() {
  const [activeTab, setActiveTab] = useState<number>(0);

  const tabs = [
    { id: 0, label: "01 // Origin & Story", title: "Company Overview" },
    { id: 1, label: "02 // Vision & Mission", title: "Strategic Pillars" },
    { id: 2, label: "03 // Core Values", title: "Operating Benchmarks" },
    { id: 3, label: "04 // Institutional Advantage", title: "Why Choose Medhawk" },
  ];

  return (
    <section className="bg-[var(--dark-color)] px-6 md:px-10 lg:px-20 py-20 relative z-20 font-sans text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-4">
          <div className="flex flex-col gap-4 max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-[#f3dfce] text-[#1a1a1a] px-4 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase w-fit shadow-sm">
              <span>Strategic Foundation &amp; Mandate</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-tight leading-[1.12]">
              Equipping Healthcare with Certified Precision and Unwavering Commitment
            </h2>
          </div>

          <p className="text-gray-300 text-sm md:text-base font-light max-w-md leading-relaxed">
            Headquartered in Bhubaneswar, Odisha, bridging global and domestic medical technologies with institutional clinical providers across eastern India.
          </p>
        </div>

        {/* Tab Switcher Pills */}
        <div className="flex flex-wrap items-center gap-3 border-b border-white/15 pb-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-mono tracking-wider transition-all duration-300 cursor-pointer flex items-center gap-2 ${
                activeTab === tab.id
                  ? "bg-white text-black font-bold shadow-lg scale-105"
                  : "bg-white/10 text-white/70 hover:bg-white/15 hover:text-white"
              }`}
            >
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Dynamic Display Panels */}
        <div className="relative">
          
          {/* TAB 0: 2. Our Origin & Story (Company Overview) */}
          {activeTab === 0 && (
            <div className="bg-gradient-to-br from-[#0a4d5c] via-[#0b2a3e] to-[#091e2e] rounded-[2rem] p-8 md:p-12 lg:p-16 border border-white/15 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-10 items-center animate-fadeIn">
              
              <div className="lg:col-span-7 flex flex-col gap-6">
                <div className="inline-block bg-white/20 text-white text-xs font-mono font-bold px-3.5 py-1 rounded-full uppercase tracking-wider w-fit">
                  2. OUR ORIGIN &amp; STORY (COMPANY OVERVIEW)
                </div>

                <h3 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-white tracking-tight leading-snug">
                  Driven by Precision, Grounded in Care
                </h3>

                <div className="flex flex-col gap-4 text-sm sm:text-base text-white/90 leading-relaxed font-light">
                  <p>
                    Modern healthcare requires speed, unwavering diagnostic accuracy, and uncompromising reliability. Medhawk Innovatives was incorporated in April 2026 under the Registrar of Companies (RoC-Cuttack) to address the growing demand for modern clinical infrastructure across eastern India and beyond.
                  </p>
                  <p>
                    Located in Bhubaneswar, the company operates in the wholesale distribution of scientific, medical, and surgical machinery and equipment. From operating theaters and ICU monitoring bays to pathology testing laboratories, we equip healthcare practitioners with dependable technologies that safeguard patient outcomes and streamline institutional procurement.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-4">
                  <Link
                    href="/contact"
                    className="bg-white hover:bg-gray-100 text-black px-7 py-3.5 rounded-xl text-sm font-semibold flex items-center gap-2 transition-all shadow-md"
                  >
                    <span>Connect with Our Team</span>
                    <FiArrowRight />
                  </Link>

                  <a
                    href="#corporate-master-data"
                    className="bg-white/10 hover:bg-white/20 border border-white/20 text-white px-6 py-3.5 rounded-xl text-sm font-medium flex items-center gap-2 transition-all"
                  >
                    <span>Verify RoC Record</span>
                    <FiArrowRight />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl border border-white/15 bg-slate-900">
                <Image
                  src="/about_glass_office.jpg"
                  alt="Medhawk Innovatives Headquarters"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs font-mono text-white/80">
                  <span>RoC - Cuttack • April 2026</span>
                  <span className="text-emerald-400">Bhubaneswar HQ</span>
                </div>
              </div>

            </div>
          )}

          {/* TAB 1: 3. Strategic Pillars: Vision & Mission */}
          {activeTab === 1 && (
            <div className="bg-gradient-to-br from-[#122538] via-[#0e1d2c] to-[#08121c] rounded-[2rem] p-8 md:p-12 lg:p-16 border border-white/15 shadow-2xl flex flex-col gap-8 animate-fadeIn">
              
              <div className="inline-block bg-white/20 text-white text-xs font-mono font-bold px-3.5 py-1 rounded-full uppercase tracking-wider w-fit">
                3. STRATEGIC PILLARS: VISION &amp; MISSION
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                
                {/* Vision Card */}
                <div className="bg-white/[0.06] border border-white/15 rounded-2xl p-8 flex flex-col gap-4">
                  <div className="text-sky-300 font-mono text-xs uppercase tracking-wider font-bold">
                    Our Vision
                  </div>
                  <blockquote className="text-base sm:text-lg text-white font-light italic leading-relaxed border-l-2 border-sky-400 pl-4">
                    “To be a premier, trusted catalyst in healthcare infrastructure across India by delivering state-of-the-art medical, surgical, and scientific technologies that empower clinicians, enhance diagnostic accuracy, and elevate patient care standards.”
                  </blockquote>
                  <div className="text-xs text-gray-300 pt-2 font-mono">
                    Mandate: Elevating Clinical Standards in Eastern India
                  </div>
                </div>

                {/* Mission Card */}
                <div className="bg-white/[0.06] border border-white/15 rounded-2xl p-8 flex flex-col gap-4">
                  <div className="text-emerald-300 font-mono text-xs uppercase tracking-wider font-bold">
                    Our Mission
                  </div>
                  <blockquote className="text-base sm:text-lg text-white font-light italic leading-relaxed border-l-2 border-emerald-400 pl-4">
                    “To supply hospitals, research institutions, and healthcare providers with dependable, high-precision equipment through ethical sourcing, rigorous regulatory compliance, and committed client support.”
                  </blockquote>
                  <div className="text-xs text-gray-300 pt-2 font-mono">
                    Mandate: Ethical Procurement &amp; Dependable Delivery
                  </div>
                </div>

              </div>

              <div className="relative aspect-[16/6] w-full rounded-2xl overflow-hidden border border-white/10 mt-2">
                <Image
                  src="/mri_scanner_blue.jpg"
                  alt="Medhawk Healthcare Infrastructure"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-between px-8 text-xs font-mono text-white/90">
                  <span>Operating Theaters • ICU Critical Care • Pathology Laboratories</span>
                  <a href="#corporate-master-data" className="hover:underline text-sky-300">
                    Verify Regulatory Credentials →
                  </a>
                </div>
              </div>

            </div>
          )}

          {/* TAB 2: Core Values (4 Value Cards) */}
          {activeTab === 2 && (
            <div className="bg-gradient-to-br from-[#1b2a3a] via-[#101b26] to-[#070e16] rounded-[2rem] p-8 md:p-12 lg:p-16 border border-white/15 shadow-2xl flex flex-col gap-8 animate-fadeIn">
              
              <div className="inline-block bg-white/20 text-white text-xs font-mono font-bold px-3.5 py-1 rounded-full uppercase tracking-wider w-fit">
                3. STRATEGIC PILLARS: CORE VALUES
              </div>

              <h3 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
                Four Pillars of Institutional Integrity
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* 1. Uncompromised Quality */}
                <div className="bg-white/[0.06] hover:bg-white/[0.1] border border-white/15 rounded-2xl p-6 sm:p-8 flex flex-col gap-3 transition-colors">
                  <div className="flex items-center gap-2.5 text-emerald-400 font-bold text-sm">
                    <FiCheckCircle className="text-lg shrink-0" />
                    <span>1. Uncompromised Quality</span>
                  </div>
                  <p className="text-sm text-gray-200 font-light leading-relaxed">
                    Every device and instrument we distribute meets rigorous medical quality benchmarks and regulatory standards.
                  </p>
                </div>

                {/* 2. Clinical Partnership */}
                <div className="bg-white/[0.06] hover:bg-white/[0.1] border border-white/15 rounded-2xl p-6 sm:p-8 flex flex-col gap-3 transition-colors">
                  <div className="flex items-center gap-2.5 text-sky-400 font-bold text-sm">
                    <FiCheckCircle className="text-lg shrink-0" />
                    <span>2. Clinical Partnership</span>
                  </div>
                  <p className="text-sm text-gray-200 font-light leading-relaxed">
                    We view our clients not merely as buyers, but as clinical partners dedicated to saving lives and improving community health.
                  </p>
                </div>

                {/* 3. Integrity & Governance */}
                <div className="bg-white/[0.06] hover:bg-white/[0.1] border border-white/15 rounded-2xl p-6 sm:p-8 flex flex-col gap-3 transition-colors">
                  <div className="flex items-center gap-2.5 text-amber-400 font-bold text-sm">
                    <FiCheckCircle className="text-lg shrink-0" />
                    <span>3. Integrity &amp; Governance</span>
                  </div>
                  <p className="text-sm text-gray-200 font-light leading-relaxed">
                    Operating with transparent commercial practices, fair institutional pricing, and strict statutory adherence.
                  </p>
                </div>

                {/* 4. Reliability in Fulfillment */}
                <div className="bg-white/[0.06] hover:bg-white/[0.1] border border-white/15 rounded-2xl p-6 sm:p-8 flex flex-col gap-3 transition-colors">
                  <div className="flex items-center gap-2.5 text-rose-400 font-bold text-sm">
                    <FiCheckCircle className="text-lg shrink-0" />
                    <span>4. Reliability in Fulfillment</span>
                  </div>
                  <p className="text-sm text-gray-200 font-light leading-relaxed">
                    Mitigating supply chain bottlenecks with responsive regional distribution and logistics.
                  </p>
                </div>

              </div>

            </div>
          )}

          {/* TAB 3: 6. Why Healthcare Institutions Choose Medhawk */}
          {activeTab === 3 && (
            <div className="bg-gradient-to-br from-[#152331] via-[#0d1721] to-[#070c11] rounded-[2rem] p-8 md:p-12 lg:p-16 border border-white/15 shadow-2xl flex flex-col gap-8 animate-fadeIn">
              
              <div className="inline-block bg-white/20 text-white text-xs font-mono font-bold px-3.5 py-1 rounded-full uppercase tracking-wider w-fit">
                6. WHY HEALTHCARE INSTITUTIONS CHOOSE MEDHAWK
              </div>

              <h3 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
                Designed for Hospital Procurement &amp; Tender Confidence
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* 1. Tailored Procurement */}
                <div className="bg-white/[0.06] border border-white/15 rounded-2xl p-6 flex flex-col gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#f06126]/20 border border-[#f06126]/30 flex items-center justify-center text-[#f06126] font-bold">
                    01
                  </div>
                  <h4 className="text-lg font-medium text-white">Tailored Procurement</h4>
                  <p className="text-sm text-gray-300 font-light leading-relaxed">
                    Modular packages suited for new hospital wings, multi-specialty nursing homes, and clinical upgrades.
                  </p>
                </div>

                {/* 2. Broad Spectrum Equipment */}
                <div className="bg-white/[0.06] border border-white/15 rounded-2xl p-6 flex flex-col gap-3">
                  <div className="w-10 h-10 rounded-xl bg-sky-500/20 border border-sky-500/30 flex items-center justify-center text-sky-400 font-bold">
                    02
                  </div>
                  <h4 className="text-lg font-medium text-white">Broad Spectrum Equipment</h4>
                  <p className="text-sm text-gray-300 font-light leading-relaxed">
                    Covering operating theater suites, ICU vital monitors, clinical laboratory centrifuges, and analyzers.
                  </p>
                </div>

                {/* 3. Dedicated Regional Presence */}
                <div className="bg-white/[0.06] border border-white/15 rounded-2xl p-6 flex flex-col gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-bold">
                    03
                  </div>
                  <h4 className="text-lg font-medium text-white">Dedicated Regional Presence</h4>
                  <p className="text-sm text-gray-300 font-light leading-relaxed">
                    Centrally stationed in Bhubaneswar to facilitate timely fulfillment and responsive client communication across Odisha and neighboring territories.
                  </p>
                </div>

              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-white/10 text-xs font-mono text-gray-400">
                <span>Headquarters: Flat No D-3, Ganapati Tower, Gajapati Nagar, Bhubaneswar, Odisha 751013</span>
                <Link href="/contact" className="text-[#f06126] font-semibold flex items-center gap-1 hover:underline">
                  <span>Connect with Procurement Desk</span>
                  <FiArrowRight />
                </Link>
              </div>

            </div>
          )}

        </div>

      </div>
    </section>
  );
}
