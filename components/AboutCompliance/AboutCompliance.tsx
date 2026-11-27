"use client";

import React, { useState, useRef } from "react";
import { FiCheck, FiCopy, FiCheckCircle } from "react-icons/fi";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function AboutCompliance() {
  const [copied, setCopied] = useState(false);
  const container = useRef<HTMLDivElement>(null);
  const cin = "U46596OD2026PTC053348";

  const handleCopy = () => {
    navigator.clipboard.writeText(cin);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container.current,
        start: "top 75%",
      },
    });

    tl.from(".compliance-header-anim", {
      y: 30,
      opacity: 0,
      duration: 0.75,
      ease: "power3.out",
    });

    tl.from(
      ".compliance-card-anim",
      {
        y: 40,
        opacity: 0,
        duration: 0.85,
        ease: "power3.out",
      },
      "-=0.4"
    );

    tl.from(
      ".compliance-row-anim",
      {
        opacity: 0,
        x: -15,
        duration: 0.45,
        stagger: 0.05,
        ease: "power2.out",
      },
      "-=0.5"
    );
  }, { scope: container });

  const records = [
    { label: "Legal Entity Name", value: "MEDHAWK INNOVATIVES PRIVATE LIMITED", highlight: true },
    { label: "Corporate Identification Number (CIN)", value: cin, isCin: true },
    { label: "Date of Incorporation", value: "April 7, 2026" },
    { label: "Registrar of Companies", value: "RoC - Cuttack, Odisha" },
    { label: "Company Category & Class", value: "Company limited by Shares / Private Non-govt Company" },
    { label: "Authorized Capital", value: "₹15,00,000 (INR 15 Lakh)" },
    { label: "Paid-up Share Capital", value: "₹1,00,000 (INR 1 Lakh)" },
    { label: "Primary Registered Activity", value: "Wholesale of scientific, medical, and surgical machinery and equipment" },
    { 
      label: "Registered Office Address", 
      value: "Flat No D-3, Ganapati Tower, Gajapati Nagar, Regional Research Laboratory, Khordha, Bhubaneswar, Odisha, 751013, India",
      isAddress: true 
    }
  ];

  return (
    <section ref={container} id="corporate-master-data" className="relative w-full bg-[#122338] text-white z-40 -mt-10 sm:-mt-16 rounded-t-[2rem] sm:rounded-t-[3rem] px-4 sm:px-8 md:px-16 lg:px-24 py-16 sm:py-24 lg:py-28 font-sans scroll-mt-20">
      <div className="max-w-[75rem] mx-auto flex flex-col gap-8 sm:gap-12">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="compliance-header-anim flex flex-col gap-3 sm:gap-4">
            <div className="bg-white text-black self-start px-4 py-1.5 rounded-full text-[10px] font-extrabold tracking-widest uppercase shadow-sm">
              5. CORPORATE MASTER DATA &amp; REGULATORY COMPLIANCE BLOCK
            </div>
            
            <h2 className="text-2xl sm:text-4xl md:text-[3.2rem] font-light leading-[1.12] sm:leading-[1.1] tracking-tight text-white">
              Corporate Master Data &amp;<br className="hidden sm:inline" />Regulatory Compliance
            </h2>
          </div>

          <p className="compliance-header-anim text-gray-300 text-xs sm:text-sm md:text-base font-light max-w-md leading-relaxed">
            Designed as a clean, trust-building credential block to reassure institutional hospital procurement teams and tender committees.
          </p>
        </div>

        {/* Master Data Dossier Card */}
        <div className="compliance-card-anim bg-white/[0.04] border border-white/10 rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-10 shadow-2xl backdrop-blur-md">
          
          <div className="flex flex-wrap items-center justify-between pb-4 sm:pb-6 border-b border-white/10 gap-3">
            <div>
              <span className="text-[11px] sm:text-xs uppercase font-bold tracking-widest text-[#F06432]">Ministry of Corporate Affairs // MCA</span>
              <h3 className="text-lg sm:text-xl font-medium text-white mt-0.5">Official Statutory Dossier</h3>
            </div>

            <div className="flex items-center gap-2 text-[11px] sm:text-xs font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-full">
              <FiCheckCircle />
              <span>Status: Active &amp; Verified</span>
            </div>
          </div>

          {/* Records Table */}
          <div className="flex flex-col divide-y divide-white/10">
            {records.map((rec, idx) => (
              <div 
                key={idx}
                className="compliance-row-anim py-3.5 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-2 hover:bg-white/[0.02] transition-colors px-1 sm:px-2 rounded-lg"
              >
                <div className="text-xs sm:text-sm text-gray-400 font-medium sm:w-1/3">
                  {rec.label}
                </div>

                <div className="sm:w-2/3 flex flex-wrap sm:flex-nowrap items-start sm:items-center justify-between gap-2.5 sm:gap-4">
                  <span className={`text-xs sm:text-sm md:text-base font-light break-words ${rec.highlight ? 'text-white font-medium tracking-wide' : 'text-gray-200'} ${rec.isCin ? 'font-mono tracking-wider text-sky-300 break-all' : ''}`}>
                    {rec.value}
                  </span>

                  {rec.isCin && (
                    <button
                      onClick={handleCopy}
                      className="shrink-0 flex items-center gap-1.5 text-xs bg-white/10 hover:bg-white/20 text-white px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-md transition-colors cursor-pointer border border-white/10"
                      title="Copy CIN to Clipboard"
                    >
                      {copied ? (
                        <>
                          <FiCheck className="text-emerald-400" />
                          <span className="text-emerald-400 font-medium">Copied</span>
                        </>
                      ) : (
                        <>
                          <FiCopy />
                          <span>Copy CIN</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
