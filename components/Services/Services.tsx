"use client";

import React, { useRef } from 'react';
import { FiArrowRight, FiArrowUpRight } from 'react-icons/fi';
import Link from 'next/link';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Services() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container.current,
        start: 'top 80%',
      }
    });

    tl.from('.services-anim', {
      y: 30,
      opacity: 0,
      duration: 0.6,
      stagger: 0.15,
      ease: 'power3.out',
      clearProps: 'all'
    });
  }, { scope: container });

  const cards = [
    {
      title: "Vision Assistance &\nNavigation",
      badge: "5 Products",
      slug: "vision-assistance",
      desc: "Compact sonar-based spatial aids, Jyoti AI Pro visual recognition systems, foldable mobility canes, and interchangeable tactile tips."
    },
    {
      title: "Daily Living &\nPersonal Independence",
      badge: "10 Products",
      slug: "daily-living",
      desc: "Accessible talking wristwatches, audio currency-identification wallets, dual-probe liquid sensors, sonic labeling devices, and personal finance kits."
    },
    {
      title: "Accessible Health\nMonitoring",
      badge: "8 Products",
      slug: "health-monitoring",
      desc: "Vocalized diagnostic monitors including talking pulse oximeters, blood pressure cuffs, non-contact infrared thermometers, and blood glucometer packages."
    },
    {
      title: "Seating &\nMobility",
      badge: "4 Products",
      slug: "seating-mobility",
      desc: "All-terrain motorised electric wheelchairs with joystick control, ergonomic reclining power chairs, and ultra-lightweight travel-folding models."
    },
    {
      title: "Hearing &\nCommunication",
      badge: "8 Products",
      slug: "hearing-communication",
      desc: "Digital sound-processing hearing aids across BTE, ITE, CIC, and RIC form factors, body-worn pocket amplifiers, tinnitus maskers, and Bluetooth devices."
    }
  ];

  const equipmentTags = [
    "Vision Navigation",
    "Talking Monitors",
    "Pulse Oximeters",
    "Electric Wheelchairs",
    "Digital Hearing Aids",
    "Clinical Thermometers",
    "Blood Glucometers",
    "Tender Procurement"
  ];

  const stats = [
    { value: "35", label: "Certified Equipment Items" },
    { value: "5", label: "Specialized Categories" },
    { value: "100%", label: "Statutory MCA Compliance" },
    { value: "RoC", label: "Cuttack, Odisha Jurisdiction" }
  ];

  return (
    <section ref={container} className="bg-[var(--dark-color)] text-white px-[5%] pt-16 md:pt-20 pb-16 md:pb-20 flex flex-col gap-20 md:gap-24">
      {/* Category Pills & Heading (Matching Exact Original Aesthetic) */}
      <div className="flex flex-col gap-10">
        <div className="services-anim flex gap-4 flex-wrap">
          <div 
            className="px-5 py-2.5 rounded-full text-[0.85rem] font-medium text-black"
            style={{ background: 'linear-gradient(135deg, #F3D9C6 0%, #E2EAF4 100%)' }}
          >
            RoC - Cuttack Registered
          </div>
          <div 
            className="px-5 py-2.5 rounded-full text-[0.85rem] font-medium text-black bg-[#F3E0CE]"
          >
            35 Certified Products / 5 Categories
          </div>
          <div 
            className="px-5 py-2.5 rounded-full text-[0.85rem] font-medium text-black bg-[#E8EDF2]"
          >
            Bhubaneswar Headquarters
          </div>
        </div>

        <div className="flex flex-col lg:flex-row justify-between gap-10 lg:gap-16 items-start">
          <h2 className="services-anim flex-[1.1] text-[2.2rem] md:text-[2.8rem] lg:text-[3.5rem] font-normal leading-[1.15] tracking-tight">
            Comprehensive Medical,<br />
            Surgical &amp; Assistive<br />
            Equipment Categories
          </h2>
          
          <div className="flex-[0.9] flex flex-col gap-8 lg:mt-2">
            <p className="services-anim text-[1.2rem] leading-[1.6] text-white/95">
              Medhawk Innovatives equips multi-specialty hospitals, surgical bays, and diagnostic laboratories across Odisha and Eastern India with dependable technologies that safeguard patient outcomes and streamline institutional procurement.
            </p>
            <Link 
              href="/equipment"
              className="services-anim self-start bg-[var(--primary-color)] text-white px-7 py-4 rounded-md text-base font-semibold flex items-center gap-2 transition-all duration-200 hover:opacity-90 hover:-translate-y-[1px]"
            >
              Browse 35 Equipment Items <FiArrowRight />
            </Link>
          </div>
        </div>
      </div>

      {/* Grid Section of Crisp White Cards (Exact Match for Original Services Grid) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 auto-rows-fr gap-6 services-anim">
        {cards.map((card, index) => (
          <Link
            key={index}
            href={`/equipment?category=${card.slug}`}
            className="bg-white text-black p-6 sm:p-8 rounded-2xl flex flex-col justify-between min-h-[320px] cursor-pointer group shadow-xl transition-transform duration-300 hover:-translate-y-1 overflow-hidden"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-[#063B66] bg-[#063B66]/10 px-3 py-1 rounded-full">
                  {card.badge}
                </span>
                <span className="text-gray-400 group-hover:text-black transition-colors">
                  <FiArrowUpRight className="text-2xl" />
                </span>
              </div>
              <h3 className="text-[1.8rem] leading-[1.2] font-normal tracking-tight whitespace-pre-line mb-4 text-[#1a1a1a]">
                {card.title}
              </h3>
            </div>
            
            <p className="text-[0.95rem] text-[#444444] leading-relaxed font-normal">
              {card.desc}
            </p>
          </Link>
        ))}

        {/* View All Card */}
        <Link
          href="/equipment"
          className="bg-gradient-to-br from-[#0B84D8] to-[#063B66] text-white p-6 sm:p-8 rounded-2xl flex flex-col justify-between min-h-[320px] cursor-pointer group shadow-xl transition-transform duration-300 hover:-translate-y-1 overflow-hidden"
        >
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-white bg-white/20 px-3 py-1 rounded-full">
                Complete Catalog
              </span>
              <FiArrowUpRight className="text-2xl" />
            </div>
            <h3 className="text-[1.8rem] leading-[1.2] font-normal tracking-tight mb-4">
              Explore All 35<br />Equipment Items
            </h3>
          </div>
          <p className="text-[0.95rem] text-white/80 leading-relaxed font-normal">
            View full technical dossiers, clinical features, and request formal institutional quotation for your healthcare facility.
          </p>
        </Link>
      </div>

      {/* Tags Carousel/List (Exact Original Style) */}
      <div className="flex flex-wrap gap-3 services-anim">
        {equipmentTags.map((tag, index) => (
          <span 
            key={index} 
            className="px-5 py-2.5 rounded-full border border-white/20 text-[0.95rem] font-normal text-white/90 hover:bg-white/10 transition-colors cursor-default"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Stats Section (Exact Original Style) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 pt-8 border-t border-white/10 services-anim">
        {stats.map((stat, index) => (
          <div key={index} className="flex flex-col gap-2">
            <span className="text-[3rem] lg:text-[4rem] font-normal tracking-tight text-white leading-none">
              {stat.value}
            </span>
            <span className="text-[1rem] text-white/70 font-normal whitespace-pre-line leading-snug">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
