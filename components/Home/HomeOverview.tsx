"use client";

import React, { useRef } from 'react';
import Link from 'next/link';
import { FiArrowRight, FiShield, FiFileText, FiMapPin, FiPhone } from 'react-icons/fi';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { COMPANY_DETAILS } from '@/data/equipment';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function HomeOverview() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.from('.overview-anim', {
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
    <section ref={container} className="bg-black text-white px-6 md:px-[5%] py-24 border-t border-white/10">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="overview-anim inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white/80 text-xs font-semibold uppercase tracking-wider w-fit">
              About Medhawk Innovatives
            </div>

            <h2 className="overview-anim text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-white leading-tight">
              A Specialized B2B Supplier of Scientific, Medical & Assistive Equipment
            </h2>

            <div className="overview-anim text-white/80 text-base leading-relaxed space-y-4 font-normal">
              <p>
                Headquartered in Bhubaneswar, Odisha, <strong>Medhawk Innovatives Private Limited</strong> bridges advanced global and domestic medical innovations with regional healthcare institutions. We equip multi-specialty hospitals, surgical centers, and diagnostic laboratories with certified medical infrastructure that safeguards clinical outcomes.
              </p>
              <p>
                Modern clinical outcomes depend on the reliability of the tools in a practitioner&apos;s hands. We partner with healthcare practitioners across Odisha and neighboring territories to provide dependable supply execution, ethical procurement, and dedicated after-supply technical coordination.
              </p>
            </div>

            <div className="overview-anim flex flex-wrap gap-4 pt-4">
              <Link
                href="/about"
                className="bg-[#008080] hover:bg-[#006666] text-white px-6 py-3.5 rounded-xl text-sm font-semibold flex items-center gap-2 transition-all shadow-md shadow-[#008080]/20"
              >
                Read Full Corporate Story & Directors <FiArrowRight />
              </Link>
              <Link
                href="/contact"
                className="bg-white/10 hover:bg-white/15 text-white border border-white/15 px-6 py-3.5 rounded-xl text-sm font-semibold flex items-center gap-2 transition-all"
              >
                Procurement Inquiries
              </Link>
            </div>
          </div>

          {/* Right Corporate Master Data Box */}
          <div className="lg:col-span-5 overview-anim">
            <div className="bg-gradient-to-b from-[#0b1626] to-[#070e1a] border border-white/10 rounded-3xl p-8 backdrop-blur-xl shadow-2xl">
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/10">
                <FiShield className="text-[#2dd4bf] text-2xl" />
                <div>
                  <h3 className="text-lg font-bold text-white">Statutory & Regulatory Record</h3>
                  <p className="text-xs text-white/50">Ministry of Corporate Affairs (RoC Cuttack)</p>
                </div>
              </div>

              <div className="space-y-4 text-xs md:text-sm">
                <div>
                  <span className="text-white/50 block text-[0.7rem] uppercase tracking-wider">Corporate Identification Number (CIN)</span>
                  <span className="font-mono font-bold text-white text-sm md:text-base tracking-wider">{COMPANY_DETAILS.cin}</span>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-white/50 block text-[0.7rem] uppercase tracking-wider">Date of Incorporation</span>
                    <span className="font-semibold text-white">{COMPANY_DETAILS.incorporationDate}</span>
                  </div>
                  <div>
                    <span className="text-white/50 block text-[0.7rem] uppercase tracking-wider">Registrar</span>
                    <span className="font-semibold text-white">{COMPANY_DETAILS.roc}</span>
                  </div>
                </div>

                <div>
                  <span className="text-white/50 block text-[0.7rem] uppercase tracking-wider">Registered Office</span>
                  <span className="text-white/80 leading-relaxed block">{COMPANY_DETAILS.address}</span>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <span className="text-white/50 text-xs">Direct Procurement Desk:</span>
                  <a href={`tel:${COMPANY_DETAILS.phone.replace(/[^0-9+]/g, '')}`} className="text-[#2dd4bf] font-bold text-sm hover:underline">
                    {COMPANY_DETAILS.phone}
                  </a>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
