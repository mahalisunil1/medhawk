"use client";

import React from 'react';
import Link from 'next/link';
import { FiPhoneCall, FiMail, FiMapPin, FiShield } from 'react-icons/fi';
import { COMPANY_DETAILS, EQUIPMENT_CATEGORIES } from '@/data/equipment';

export default function Footer() {
  return (
    <footer 
      className="relative pt-20 pb-10 px-6 md:px-[5%] text-white overflow-hidden border-t border-white/5"
      style={{
        background: 'radial-gradient(circle at 0% 50%, #173d59 0%, #061524 40%, #02050a 100%)'
      }}
    >
      <div className="max-w-[1400px] mx-auto relative z-10 flex flex-col gap-16">
        
        {/* Exact Original Newsletter/Procurement Box */}
        <div className="border border-white/10 rounded-[1.5rem] p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-8 bg-white/5 backdrop-blur-sm">
          <div className="flex flex-col gap-2">
            <h3 className="text-[1.2rem] md:text-[1.3rem] font-bold tracking-wide">
              Equipping Hospitals, Clinics &amp; Diagnostic Laboratories
            </h3>
            <p className="text-[0.95rem] text-white/70">
              Request formal B2B product specifications, OEM warranty details, or bulk tender pricing schedules from our Bhubaneswar office.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link 
              href="/contact"
              className="bg-[#f06126] hover:bg-[#e05015] transition-colors text-white font-semibold py-3 px-8 rounded-lg whitespace-nowrap shadow-sm"
            >
              Request Quotation
            </Link>
            <a 
              href={`tel:${COMPANY_DETAILS.phone.replace(/[^0-9+]/g, '')}`}
              className="border border-white/20 hover:bg-white/10 transition-colors text-white font-semibold py-3 px-6 rounded-lg whitespace-nowrap flex items-center gap-2"
            >
              <FiPhoneCall className="text-[#f06126]" />
              {COMPANY_DETAILS.phone}
            </a>
          </div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          
          {/* Column 1: Equipment Categories */}
          <div className="flex flex-col gap-4">
            <h4 className="text-[1.05rem] font-semibold text-white/90 mb-2">Equipment Categories</h4>
            <ul className="flex flex-col gap-3 text-[0.9rem] text-white/70">
              {EQUIPMENT_CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <Link 
                    href={`/equipment?category=${cat.slug}`} 
                    className="hover:text-white transition-colors flex items-center justify-between group"
                  >
                    <span>{cat.name}</span>
                    <span className="text-xs text-white/40 group-hover:text-white/60">({cat.count})</span>
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <Link href="/equipment" className="text-xs font-bold text-[#f06126] hover:underline">
                  View All 35 Products →
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: Flagship Products */}
          <div className="flex flex-col gap-4">
            <h4 className="text-[1.05rem] font-semibold text-white/90 mb-2">Featured Products</h4>
            <ul className="flex flex-col gap-3 text-[0.9rem] text-white/70">
              <li><Link href="/equipment?category=vision-assistance" className="hover:text-white transition-colors">Saarthi Smart Assistive Aid</Link></li>
              <li><Link href="/equipment?category=vision-assistance" className="hover:text-white transition-colors">Jyoti AI Pro Visual Assistant</Link></li>
              <li><Link href="/equipment?category=health-monitoring" className="hover:text-white transition-colors">Talking Blood Pressure Monitor</Link></li>
              <li><Link href="/equipment?category=health-monitoring" className="hover:text-white transition-colors">Voice Oximeter &amp; Glucose Kits</Link></li>
              <li><Link href="/equipment?category=seating-mobility" className="hover:text-white transition-colors">Motorised All-Terrain Wheelchair</Link></li>
              <li><Link href="/equipment?category=hearing-communication" className="hover:text-white transition-colors">Optima Digital DSP Hearing Aids</Link></li>
            </ul>
          </div>

          {/* Column 3: Corporate & Governance */}
          <div className="flex flex-col gap-4">
            <h4 className="text-[1.05rem] font-semibold text-white/90 mb-2">Corporate &amp; Governance</h4>
            <ul className="flex flex-col gap-3 text-[0.9rem] text-white/70">
              <li><Link href="/about" className="hover:text-white transition-colors">About Medhawk Innovatives</Link></li>
              <li><Link href="/about#vision" className="hover:text-white transition-colors">Vision &amp; Strategic Mission</Link></li>
              <li><Link href="/about#team" className="hover:text-white transition-colors">Board of Directors</Link></li>
              <li><Link href="/about#compliance" className="hover:text-white transition-colors">MCA Regulatory Record</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Institutional Tenders</Link></li>
            </ul>
          </div>

          {/* Column 4: Registered Office & Contacts */}
          <div className="flex flex-col gap-4">
            <h4 className="text-[1.05rem] font-semibold text-white/90 mb-2">Registered Office</h4>
            <div className="flex flex-col gap-3 text-[0.9rem] text-white/70">
              <div className="flex items-start gap-2.5">
                <FiMapPin className="text-[#f06126] text-base shrink-0 mt-1" />
                <span className="leading-relaxed">
                  Flat No. D-3, Ganapati Tower, Gajapati Nagar, Regional Research Laboratory, Khordha, Bhubaneswar, Odisha – 751013, India
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <FiPhoneCall className="text-[#f06126] text-base shrink-0" />
                <a href={`tel:${COMPANY_DETAILS.phone.replace(/[^0-9+]/g, '')}`} className="hover:text-white">
                  {COMPANY_DETAILS.phone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <FiMail className="text-[#f06126] text-base shrink-0" />
                <a href={`mailto:${COMPANY_DETAILS.email}`} className="hover:text-white">
                  {COMPANY_DETAILS.email}
                </a>
              </div>
              <div className="flex items-center gap-2.5 pt-2 text-xs text-white/50">
                <FiShield className="text-[#f06126] text-base shrink-0" />
                <span>CIN: {COMPANY_DETAILS.cin}</span>
              </div>
            </div>
          </div>

        </div>

        {/* Statutory Compliance Bar */}
        <div className="py-6 border-y border-white/10 flex flex-wrap items-center justify-between gap-6 text-xs text-white/60">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
            <span>Registrar of Companies: <strong>RoC - Cuttack</strong></span>
          </div>
          <div>
            <span>Primary Activity: <strong>Wholesale of scientific, medical, and surgical machinery and equipment</strong></span>
          </div>
          <div>
            <span>Incorporation Date: <strong>April 7, 2026</strong></span>
          </div>
        </div>

        {/* Copyright & Official Logo */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-white/50 pt-2">
          <div className="flex items-center gap-4">
            <Link href="/" className="hover:opacity-80 transition-opacity shrink-0">
              <img 
                src="/logo-white.svg" 
                alt="Medhawk Innovatives" 
                className="h-6 md:h-7 w-auto object-contain"
              />
            </Link>
            <p>© {new Date().getFullYear()} {COMPANY_DETAILS.name}. All rights reserved.</p>
          </div>
          <div className="flex items-center gap-6">
            <Link href="/about#compliance" className="hover:text-white transition-colors">Statutory Compliance</Link>
            <Link href="/equipment" className="hover:text-white transition-colors">Product Catalog</Link>
            <Link href="/contact" className="hover:text-white transition-colors">Procurement</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
