"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { FiArrowRight, FiShield } from "react-icons/fi";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function AboutTeam() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container.current,
        start: "top 80%",
      },
    });

    tl.from(".team-header-anim", {
      y: 35,
      opacity: 0,
      duration: 0.8,
      stagger: 0.15,
      ease: "power3.out",
    });

    tl.from(
      ".team-card-anim",
      {
        y: 45,
        opacity: 0,
        duration: 0.85,
        stagger: 0.15,
        ease: "power3.out",
      },
      "-=0.4"
    );
  }, { scope: container });

  const directors = [
    {
      name: "Amaresh Patnaik",
      role: "Director",
      domain: "Corporate Strategy & Commercial Partnerships",
      desc: "Focus: Corporate strategy, commercial partnerships, and institutional supply chain growth.",
      image: "/directors/amaresh_patnaik.jpeg",
      tag: "Strategy & Growth"
    },
    {
      name: "Sofalin Nayak",
      role: "Director",
      domain: "Operations, Compliance & Vendor Relations",
      desc: "Focus: Operational management, compliance, and vendor relationship development.",
      image: "/directors/sofalin_nayak.jpeg",
      tag: "Operations & Compliance"
    },
    {
      name: "Lalata Keshari Pal",
      role: "Director",
      domain: "Technical Product Portfolio & Market Distribution",
      desc: "Focus: Technical product portfolio oversight, customer engagement, and market distribution.",
      image: "/directors/lalata_keshari_pal.jpeg",
      tag: "Technical Portfolio"
    }
  ];

  return (
    <section ref={container} id="leadership-governance" className="bg-transparent text-white py-14 sm:py-20 px-4 sm:px-8 md:px-10 lg:px-20 font-sans scroll-mt-20">
      <div className="max-w-7xl mx-auto flex flex-col gap-10 sm:gap-14">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 pb-6 border-b border-white/10">
          <div className="max-w-3xl">
            <div className="team-header-anim flex items-center gap-2 mb-3 sm:mb-4">
              <span className="bg-[#f3dfce] text-[#1a1a1a] px-3.5 py-1 rounded-full text-[0.75rem] sm:text-[0.8rem] font-semibold tracking-wide uppercase">
                4. Leadership &amp; Governance
              </span>
            </div>
            <h2 className="team-header-anim text-2xl sm:text-3xl md:text-4xl lg:text-[2.75rem] font-medium tracking-tight text-white mb-3 sm:mb-4">
              Guided by Strategic Leadership
            </h2>
            <p className="team-header-anim text-sm sm:text-base md:text-lg text-white/90 leading-relaxed font-light">
              Medhawk Innovatives is governed by a board of directors committed to advancing healthcare delivery through sound corporate stewardship and focused industry expertise.
            </p>
          </div>

          <div className="team-header-anim shrink-0 w-full sm:w-auto">
            <Link
              href="/contact"
              className="bg-[#f06126] hover:bg-[#e05015] text-white font-semibold py-3 sm:py-3.5 px-6 rounded-lg flex items-center justify-center gap-2 transition-all shadow-md text-sm cursor-pointer"
            >
              <span>Connect with Board</span> <FiArrowRight className="text-base" />
            </Link>
          </div>
        </div>

        {/* 3 Executive Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {directors.map((director, idx) => (
            <div
              key={idx}
              className="team-card-anim bg-white rounded-none overflow-hidden flex flex-col group cursor-pointer shadow-xl transition-transform duration-500 hover:-translate-y-1.5 text-black border border-black/5"
            >
              {/* Image Container with 4:3 aspect ratio and reduced height */}
              <div className="relative w-full aspect-[4/3] max-h-[250px] sm:max-h-[270px] md:max-h-[280px] overflow-hidden shrink-0 bg-slate-900">
                <img
                  src={director.image}
                  alt={director.name}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                
                {/* Director Badge */}
                <div className="absolute top-4 right-4 bg-[#fbbf24] text-black text-[0.68rem] sm:text-[0.72rem] font-bold px-3 py-1 rounded-none uppercase tracking-wider shadow-md">
                  Director
                </div>
              </div>

              {/* Text Content Container */}
              <div className="p-5 pt-7 sm:p-6 sm:pt-8 md:p-7 md:pt-8 flex flex-col flex-grow bg-white relative">
                
                {/* Floating Director Badge on top edge */}
                <div className="absolute top-0 left-5 sm:left-6 -translate-y-1/2 bg-black text-white text-[0.75rem] sm:text-[0.8rem] font-bold px-3.5 py-1 sm:px-4 sm:py-1.5 rounded-none shadow-md z-10 tracking-wide uppercase">
                  Medhawk Board
                </div>

                {/* Director Name */}
                <h3 className="text-lg sm:text-[1.4rem] md:text-[1.5rem] text-black font-normal leading-[1.2] tracking-tight mb-1 sm:mb-1.5 group-hover:text-[var(--primary-color)] transition-colors duration-300">
                  {director.name}
                </h3>

                {/* Domain Title */}
                <div className="text-[10px] sm:text-[11px] font-semibold text-[#f06126] tracking-wide uppercase mb-2.5 sm:mb-3">
                  {director.domain}
                </div>

                {/* Focus / Bio */}
                <p className="text-[#333333] text-xs sm:text-[0.88rem] leading-relaxed flex-grow font-light">
                  {director.desc}
                </p>

                {/* Card Footer with Tag pill and Arrow */}
                <div className="flex justify-between items-center mt-5 sm:mt-6 pt-3 border-t border-gray-100">
                  <div className="border border-black rounded-none flex overflow-hidden">
                    <div className="w-1.5 bg-black self-stretch"></div>
                    <span className="text-black px-2.5 py-1 text-[0.7rem] sm:text-[0.75rem] font-semibold tracking-wide bg-white">
                      {director.tag}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-1 text-black font-semibold text-xs group-hover:text-[#f06126] transition-colors">
                    <span>Connect</span>
                    <FiArrowRight className="text-base transition-transform duration-300 group-hover:translate-x-1" />
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* Bottom Statutory Governance Reassurance Card */}
        <div className="team-header-anim border border-white/20 rounded-none p-5 sm:p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 sm:gap-6 bg-white/5 backdrop-blur-sm">
          <div className="flex items-center gap-3.5 sm:gap-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-none bg-white/10 flex items-center justify-center shrink-0">
              <FiShield className="text-xl sm:text-2xl text-emerald-400" />
            </div>
            <div>
              <h4 className="text-white font-medium text-sm sm:text-base">Fiduciary Governance &amp; Statutory Integrity</h4>
              <p className="text-xs sm:text-sm text-white/80 font-light mt-0.5">
                Operating with transparent commercial practices, fair institutional pricing, and strict statutory adherence under RoC - Cuttack, Odisha.
              </p>
            </div>
          </div>

          <div className="text-[11px] sm:text-xs font-mono text-gray-300 shrink-0 bg-black/40 px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-none border border-white/10">
            CIN: U46596OD2026PTC053348
          </div>
        </div>

      </div>
    </section>
  );
}
