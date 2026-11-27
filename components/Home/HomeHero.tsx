"use client";

import React, { useRef } from 'react';
import Link from 'next/link';
import { FiArrowRight, FiShield, FiPhoneCall, FiCheckCircle } from 'react-icons/fi';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { COMPANY_DETAILS } from '@/data/equipment';

gsap.registerPlugin(useGSAP);

export default function HomeHero() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline();
    
    tl.from('.hero-anim', {
      y: 30,
      opacity: 0,
      duration: 0.8,
      stagger: 0.15,
      ease: 'power3.out',
      delay: 0.1
    });

    tl.from('.hero-badge-anim', {
      scale: 0.9,
      opacity: 0,
      duration: 0.6,
      ease: 'back.out(1.5)'
    }, "-=0.5");
  }, { scope: container });

  return (
    <section 
      ref={container}
      className="relative min-h-[90vh] flex flex-col justify-center px-6 md:px-[5%] text-white overflow-hidden bg-gradient-to-b from-[#020b17] via-[#051528] to-black -mt-[80px] pt-[120px] pb-16 md:py-28"
    >
      {/* Subtle glow backdrop */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-[#008080]/15 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="relative z-10 max-w-[1400px] mx-auto w-full">
        {/* Top Eyebrow Tag */}
        <div className="hero-anim inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#008080]/20 border border-[#008080]/40 text-[#2dd4bf] text-xs font-semibold uppercase tracking-wider mb-6">
          <span className="w-2 h-2 rounded-full bg-[#2dd4bf] animate-pulse"></span>
          B2B Medical & Assistive Machinery Distributor • Bhubaneswar, Odisha
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Text Column */}
          <div className="lg:col-span-8 flex flex-col items-start">
            <h1 className="hero-anim text-[2.5rem] sm:text-[3.5rem] md:text-[4.2rem] lg:text-[4.8rem] font-normal leading-[1.08] mb-6 tracking-tight text-white">
              Strengthening Healthcare &<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-sky-200 to-[#2dd4bf]">
                Assistive Infrastructure
              </span>
            </h1>

            <p className="hero-anim text-base sm:text-lg md:text-xl leading-relaxed mb-8 text-white/80 max-w-2xl font-normal">
              Medhawk Innovatives Private Limited is an Indian medical machinery and healthcare supply distributor headquartered in Bhubaneswar, Odisha. We partner with multi-specialty hospitals, surgical centers, and diagnostic laboratories across Eastern India to supply certified surgical equipment, vital diagnostics, and assistive technologies.
            </p>

            {/* CTAs */}
            <div className="hero-anim flex flex-col sm:flex-row gap-4 items-stretch sm:items-center w-full sm:w-auto mb-10">
              <Link 
                href="/equipment"
                className="bg-[#008080] hover:bg-[#006666] text-white px-8 py-4 rounded-xl text-base font-semibold flex items-center justify-center gap-2.5 transition-all duration-200 shadow-lg shadow-[#008080]/30 hover:-translate-y-0.5 cursor-pointer"
              >
                Explore 35 Equipment Items <FiArrowRight className="text-lg" />
              </Link>
              
              <Link 
                href="/contact"
                className="bg-white/10 hover:bg-white/15 text-white border border-white/15 px-8 py-4 rounded-xl text-base font-semibold flex items-center justify-center gap-2.5 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
              >
                Institutional Procurement
              </Link>
            </div>

            {/* Statutory Compliance Bar */}
            <div className="hero-anim flex flex-wrap items-center gap-y-2 gap-x-6 text-xs text-white/60 pt-6 border-t border-white/10 w-full">
              <span className="flex items-center gap-2">
                <FiShield className="text-[#2dd4bf]" />
                RoC Cuttack • CIN: <strong className="text-white font-mono">{COMPANY_DETAILS.cin}</strong>
              </span>
              <span>•</span>
              <span>Incorporated: April 7, 2026</span>
              <span>•</span>
              <a href={`tel:${COMPANY_DETAILS.phone.replace(/[^0-9+]/g, '')}`} className="text-[#2dd4bf] hover:underline flex items-center gap-1.5">
                <FiPhoneCall /> Hotline: {COMPANY_DETAILS.phone}
              </a>
            </div>
          </div>

          {/* Right Floating Stat Card */}
          <div className="lg:col-span-4 hero-badge-anim">
            <div className="bg-gradient-to-b from-[#0b172a] to-[#060e1c] border border-white/10 rounded-3xl p-8 backdrop-blur-xl shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#008080]/10 rounded-full blur-2xl"></div>

              <div className="flex items-center justify-between mb-8 pb-6 border-b border-white/10">
                <div>
                  <p className="text-xs uppercase tracking-widest text-[#2dd4bf] font-bold">Catalog Overview</p>
                  <p className="text-2xl font-bold text-white mt-1">Product Lines</p>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-[#008080]/20 border border-[#008080]/40 flex items-center justify-center text-[#2dd4bf] font-black text-xl">
                  35
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-white/70">Vision Assistance</span>
                  <span className="font-semibold text-white bg-white/5 px-2.5 py-0.5 rounded-md border border-white/5">5 Products</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-white/70">Daily Living Independence</span>
                  <span className="font-semibold text-white bg-white/5 px-2.5 py-0.5 rounded-md border border-white/5">10 Products</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-white/70">Accessible Health Monitoring</span>
                  <span className="font-semibold text-white bg-white/5 px-2.5 py-0.5 rounded-md border border-white/5">8 Products</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-white/70">Seating & Mobility</span>
                  <span className="font-semibold text-white bg-white/5 px-2.5 py-0.5 rounded-md border border-white/5">4 Products</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-white/70">Hearing & Communication</span>
                  <span className="font-semibold text-white bg-white/5 px-2.5 py-0.5 rounded-md border border-white/5">8 Products</span>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10">
                <Link 
                  href="/equipment"
                  className="w-full bg-white/10 hover:bg-[#008080] text-white py-3 rounded-xl text-center text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
                >
                  Browse Full Catalog <FiArrowRight className="text-sm" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
