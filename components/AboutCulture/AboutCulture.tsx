"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

export default function AboutCulture() {
  return (
    <section className="relative w-full bg-[#96ADBE] z-50 -mt-16 rounded-t-[3rem] px-6 md:px-16 lg:px-24 py-20 overflow-hidden font-sans">
      <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-16 lg:gap-20 items-center max-w-[75rem] mx-auto w-full">
        
        {/* Left Content */}
        <div className="flex flex-col gap-8 max-w-xl">
          <div className="bg-white text-black self-start px-5 py-2 rounded-full text-[10px] font-extrabold tracking-widest uppercase shadow-sm">
            INSTITUTIONAL ADVANTAGE
          </div>
          
          <h2 className="text-4xl md:text-[3.2rem] lg:text-[3.4rem] font-light leading-[1.1] tracking-tight text-[#1A1A1A] mb-2">
            Why Healthcare Institutions Choose Medhawk
          </h2>
          
          <div className="flex flex-col gap-5 text-[#1A1A1A] text-[15.5px] leading-[1.7] font-medium pr-4 pt-2">
            <div>
              <h4 className="font-bold text-base text-black mb-1">Tailored Procurement</h4>
              <p>Modular packages suited for newly planned hospital wings, multi-specialty nursing home setups, and departmental clinical technology upgrades.</p>
            </div>
            <div>
              <h4 className="font-bold text-base text-black mb-1">Broad Spectrum Equipment</h4>
              <p>Covering operating theater surgical suites, ICU vital monitors, patient diagnostic telemetry, and clinical laboratory centrifuges and analyzers.</p>
            </div>
            <div>
              <h4 className="font-bold text-base text-black mb-1">Dedicated Regional Presence</h4>
              <p>Centrally stationed in Bhubaneswar to facilitate timely fulfillment, direct communication, and responsive client care across Odisha and neighboring territories.</p>
            </div>
          </div>

          <Link
            href="/contact"
            className="mt-4 bg-white text-black self-start px-7 py-3.5 rounded-md text-[13px] font-bold flex items-center gap-3 hover:bg-gray-100 transition-colors"
          >
            Inquire for Hospital Supply <FiArrowRight className="text-lg" />
          </Link>
        </div>

        {/* Right Story Widget Container */}
        <div className="flex flex-col items-center gap-4 lg:ml-auto mr-12 mt-8 lg:mt-0">
          <p className="text-black font-bold text-[13px] tracking-wide">Regional Supply Center</p>
          
          <div className="relative w-full min-w-[280px] max-w-[300px] aspect-[9/16] rounded-[2rem] overflow-visible shadow-2xl">
            {/* Story Image Base */}
            <div className="absolute inset-0 rounded-[2rem] overflow-hidden bg-black">
              <Image src="/medical_device_cart.jpg" alt="Medhawk Medical Equipment" fill className="object-cover" />
              {/* Top Gradient for UI readability */}
              <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-black/60 to-transparent"></div>
            </div>

            {/* Story Top UI */}
            <div className="absolute top-5 left-4 right-4 flex flex-col gap-3">
              {/* Progress Bars */}
              <div className="flex gap-1.5">
                <div className="h-0.5 bg-white flex-1 rounded-full opacity-100"></div>
                <div className="h-0.5 bg-white/40 flex-1 rounded-full"></div>
                <div className="h-0.5 bg-white/40 flex-1 rounded-full"></div>
                <div className="h-0.5 bg-white/40 flex-1 rounded-full"></div>
              </div>
              
              {/* Profile Header */}
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-black flex items-center justify-center">
                  <span className="text-white text-[6px] font-bold tracking-widest">MH</span>
                </div>
                <span className="text-white text-[10px] font-bold tracking-wider">Medhawk Innovatives</span>
              </div>
            </div>

            {/* Bottom Glowing Logo Badge */}
            <div className="absolute right-4 -bottom-8 flex flex-col items-center">
              <div className="w-[85px] h-[85px] rounded-full bg-gradient-to-br from-[#0B84D8] via-[#0062e0] to-[#02918F] p-[3px] shadow-[0_0_20px_rgba(11,132,216,0.4)]">
                <div className="w-full h-full bg-black rounded-full flex items-center justify-center p-2.5">
                  <img 
                    src="/logo-icon.svg" 
                    alt="Medhawk Emblem" 
                    className="w-10 h-10 object-contain"
                  />
                </div>
              </div>
              <div className="bg-[#02918F] text-white text-[8px] font-bold px-2.5 py-0.5 rounded-full mt-1.5 z-10 uppercase tracking-wider">
                Bhubaneswar
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
