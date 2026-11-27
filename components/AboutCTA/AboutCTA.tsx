"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function AboutCTA() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.from(".cta-box-anim", {
      scrollTrigger: {
        trigger: container.current,
        start: "top 85%",
      },
      y: 35,
      opacity: 0,
      duration: 0.85,
      ease: "power3.out",
    });

    gsap.from(".cta-avatar-anim", {
      scrollTrigger: {
        trigger: container.current,
        start: "top 85%",
      },
      scale: 0.8,
      opacity: 0,
      duration: 1,
      stagger: 0.08,
      ease: "back.out(1.7)",
      delay: 0.2,
    });
  }, { scope: container });

  return (
    <section ref={container} className="relative w-full bg-transparent z-50 px-4 sm:px-8 md:px-16 lg:px-24 py-16 sm:py-24 lg:py-32 overflow-hidden flex justify-center font-sans">
      
      {/* Main CTA Card */}
      <div className="cta-box-anim w-full max-w-[80rem] bg-[#EAE9E2] rounded-2xl sm:rounded-[2rem] p-6 sm:p-10 md:p-14 lg:px-20 lg:py-24 grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-10 lg:gap-16 items-center shadow-2xl">
        
        {/* Left Content */}
        <div className="flex flex-col gap-4 sm:gap-6">
          <div className="inline-block bg-black text-white px-3.5 py-1.5 rounded-full text-[10px] sm:text-xs font-bold tracking-wider uppercase w-fit">
            7. CLOSING CALL-TO-ACTION (CTA)
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.8rem] font-light text-[#1A1A1A] tracking-tight mb-1 sm:mb-2">
            Partner With Us for Your Healthcare Procurement Needs
          </h2>
          
          <div className="flex flex-col text-[#1A1A1A] text-sm sm:text-[15px] leading-[1.7] font-medium max-w-[34rem]">
            <p>
              Whether you are setting up a specialized surgical unit or upgrading diagnostic lab instrumentation, our team is ready to assist with product specifications and competitive institutional pricing.
            </p>
          </div>

          <Link
            href="/contact"
            className="mt-2 sm:mt-4 bg-[#F06432] text-white self-start px-7 sm:px-8 py-3.5 sm:py-4 rounded-xl text-sm sm:text-[15px] font-bold flex items-center gap-2 hover:bg-[#d65a2d] transition-all shadow-md hover:-translate-y-0.5"
          >
            <span>Connect with Our Team</span> <FiArrowRight className="text-lg" />
          </Link>
        </div>

        {/* Right Content - 6-Avatar Circular Ring (Responsive scale to prevent overflow on 320px-360px screens) */}
        <div className="flex justify-center items-center lg:ml-auto lg:mr-6 overflow-hidden py-4">
          <div className="relative w-[240px] h-[240px] sm:w-[280px] sm:h-[280px] md:w-[300px] md:h-[300px] scale-90 sm:scale-100">
            
            {/* Top */}
            <div className="cta-avatar-anim absolute left-[85px] sm:left-[100px] md:left-[110px] top-[0px] w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden shadow-lg z-10 transition-transform hover:scale-110">
              <Image src="/team_1.jpg" alt="Medhawk Team" fill className="object-cover" />
            </div>
            
            {/* Top Right */}
            <div className="cta-avatar-anim absolute left-[165px] sm:left-[190px] md:left-[205px] top-[45px] sm:top-[55px] w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden shadow-lg z-10 transition-transform hover:scale-110">
              <Image src="/team_2.jpg" alt="Medhawk Team" fill className="object-cover" />
            </div>
            
            {/* Bottom Right */}
            <div className="cta-avatar-anim absolute left-[165px] sm:left-[190px] md:left-[205px] top-[135px] sm:top-[155px] md:top-[165px] w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden shadow-lg z-10 transition-transform hover:scale-110">
              <Image src="/team_3.jpg" alt="Medhawk Team" fill className="object-cover" />
            </div>
            
            {/* Bottom */}
            <div className="cta-avatar-anim absolute left-[85px] sm:left-[100px] md:left-[110px] top-[175px] sm:top-[205px] md:top-[220px] w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden shadow-lg z-10 transition-transform hover:scale-110">
              <Image src="/team_5.jpg" alt="Medhawk Team" fill className="object-cover" />
            </div>
            
            {/* Bottom Left */}
            <div className="cta-avatar-anim absolute left-[10px] sm:left-[15px] top-[135px] sm:top-[155px] md:top-[165px] w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden shadow-lg z-10 transition-transform hover:scale-110">
              <Image src="/team_4.jpg" alt="Medhawk Team" fill className="object-cover" />
            </div>
            
            {/* Top Left */}
            <div className="cta-avatar-anim absolute left-[10px] sm:left-[15px] top-[45px] sm:top-[55px] w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden shadow-lg z-10 transition-transform hover:scale-110">
              <Image src="/team_1.jpg" alt="Medhawk Team" fill className="object-cover" />
            </div>

            {/* Center Hub */}
            <div className="absolute inset-0 m-auto w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-black text-white flex items-center justify-center font-bold text-[10px] sm:text-xs shadow-md tracking-wider">
              MH
            </div>
            
          </div>
        </div>

      </div>

    </section>
  );
}
