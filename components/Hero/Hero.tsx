"use client";

import React, { useRef } from 'react';
import { FiArrowRight } from 'react-icons/fi';
import Link from 'next/link';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP);

export default function Hero() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline();
    
    tl.from('.hero-anim', {
      y: 30,
      opacity: 0,
      duration: 0.8,
      stagger: 0.2,
      ease: 'power3.out',
      delay: 0.2
    });

    tl.from('.hero-35', {
      scale: 0.8,
      opacity: 0,
      duration: 1,
      ease: 'back.out(1.7)'
    }, "-=0.6");
  }, { scope: container });

  return (
    <section 
      ref={container}
      className="relative min-h-[calc(100vh-80px)] flex flex-col justify-center px-6 md:px-[5%] text-white overflow-hidden bg-black md:bg-[url('https://images.unsplash.com/photo-1573164713988-8665fc963095?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')] bg-center bg-cover bg-no-repeat pt-10 md:pt-16 pb-16 md:pb-24"
    >
      <div 
        className="hidden md:block absolute inset-0 z-[1]" 
        style={{ background: 'linear-gradient(to right, rgba(6, 59, 102, 0.85) 0%, rgba(6, 59, 102, 0.5) 60%, rgba(6, 59, 102, 0.15) 100%)' }}
      ></div>

      <div className="relative z-[2] max-w-[680px]">
        <h1 className="hero-anim text-[2.65rem] sm:text-[3.2rem] md:text-[3.5rem] lg:text-[4.5rem] font-normal leading-[1.08] mb-6 tracking-tight text-white">
          Together,<br />
          we equip<br />
          healthcare that<br />
          shapes our future
        </h1>
        
        <p className="hero-anim text-[1.05rem] md:text-[1.15rem] leading-[1.58] mb-8 md:mb-10 text-white/90 max-w-[580px]">
          Medhawk Innovatives is an Indian medical machinery and healthcare supply distributor headquartered in Bhubaneswar, Odisha. We bridge advanced global and domestic medical innovations with regional healthcare institutions—supplying certified surgical machinery, critical care diagnostics, and assistive technologies.
        </p>

        <div className="hero-anim flex flex-col gap-4 items-start md:flex-row md:items-center">
          {/* Button 1: Explore Equipment */}
          <Link 
            href="/equipment"
            className="bg-white text-black md:bg-[var(--primary-color)] md:text-white px-8 md:px-6 py-4 rounded-[14px] md:rounded-md text-[0.95rem] md:text-base font-semibold flex items-center justify-center gap-2.5 transition-all duration-200 hover:bg-gray-100 md:hover:bg-[var(--primary-color)] hover:-translate-y-[1px] w-fit shadow-md md:shadow-none cursor-pointer"
          >
            Explore Equipment <FiArrowRight className="text-lg" />
          </Link>
          
          {/* Button 2: About Medhawk */}
          <Link 
            href="/about"
            className="bg-transparent text-white font-bold text-[1.05rem] md:text-base px-0 md:px-6 py-2.5 md:py-4 md:rounded-md flex items-center gap-2.5 transition-all duration-200 hover:opacity-80 md:bg-[var(--dark-color)] hover:translate-x-1 md:hover:translate-x-0 w-fit cursor-pointer"
          >
            About Medhawk <FiArrowRight className="text-lg" />
          </Link>
        </div>
      </div>

      {/* Mobile "35 products" Graphic (Exact Original Style) */}
      <div className="hero-35 lg:hidden flex flex-col items-center justify-center mt-12 pb-12 w-full z-[2]">
        <div className="text-[9.5rem] sm:text-[11rem] font-black leading-none text-white/95 tracking-[-5px] drop-shadow-[2px_4px_20px_rgba(0,0,0,0.3)]">
          35
        </div>
        <div className="text-[2.2rem] sm:text-[2.5rem] font-light mt-[-1.2rem] opacity-90">
          products
        </div>
      </div>

      {/* Desktop "35 products" Graphic */}
      <div className="hero-35 hidden lg:flex absolute right-[15%] top-1/2 -translate-y-1/2 z-[2] flex-col items-center">
        <div className="text-[13rem] xl:text-[15rem] font-black leading-none text-white/95 tracking-[-8px] drop-shadow-[2px_4px_30px_rgba(0,0,0,0.35)] select-none">
          35
        </div>
        <div className="text-[3rem] font-light mt-[-1.5rem] opacity-90 select-none">
          products
        </div>
      </div>
    </section>
  );
}
