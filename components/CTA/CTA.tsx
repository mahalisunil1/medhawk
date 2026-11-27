"use client";

import React, { useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function CTA() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.from('.cta-anim', {
      scrollTrigger: {
        trigger: container.current,
        start: 'top 85%',
      },
      y: 40,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
      clearProps: 'all'
    });
  }, { scope: container });

  return (
    <section className="bg-[var(--dark-color)] px-[5%] pt-8 pb-20 md:pb-24" ref={container}>
      <div className="cta-anim bg-[#EBEAE3] rounded-[2rem] p-10 md:p-14 lg:p-16 flex flex-col lg:flex-row justify-between items-center gap-12 lg:gap-8">
        
        {/* Left Side Content */}
        <div className="flex-1 flex flex-col gap-5 max-w-[800px]">
          <h2 className="text-[2.2rem] md:text-[2.6rem] lg:text-[2.9rem] font-normal leading-[1.15] text-[#1a1a1a] tracking-tight">
            Partner With Us for Your Healthcare Procurement Needs
          </h2>
          <p className="text-[1rem] md:text-[1.1rem] text-[#333333] leading-relaxed max-w-[95%]">
            Whether you are setting up a specialized surgical unit or upgrading diagnostic lab instrumentation, our team in Bhubaneswar is ready to assist with product specifications and competitive institutional pricing.
          </p>
          <p className="text-[0.8rem] text-gray-500 mt-2">
            *Official B2B supplier registered under RoC-Cuttack (CIN: U46596OD2026PTC053348).
          </p>
        </div>

        {/* Right Side Visuals & Button */}
        <div className="flex flex-col items-center gap-8 lg:mr-8">
          {/* Overlapping Avatars */}
          <div className="flex -space-x-3">
            <img 
              className="w-[4.5rem] h-[4.5rem] rounded-full border-[3px] border-[#EBEAE3] object-cover shadow-sm" 
              src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=150&q=80" 
              alt="Medical Procurement Officer" 
            />
            <img 
              className="w-[4.5rem] h-[4.5rem] rounded-full border-[3px] border-[#EBEAE3] object-cover shadow-sm" 
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80" 
              alt="Clinical Coordinator" 
            />
            <img 
              className="w-[4.5rem] h-[4.5rem] rounded-full border-[3px] border-[#EBEAE3] object-cover shadow-sm" 
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80" 
              alt="Technical Director" 
            />
            <img 
              className="w-[4.5rem] h-[4.5rem] rounded-full border-[3px] border-[#EBEAE3] object-cover shadow-sm" 
              src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80" 
              alt="Operations Lead" 
            />
          </div>
          
          {/* Button with Translucent Ring (Themed) */}
          <div className="p-1.5 rounded-[14px] bg-[var(--primary-color)]/20 shadow-sm transition-transform duration-200 hover:-translate-y-1">
            <Link 
              href="/contact"
              className="bg-[var(--primary-color)] hover:bg-[#0070c0] text-white font-semibold py-3.5 px-7 rounded-[10px] whitespace-nowrap block text-center"
            >
              Connect with Our Team
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}
