"use client";

import React, { useRef } from 'react';
import Link from 'next/link';
import { FiArrowRight, FiCheckCircle } from 'react-icons/fi';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PRODUCTS_CATALOG } from '@/data/equipment';

gsap.registerPlugin(useGSAP, ScrollTrigger);

// 6 Featured products across different categories from the PDF
const FEATURED_IDS = [
  'saarthi-smart-assistive-aid',
  'jyoti-ai-pro',
  'talking-blood-pressure-meter',
  'voice-oximeter',
  'all-terrain-motorised-electric-wheelchair',
  'bte-optima-hearing-aid'
];

export default function HomeFeatured() {
  const container = useRef<HTMLDivElement>(null);

  const featuredProducts = PRODUCTS_CATALOG.filter(p => FEATURED_IDS.includes(p.id));

  useGSAP(() => {
    gsap.from('.feat-anim', {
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
    <section ref={container} className="bg-gradient-to-b from-black via-[#040e1b] to-black text-white px-6 md:px-[5%] py-24 border-t border-white/10">
      <div className="max-w-[1400px] mx-auto">
        
        {/* Header */}
        <div className="feat-anim flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#008080]/20 text-[#2dd4bf] text-xs font-semibold uppercase tracking-wider mb-4 border border-[#008080]/30">
              Featured Machinery & Diagnostic Devices
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-white leading-tight">
              Clinical Precision & Accessibility in Every Environment
            </h2>
          </div>
          <Link
            href="/equipment"
            className="shrink-0 text-sm font-semibold text-[#2dd4bf] hover:text-white flex items-center gap-2 group transition-colors"
          >
            Browse all 35 catalog items <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Featured Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProducts.map((product) => (
            <div
              key={product.id}
              className="feat-anim bg-[#081220] border border-white/10 rounded-2xl p-7 flex flex-col justify-between hover:border-[#008080]/50 hover:shadow-2xl transition-all duration-300 group"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="text-xs font-semibold text-[#2dd4bf] uppercase tracking-wider">
                    {product.category}
                  </span>
                  {product.badge && (
                    <span className="text-[0.7rem] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-white/10 text-white/90">
                      {product.badge}
                    </span>
                  )}
                </div>

                <h3 className="text-xl font-semibold text-white tracking-tight mb-3 group-hover:text-[#2dd4bf] transition-colors">
                  {product.name}
                </h3>

                <p className="text-white/70 text-sm leading-relaxed mb-6 font-normal">
                  {product.description}
                </p>

                {product.specs && (
                  <div className="space-y-1.5 mb-6 pt-4 border-t border-white/5">
                    {product.specs.slice(0, 3).map((spec, sIdx) => (
                      <div key={sIdx} className="flex items-center gap-2 text-xs text-white/80">
                        <FiCheckCircle className="text-[#2dd4bf] shrink-0" />
                        <span className="truncate">{spec}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <span className="text-xs text-white/40">In Stock for Institutional Orders</span>
                <Link
                  href={`/contact?inquiry=equipment&product=${encodeURIComponent(product.name)}`}
                  className="text-xs font-bold bg-[#008080]/20 hover:bg-[#008080] text-[#2dd4bf] hover:text-white px-3.5 py-1.5 rounded-lg border border-[#008080]/30 transition-all flex items-center gap-1.5"
                >
                  Request Quote <FiArrowRight className="text-xs" />
                </Link>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
