"use client";

import React, { useRef } from 'react';
import Link from 'next/link';
import { FiArrowRight, FiEye, FiClock, FiActivity, FiCompass, FiHeadphones } from 'react-icons/fi';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EQUIPMENT_CATEGORIES } from '@/data/equipment';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const categoryIcons: Record<string, React.ReactNode> = {
  'vision-assistance': <FiEye className="text-2xl" />,
  'daily-living': <FiClock className="text-2xl" />,
  'health-monitoring': <FiActivity className="text-2xl" />,
  'seating-mobility': <FiCompass className="text-2xl" />,
  'hearing-communication': <FiHeadphones className="text-2xl" />
};

export default function HomeCategories() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.from('.cat-anim', {
      scrollTrigger: {
        trigger: container.current,
        start: 'top 80%',
      },
      y: 40,
      opacity: 0,
      duration: 0.7,
      stagger: 0.12,
      ease: 'power3.out',
      clearProps: 'all'
    });
  }, { scope: container });

  return (
    <section ref={container} className="bg-black text-white px-6 md:px-[5%] py-24 border-t border-white/10">
      <div className="max-w-[1400px] mx-auto">
        
        {/* Section Header */}
        <div className="cat-anim flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white/80 text-xs font-semibold uppercase tracking-wider mb-4">
              Equipping Healthcare & Assistive Care
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-white leading-tight">
              35 Certified Equipment Solutions Across 5 Core Clinical Categories
            </h2>
          </div>
          <Link
            href="/equipment"
            className="shrink-0 bg-white/10 hover:bg-[#008080] text-white px-6 py-3 rounded-xl text-sm font-semibold flex items-center gap-2 transition-all hover:-translate-y-0.5 border border-white/10"
          >
            View All 35 Items <FiArrowRight />
          </Link>
        </div>

        {/* 5 Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {EQUIPMENT_CATEGORIES.map((cat, idx) => (
            <div
              key={cat.id}
              className={`cat-anim bg-gradient-to-b from-[#0b1626] to-[#070e1a] border border-white/10 rounded-3xl p-8 flex flex-col justify-between hover:border-[#008080]/60 hover:shadow-2xl hover:shadow-[#008080]/10 transition-all duration-300 group ${
                idx === 0 ? 'lg:col-span-2' : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-[#008080]/20 border border-[#008080]/40 flex items-center justify-center text-[#2dd4bf] group-hover:scale-110 transition-transform">
                    {categoryIcons[cat.slug]}
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-mono text-white/50 block">CATEGORY {cat.id}</span>
                    <span className="text-xs font-bold text-[#2dd4bf] bg-[#008080]/20 px-2.5 py-0.5 rounded-full border border-[#008080]/30 inline-block mt-1">
                      {cat.count} PRODUCTS
                    </span>
                  </div>
                </div>

                <h3 className="text-2xl font-semibold text-white tracking-tight mb-4 group-hover:text-[#2dd4bf] transition-colors">
                  {cat.name}
                </h3>

                <p className="text-white/70 text-sm leading-relaxed mb-6 font-normal">
                  {cat.description}
                </p>
              </div>

              <div className="pt-6 border-t border-white/5 flex items-center justify-between">
                <span className="text-xs text-white/40">Verified Institutional Supply</span>
                <Link
                  href={`/equipment?category=${cat.slug}`}
                  className="text-xs font-bold text-[#2dd4bf] group-hover:text-white flex items-center gap-1.5 transition-colors"
                >
                  Explore Category <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
