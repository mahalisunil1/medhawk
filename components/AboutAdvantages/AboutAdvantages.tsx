"use client";

import React from "react";
import { FiCheck, FiArrowRight } from "react-icons/fi";
import { HiOutlineBuildingOffice2, HiOutlineWrenchScrewdriver, HiOutlineTruck } from "react-icons/hi2";

export default function AboutAdvantages() {
  const pillars = [
    {
      code: "ADV-01 // PROCUREMENT",
      icon: <HiOutlineBuildingOffice2 className="text-2xl text-sky-400" />,
      title: "Tailored Procurement Frameworks",
      summary: "Custom modular machinery packages calibrated for new hospital wings, nursing home expansions, and departmental clinical technology upgrades.",
      points: [
        "Specialized tender documentation & bid spec preparation",
        "Multi-departmental equipment consolidation",
        "Phased capital expenditure delivery schedules"
      ]
    },
    {
      code: "ADV-02 // SPECTRUM",
      icon: <HiOutlineWrenchScrewdriver className="text-2xl text-emerald-400" />,
      title: "Broad Spectrum Equipment Portfolio",
      summary: "Comprehensive multi-category catalog spanning sterile operating theaters, high-dependency units, and diagnostic laboratories under single-source accountability.",
      points: [
        "Operating theater surgical & laparoscopic suites",
        "ICU multiparameter telemetry & respiratory monitoring",
        "Pathology centrifuges, analyzers & optical instrumentation"
      ]
    },
    {
      code: "ADV-03 // REGIONAL",
      icon: <HiOutlineTruck className="text-2xl text-amber-400" />,
      title: "Dedicated Regional Presence",
      summary: "Headquartered centrally in Gajapati Nagar, Bhubaneswar, ensuring rapid fulfillment, localized client support, and direct coordination across Odisha and adjacent regions.",
      points: [
        "Regional inventory buffering for rapid clinical deployment",
        "Direct point-of-contact for institutional procurement heads",
        "Responsive after-sales logistics and warranty liaison"
      ]
    }
  ];

  return (
    <section className="relative w-full bg-[#08101E] text-white py-24 px-6 md:px-12 lg:px-20 font-sans border-b border-white/10">
      
      <div className="max-w-7xl mx-auto flex flex-col gap-16">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-white/10">
          <div>
            <div className="text-xs font-mono tracking-[0.2em] text-[#f06126] uppercase font-bold mb-3">
              06 // INSTITUTIONAL VALUE PROPOSITION
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight text-white">
              Why Healthcare Institutions Choose Medhawk
            </h2>
          </div>
          <p className="text-xs font-mono text-gray-400 uppercase tracking-widest max-w-sm md:text-right">
            Solving procurement friction through direct regional distribution, statutory integrity, and dependable client care.
          </p>
        </div>

        {/* 3 Pillars Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {pillars.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#0D1829] border border-white/10 rounded-2xl p-8 flex flex-col justify-between hover:border-white/20 transition-all group"
            >
              <div>
                {/* Code Tag */}
                <div className="flex items-center justify-between pb-4 mb-6 border-b border-white/10 text-[11px] font-mono">
                  <span className="text-[#f06126] font-bold tracking-wider">{item.code}</span>
                  <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center">
                    {item.icon}
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-2xl font-light text-white mb-3 group-hover:text-sky-300 transition-colors">
                  {item.title}
                </h3>

                <p className="text-sm text-gray-300 font-light leading-relaxed mb-6">
                  {item.summary}
                </p>

                {/* Checklist */}
                <div className="pt-4 border-t border-white/10">
                  <div className="text-[10px] font-mono text-gray-400 uppercase tracking-wider mb-3">
                    Institutional Deliverables:
                  </div>
                  <ul className="flex flex-col gap-2 text-xs text-gray-300 font-light">
                    {item.points.map((pt, pIdx) => (
                      <li key={pIdx} className="flex items-start gap-2">
                        <FiCheck className="text-emerald-400 text-sm shrink-0 mt-0.5" />
                        <span className="leading-tight">{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Card Footer */}
              <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-gray-500">
                <span>MEDHAWK // PROV</span>
                <span className="text-sky-400">BHUBANESWAR HUB</span>
              </div>
            </div>
          ))}
        </div>

      </div>

    </section>
  );
}
