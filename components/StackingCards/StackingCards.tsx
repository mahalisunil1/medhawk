"use client";

import React from 'react';
import Link from 'next/link';
import { FiArrowRight } from 'react-icons/fi';

const equipmentCards = [
  {
    title: "Jyoti AI Pro & Saarthi Smart Assistive Aids",
    description:
      "Advanced AI-assisted visual systems and compact sonar obstacle aids providing real-time spoken guidance and discreet haptic warnings for autonomous everyday navigation.",
    image: "/catalog/saarthi-smart-assistive-aid.png",
    bg: "linear-gradient(135deg, #0a4d5c 0%, #0b2a3e 50%, #091e2e 100%)",
    textColor: "#ffffff",
    descColor: "rgba(255,255,255,0.85)",
    tag: "01 Vision Assistance",
    slug: "vision-assistance"
  },
  {
    title: "Talking Blood Pressure Meters & Vital Diagnostics",
    description:
      "Automatic upper-arm blood pressure monitors with WHO voice classification and audible pulse oximeters, making critical daily physiological checks fully accessible.",
    image: "/catalog/talking-blood-pressure-meter.png",
    bg: "linear-gradient(135deg, #c5cbb8 0%, #b8c0a8 50%, #a8b098 100%)",
    textColor: "#1a1a1a",
    descColor: "#333333",
    tag: "03 Health Monitoring",
    slug: "health-monitoring"
  },
  {
    title: "All-Terrain Motorised & Reclining Electric Wheelchairs",
    description:
      "Heavy-duty power mobility wheelchairs featuring 360-degree joystick navigation, electromagnetic safety braking, anti-tippers, and multi-angle reclining backrests.",
    image: "/catalog/all-terrain-motorised-electric-wheelchair.png",
    bg: "linear-gradient(135deg, #b8c8e0 0%, #a8b8d4 50%, #9caccc 100%)",
    textColor: "#1a1a1a",
    descColor: "#333333",
    tag: "04 Seating & Mobility",
    slug: "seating-mobility"
  },
  {
    title: "Digital Sound-Processing Hearing Aids (BTE, ITE, CIC, RIC)",
    description:
      "Precision digital hearing devices with intelligent background noise suppression, acoustic tinnitus therapy maskers, and direct Bluetooth wireless audio streaming.",
    image: "/catalog/bte-optima-hearing-aid.png",
    bg: "linear-gradient(135deg, #e8cfc0 0%, #dfc4b4 50%, #d4b8a8 100%)",
    textColor: "#1a1a1a",
    descColor: "#333333",
    tag: "05 Hearing & Communication",
    slug: "hearing-communication"
  },
];

export default function StackingCards() {
  return (
    <section className="bg-[var(--dark-color)] px-[5%] pt-16 md:pt-20 pb-24">
      {/* Top Section Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
        <div className="max-w-2xl">
          <div className="bg-white text-[#1a1a1a] text-[0.75rem] font-bold px-4 py-1.5 rounded-full uppercase tracking-wider w-fit mb-4">
            Certified Machinery
          </div>
          <h2 className="text-[2.6rem] lg:text-[3.6rem] font-normal leading-[1.1] text-white tracking-tight">
            Explore Flagship Healthcare &amp; Assistive Equipment
          </h2>
        </div>
        <Link
          href="/equipment"
          className="shrink-0 bg-white text-[#1a1a1a] px-6 py-3 rounded-[12px] font-bold flex items-center gap-2 hover:-translate-y-0.5 transition-transform text-[0.95rem]"
        >
          View All 35 Items <FiArrowRight />
        </Link>
      </div>

      {/* Stacking Cards — each card is sticky so they stack on top of each other */}
      <div>
        {equipmentCards.map((card, index) => (
          <div
            key={index}
            className="sticky rounded-[1.5rem] overflow-hidden w-full mb-6 shadow-2xl"
            style={{
              background: card.bg,
              top: `${80 + index * 25}px`,
              zIndex: index + 1,
            }}
          >
            <div className="flex flex-col lg:flex-row min-h-[380px] lg:min-h-[420px]">
              {/* Left — Text Content */}
              <div className="flex-1 p-8 md:p-10 lg:p-12 flex flex-col justify-center gap-5 lg:max-w-[50%]">
                <span 
                  className="text-xs font-bold uppercase tracking-wider opacity-70"
                  style={{ color: card.textColor }}
                >
                  {card.tag}
                </span>

                <h3
                  className="text-[1.6rem] md:text-[1.85rem] lg:text-[2.1rem] font-semibold leading-[1.15] tracking-tight"
                  style={{ color: card.textColor }}
                >
                  {card.title}
                </h3>
                <p
                  className="text-[0.92rem] md:text-[0.95rem] leading-relaxed max-w-[440px]"
                  style={{ color: card.descColor }}
                >
                  {card.description}
                </p>
                <Link
                  href={`/equipment?category=${card.slug}`}
                  className="mt-2 flex items-center gap-2 px-5 py-2.5 rounded-full text-[0.85rem] font-semibold transition-all duration-200 hover:gap-3 w-fit"
                  style={{
                    backgroundColor: card.textColor === "#ffffff" ? "#ffffff" : "#1a1a1a",
                    color: card.textColor === "#ffffff" ? "#1a1a1a" : "#ffffff",
                  }}
                >
                  Explore Category <FiArrowRight />
                </Link>
              </div>

              {/* Right — Equipment Showcase */}
              <div className="flex-1 relative min-h-[280px] lg:min-h-0 flex items-center justify-center p-6 md:p-10 bg-black/10 lg:bg-black/5 overflow-hidden">
                <img
                  src={card.image}
                  alt={card.title}
                  className="max-h-[260px] md:max-h-[300px] lg:max-h-[340px] max-w-[85%] w-auto h-auto object-contain drop-shadow-2xl transition-transform duration-500 hover:scale-105"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* See More Equipment Button — sits cleanly below the stack */}
      <div className="flex justify-center pt-10">
        <Link 
          href="/equipment"
          className="bg-white text-[#1a1a1a] px-7 py-3.5 rounded-[12px] font-bold flex items-center gap-2 transition-transform duration-200 hover:-translate-y-0.5 shadow-sm text-[0.95rem]"
        >
          Browse Full 35 Product Catalog <FiArrowRight className="text-lg" />
        </Link>
      </div>
    </section>
  );
}
