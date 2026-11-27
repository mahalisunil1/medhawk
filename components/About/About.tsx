"use client";

import React, { useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiArrowRight } from 'react-icons/fi';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function About() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.from('.about-anim', {
      scrollTrigger: {
        trigger: container.current,
        start: 'top 80%',
      },
      y: 40,
      opacity: 0,
      duration: 0.8,
      stagger: 0.15,
      ease: 'power3.out',
      clearProps: 'all'
    });
  }, { scope: container });

  return (
    <section ref={container} className="bg-[#EAE9E4] px-[5%] py-16 md:py-20 flex flex-col lg:flex-row justify-between items-center gap-12 lg:gap-8">
      {/* Left side text */}
      <div className="flex-1 flex flex-col items-start gap-7 max-w-[680px]">
        {/* Badge */}
        <div className="about-anim bg-black text-white text-[0.75rem] font-bold px-4 py-1.5 rounded-full uppercase tracking-wider w-fit">
          About Medhawk
        </div>

        {/* Heading */}
        <h2 className="about-anim text-[2.4rem] sm:text-[2.8rem] lg:text-[3.3rem] font-normal leading-[1.08] text-[#1a1a1a] tracking-tight">
          Driven by Precision, Grounded in Care
        </h2>

        {/* Paragraphs */}
        <div className="about-anim flex flex-col gap-5 text-[1rem] sm:text-[1.05rem] text-[#333333] leading-relaxed font-normal">
          <p>
            Modern healthcare requires speed, unwavering diagnostic accuracy, and uncompromising reliability. Medhawk Innovatives was incorporated in April 2026 under the Registrar of Companies (RoC-Cuttack) to address the growing demand for modern clinical infrastructure across eastern India and beyond.
          </p>
          <p>
            Located in Bhubaneswar, the company operates in the wholesale distribution of scientific, medical, and surgical machinery and equipment. From operating theaters and ICU monitoring bays to pathology testing laboratories, we equip healthcare practitioners with dependable technologies that safeguard patient outcomes and streamline institutional procurement.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="about-anim flex flex-wrap items-center gap-6 mt-1">
          <Link 
            href="/about"
            className="bg-black text-white px-7 py-3.5 rounded-[12px] font-bold flex items-center gap-2 transition-transform duration-200 hover:-translate-y-0.5 shadow-sm text-[0.95rem]"
          >
            About Us <FiArrowRight className="text-lg" />
          </Link>
          
          <Link 
            href="/about#compliance"
            className="text-[0.95rem] font-bold text-[#1a1a1a] hover:opacity-70 transition-opacity flex items-center gap-2"
          >
            Regulatory Master Data →
          </Link>
        </div>
      </div>

      {/* Right side balanced image */}
      <div className="flex-1 w-full lg:w-auto flex justify-center lg:justify-end">
        <div className="about-anim relative w-full max-w-[520px] aspect-[4/3] lg:aspect-[4/3.4] rounded-[2rem] overflow-hidden shadow-2xl">
          <img 
            src="/images/about.jpg" 
            alt="Medhawk Innovatives medical machinery distribution" 
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
