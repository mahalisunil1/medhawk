"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { FiArrowRight, FiArrowDown, FiShield, FiCheckCircle } from "react-icons/fi";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export default function AboutHero() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline();

    tl.from(".about-hero-anim", {
      y: 35,
      opacity: 0,
      duration: 0.85,
      stagger: 0.18,
      ease: "power3.out",
      delay: 0.15,
    });
  }, { scope: container });

  return (
    <section
      ref={container}
      className="bg-transparent text-white pt-10 sm:pt-14 md:pt-16 pb-12 sm:pb-16 px-4 sm:px-8 md:px-12 lg:px-20 relative overflow-hidden font-sans"
    >
      <div className="max-w-7xl mx-auto relative z-10 flex flex-col gap-10 sm:gap-14">
        
        {/* Top Header Row: Exact Brief Content */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8 lg:gap-10">
          
          {/* Left Text Content */}
          <div className="max-w-3xl">
            
            {/* 1. Eyebrow Tag */}
            <div className="about-hero-anim inline-flex items-center gap-2 bg-[#f3dfce] text-[#1a1a1a] px-3.5 py-1.5 rounded-full text-[0.75rem] sm:text-[0.8rem] font-bold tracking-wider uppercase mb-5 sm:mb-6 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse"></span>
              <span>About Our Company</span>
              <span className="text-black/30">|</span>
              <span className="text-[#1a1a1a]">Bhubaneswar, Odisha</span>
            </div>

            {/* 1. Page Headline (H1) */}
            <h1 className="about-hero-anim text-2xl sm:text-4xl md:text-5xl lg:text-[3.65rem] font-normal tracking-tight leading-[1.15] sm:leading-[1.12] mb-5 sm:mb-6 text-white break-words">
              Strengthening Healthcare Infrastructure Through Dependable Medical &amp; Surgical Technologies
            </h1>

            {/* 1. Hero Lead Paragraph */}
            <p className="about-hero-anim text-sm sm:text-base md:text-lg text-white/90 leading-relaxed max-w-2xl font-light">
              Medhawk Innovatives Private Limited is an Indian medical machinery and healthcare supply distributor headquartered in Bhubaneswar, Odisha. We bridge advanced global and domestic medical innovations with regional healthcare institutions—supplying certified surgical machinery, critical care diagnostics, and scientific laboratory instruments to hospitals, clinics, and research laboratories.
            </p>
          </div>

          {/* Right Action Gateway Buttons */}
          <div className="about-hero-anim shrink-0 flex flex-col sm:flex-row lg:flex-col gap-3 w-full sm:w-auto lg:w-fit">
            <Link
              href="/contact"
              className="bg-[#f06126] hover:bg-[#e05015] text-white font-semibold py-3.5 sm:py-4 px-6 sm:px-8 rounded-xl flex items-center justify-center gap-2.5 transition-all shadow-lg hover:-translate-y-0.5 text-sm sm:text-base cursor-pointer text-center"
            >
              <span>Connect with Our Team</span>
              <FiArrowRight className="text-lg shrink-0" />
            </Link>

            <a
              href="#corporate-master-data"
              className="bg-white/10 hover:bg-white/15 border border-white/20 text-white font-medium py-3 sm:py-3.5 px-5 sm:px-6 rounded-xl flex items-center justify-center gap-2 transition-all backdrop-blur-sm text-xs sm:text-sm cursor-pointer text-center"
            >
              <FiShield className="text-sky-300 shrink-0" />
              <span>Corporate Master Data</span>
              <FiArrowDown className="text-xs opacity-70 shrink-0" />
            </a>
          </div>

        </div>

        {/* Quick Statutory Compliance Bar */}
        <div className="about-hero-anim flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 pt-6 sm:pt-8 border-t border-white/10 text-xs text-white/70 font-mono">
          <div className="flex flex-wrap items-center gap-3 sm:gap-5">
            <span className="flex items-center gap-1.5">
              <FiCheckCircle className="text-emerald-400 shrink-0" /> RoC - Cuttack, Odisha
            </span>
            <span className="text-white/20 hidden sm:inline">•</span>
            <span className="flex items-center gap-1.5">
              <FiShield className="text-sky-300 shrink-0" /> CIN: U46596OD2026PTC053348
            </span>
            <span className="text-white/20 hidden sm:inline">•</span>
            <span className="text-gray-300">
              Auth. Capital: ₹15,00,000 | Paid-up: ₹1,00,000
            </span>
          </div>

          <div className="text-gray-400 font-sans text-xs">
            Registered Office: <span className="text-white">Ganapati Tower, Gajapati Nagar, Bhubaneswar 751013</span>
          </div>
        </div>

      </div>
    </section>
  );
}
