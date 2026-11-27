"use client";

import React, { useRef } from 'react';
import Link from 'next/link';
import { FiArrowRight, FiPhoneCall, FiMail, FiMapPin } from 'react-icons/fi';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { COMPANY_DETAILS } from '@/data/equipment';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function HomeCTA() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.from('.cta-box-anim', {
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
    <section ref={container} className="bg-black text-white px-6 md:px-[5%] py-24 border-t border-white/10">
      <div className="max-w-[1400px] mx-auto">
        <div className="cta-box-anim bg-gradient-to-r from-[#003459] via-[#004e6e] to-[#008080] rounded-[2.5rem] p-10 md:p-16 shadow-2xl relative overflow-hidden flex flex-col lg:flex-row justify-between items-center gap-12">
          
          {/* Subtle Glow */}
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white/5 rounded-full blur-3xl pointer-events-none"></div>

          {/* Left Text */}
          <div className="flex-1 max-w-2xl relative z-10">
            <span className="bg-white/20 text-white text-xs font-bold uppercase tracking-widest px-3.5 py-1.5 rounded-full mb-6 inline-block">
              Institutional Procurement Desk
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight text-white leading-tight mb-6">
              Partner With Us for Your Healthcare Procurement Needs
            </h2>
            <p className="text-white/85 text-base md:text-lg leading-relaxed mb-8 font-normal">
              Whether you are setting up a specialized surgical unit, equipping hospital wards, or upgrading diagnostic lab instrumentation, our team in Bhubaneswar is ready to assist with product specifications and competitive institutional pricing.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs md:text-sm text-white/90">
              <div className="flex items-center gap-2.5">
                <FiPhoneCall className="text-[#2dd4bf] text-base shrink-0" />
                <span>Call: <strong className="text-white">{COMPANY_DETAILS.phone}</strong></span>
              </div>
              <div className="flex items-center gap-2.5">
                <FiMail className="text-[#2dd4bf] text-base shrink-0" />
                <span>Email: <strong className="text-white">{COMPANY_DETAILS.email}</strong></span>
              </div>
              <div className="flex items-center gap-2.5 sm:col-span-2">
                <FiMapPin className="text-[#2dd4bf] text-base shrink-0" />
                <span>{COMPANY_DETAILS.shortAddress} (RoC Cuttack Registered)</span>
              </div>
            </div>
          </div>

          {/* Right Action Buttons */}
          <div className="flex flex-col gap-4 w-full sm:w-auto shrink-0 relative z-10">
            <Link
              href="/contact"
              className="bg-white text-[#003459] hover:bg-gray-100 font-bold px-8 py-4 rounded-xl text-center flex items-center justify-center gap-2.5 shadow-xl hover:-translate-y-0.5 transition-all text-base"
            >
              Connect with Our Team <FiArrowRight className="text-lg" />
            </Link>
            <Link
              href="/equipment"
              className="bg-black/30 hover:bg-black/40 text-white font-semibold px-8 py-4 rounded-xl text-center flex items-center justify-center gap-2.5 border border-white/20 transition-all text-base"
            >
              Explore Equipment Catalog
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}
