"use client";

import React from "react";
import { FiShield, FiTarget, FiCompass, FiUsers, FiCpu, FiTrendingUp } from "react-icons/fi";
import { HiOutlineCheckBadge } from "react-icons/hi2";

export default function AboutPillars() {
  const values = [
    {
      ref: "VAL-01",
      title: "Uncompromised Quality",
      subtitle: "Regulatory Benchmarking",
      desc: "Every surgical device, monitoring apparatus, and scientific instrument distributed by Medhawk undergoes rigorous verification against statutory healthcare benchmarks, CE/ISO manufacturing certifications, and clinical performance parameters."
    },
    {
      ref: "VAL-02",
      title: "Clinical Partnership",
      subtitle: "Beyond Transactional Supply",
      desc: "We engage with hospital directors, surgeons, and biomedical teams not as transient vendors, but as enduring clinical partners dedicated to elevating regional patient outcomes, reducing diagnostic downtime, and supporting institutional growth."
    },
    {
      ref: "VAL-03",
      title: "Integrity & Governance",
      subtitle: "Transparent Commercial Practice",
      desc: "We adhere to fair, audit-ready institutional pricing, transparent quotation structures, strict statutory taxation, and absolute compliance with Indian Ministry of Corporate Affairs and RoC guidelines."
    },
    {
      ref: "VAL-04",
      title: "Reliability in Fulfillment",
      subtitle: "Regional Supply Chain Resilience",
      desc: "Mitigating regional procurement bottlenecks through decentralized stock planning, proactive transit tracking, and responsive on-ground logistics managed directly from our Bhubaneswar headquarters."
    }
  ];

  return (
    <section className="relative w-full bg-[#08101D] text-white py-24 px-6 md:px-12 lg:px-20 font-sans border-y border-white/10">
      
      <div className="max-w-7xl mx-auto flex flex-col gap-20">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-white/10">
          <div>
            <div className="text-xs font-mono tracking-[0.2em] text-[#f06126] uppercase font-bold mb-3">
              03 // STRATEGIC FRAMEWORK
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight text-white">
              Institutional Vision, Mission & Values
            </h2>
          </div>
          <p className="text-xs font-mono text-gray-400 uppercase tracking-widest max-w-xs md:text-right">
            Governing our commercial engagements, supply chain logistics, and client partnerships.
          </p>
        </div>

        {/* Vision & Mission Split Dossier */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Vision Charter */}
          <div className="bg-[#0D1829] border border-white/10 rounded-2xl p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1.5 h-full bg-sky-400"></div>
            <div>
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-white/10 text-xs font-mono text-gray-400">
                <span className="text-sky-300 font-bold tracking-widest uppercase">STRATEGIC CHARTER // 01</span>
                <span>NATIONAL AMBITION</span>
              </div>
              
              <h3 className="text-2xl font-light text-white mb-6">
                Our Institutional Vision
              </h3>

              <blockquote className="text-lg md:text-xl text-gray-200 font-light leading-relaxed italic border-l-2 border-sky-400/40 pl-4 py-1">
                &ldquo;To be a premier, trusted catalyst in healthcare infrastructure across India by delivering state-of-the-art medical, surgical, and scientific technologies that empower clinicians, enhance diagnostic accuracy, and elevate patient care standards.&rdquo;
              </blockquote>
            </div>

            <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-gray-400">
              <span>TARGET: ELEVATED CLINICAL CARE</span>
              <span className="text-sky-400">BHUBANESWAR // INDIA</span>
            </div>
          </div>

          {/* Mission Charter */}
          <div className="bg-[#0D1829] border border-white/10 rounded-2xl p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1.5 h-full bg-emerald-400"></div>
            <div>
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-white/10 text-xs font-mono text-gray-400">
                <span className="text-emerald-300 font-bold tracking-widest uppercase">OPERATIONAL MANDATE // 02</span>
                <span>REGULATORY ETHICS</span>
              </div>
              
              <h3 className="text-2xl font-light text-white mb-6">
                Our Operational Mission
              </h3>

              <blockquote className="text-lg md:text-xl text-gray-200 font-light leading-relaxed italic border-l-2 border-emerald-400/40 pl-4 py-1">
                &ldquo;To supply hospitals, research institutions, and healthcare providers with dependable, high-precision equipment through ethical sourcing, rigorous regulatory compliance, and committed client support.&rdquo;
              </blockquote>
            </div>

            <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-gray-400">
              <span>DELIVERY: AUDIT-COMPLIANT SOURCING</span>
              <span className="text-emerald-400">100% REGULATORY AUDITED</span>
            </div>
          </div>

        </div>

        {/* 4 Core Value Columns (Architectural Grid) */}
        <div className="flex flex-col gap-6">
          <div className="text-xs font-mono tracking-[0.2em] text-gray-400 uppercase font-semibold">
            CORE OPERATING PILLARS //
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, idx) => (
              <div
                key={idx}
                className="bg-[#0C1524] border border-white/10 rounded-xl p-6 flex flex-col justify-between hover:border-white/25 transition-colors group"
              >
                <div>
                  <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/10 text-[11px] font-mono">
                    <span className="text-[#f06126] font-bold">{v.ref}</span>
                    <span className="text-gray-500">{v.subtitle}</span>
                  </div>

                  <h4 className="text-lg font-medium text-white mb-3 group-hover:text-[#f06126] transition-colors">
                    {v.title}
                  </h4>

                  <p className="text-xs md:text-sm text-gray-300 leading-relaxed font-light">
                    {v.desc}
                  </p>
                </div>

                <div className="mt-6 pt-3 border-t border-white/5 text-[10px] font-mono text-gray-500 uppercase tracking-wider">
                  STATUTORY PILLAR // ACTIVE
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </section>
  );
}
