"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiCheck } from "react-icons/fi";

const aboutCards = [
  {
    badge: "2. OUR ORIGIN & STORY",
    subtitle: "Company Overview",
    title: "Driven by Precision, Grounded in Care",
    paragraphs: [
      "Modern healthcare requires speed, unwavering diagnostic accuracy, and uncompromising reliability. Medhawk Innovatives was incorporated in April 2026 under the Registrar of Companies (RoC-Cuttack) to address the growing demand for modern clinical infrastructure across eastern India and beyond.",
      "Located in Bhubaneswar, the company operates in the wholesale distribution of scientific, medical, and surgical machinery and equipment. From operating theaters and ICU monitoring bays to pathology testing laboratories, we equip healthcare practitioners with dependable technologies that safeguard patient outcomes and streamline institutional procurement.",
    ],
    ctaText: "Connect with Our Team",
    ctaLink: "/contact",
    image: "/about_glass_office.jpg",
    bg: "linear-gradient(135deg, #0a4d5c 0%, #0b2a3e 50%, #091e2e 100%)",
    textColor: "#ffffff",
    descColor: "rgba(255, 255, 255, 0.88)",
    badgeBg: "rgba(255, 255, 255, 0.15)",
    badgeColor: "#ffffff",
  },
  {
    badge: "3. STRATEGIC PILLARS",
    subtitle: "Vision & Mission",
    title: "Our Vision & Mission",
    vision:
      "“To be a premier, trusted catalyst in healthcare infrastructure across India by delivering state-of-the-art medical, surgical, and scientific technologies that empower clinicians, enhance diagnostic accuracy, and elevate patient care standards.”",
    mission:
      "“To supply hospitals, research institutions, and healthcare providers with dependable, high-precision equipment through ethical sourcing, rigorous regulatory compliance, and committed client support.”",
    ctaText: "Explore Leadership",
    ctaLink: "#leadership-governance",
    image: "/mri_scanner_blue.jpg",
    bg: "linear-gradient(135deg, #c5cbb8 0%, #b8c0a8 50%, #a8b098 100%)",
    textColor: "#1a1a1a",
    descColor: "#222222",
    badgeBg: "rgba(0, 0, 0, 0.1)",
    badgeColor: "#1a1a1a",
  },
  {
    badge: "3. CORE VALUES",
    subtitle: "Operating Benchmarks",
    title: "Core Values",
    values: [
      {
        name: "Uncompromised Quality",
        desc: "Every device and instrument we distribute meets rigorous medical quality benchmarks and regulatory standards.",
      },
      {
        name: "Clinical Partnership",
        desc: "We view our clients not merely as buyers, but as clinical partners dedicated to saving lives and improving community health.",
      },
      {
        name: "Integrity & Governance",
        desc: "Operating with transparent commercial practices, fair institutional pricing, and strict statutory adherence.",
      },
      {
        name: "Reliability in Fulfillment",
        desc: "Mitigating supply chain bottlenecks with responsive regional distribution and logistics.",
      },
    ],
    ctaText: "Verify Regulatory Record",
    ctaLink: "#corporate-master-data",
    image: "/quality_assurance.jpg",
    bg: "linear-gradient(135deg, #b8c8e0 0%, #a8b8d4 50%, #9caccc 100%)",
    textColor: "#1a1a1a",
    descColor: "#222222",
    badgeBg: "rgba(0, 0, 0, 0.1)",
    badgeColor: "#1a1a1a",
  },
  {
    badge: "6. INSTITUTIONAL ADVANTAGE",
    subtitle: "Procurement Rationale",
    title: "Why Healthcare Institutions Choose Medhawk",
    reasons: [
      {
        name: "Tailored Procurement",
        desc: "Modular packages suited for new hospital wings, multi-specialty nursing homes, and clinical upgrades.",
      },
      {
        name: "Broad Spectrum Equipment",
        desc: "Covering operating theater suites, ICU vital monitors, clinical laboratory centrifuges, and analyzers.",
      },
      {
        name: "Dedicated Regional Presence",
        desc: "Centrally stationed in Bhubaneswar to facilitate timely fulfillment and responsive client communication across Odisha and neighboring territories.",
      },
    ],
    ctaText: "Partner With Us",
    ctaLink: "/contact",
    image: "/about_green_office.jpg",
    bg: "linear-gradient(135deg, #182838 0%, #0d1b2a 50%, #06101c 100%)",
    textColor: "#ffffff",
    descColor: "rgba(255, 255, 255, 0.88)",
    badgeBg: "rgba(255, 255, 255, 0.15)",
    badgeColor: "#ffffff",
  },
];

export default function AboutStackingCards() {
  return (
    <section className="bg-[var(--dark-color)] px-4 sm:px-6 md:px-[5%] pt-6 sm:pt-10 pb-16 sm:pb-28 relative z-20 font-sans">
      
      {/* Stacking Cards Container */}
      <div className="max-w-7xl mx-auto flex flex-col gap-6 lg:gap-0">
        {aboutCards.map((card, index) => (
          <div
            key={index}
            className="rounded-2xl sm:rounded-[1.75rem] md:rounded-[2rem] overflow-hidden w-full shadow-2xl lg:sticky mb-6 lg:mb-8"
            style={{
              background: card.bg,
              top: `${80 + index * 26}px`,
              zIndex: index + 1,
            }}
          >
            <div className="flex flex-col lg:flex-row min-h-0 lg:min-h-[480px]">
              
              {/* Text Content */}
              <div className="flex-1 p-6 sm:p-8 md:p-10 lg:p-12 flex flex-col justify-center gap-4 sm:gap-5 lg:max-w-[56%]">
                
                {/* Eyebrow Badge */}
                <div className="flex flex-wrap items-center gap-2">
                  <div
                    className="px-3 py-1 sm:px-4 sm:py-1.5 rounded-full text-[10px] sm:text-[11px] font-mono font-bold tracking-wider uppercase w-fit"
                    style={{
                      backgroundColor: card.badgeBg,
                      color: card.badgeColor,
                    }}
                  >
                    {card.badge}
                  </div>
                  <span className="text-[11px] sm:text-xs uppercase font-mono tracking-wider opacity-70" style={{ color: card.textColor }}>
                    {card.subtitle}
                  </span>
                </div>

                {/* Card Title */}
                <h3
                  className="text-xl sm:text-2xl md:text-3xl lg:text-[2.25rem] font-semibold leading-[1.2] sm:leading-[1.18] tracking-tight"
                  style={{ color: card.textColor }}
                >
                  {card.title}
                </h3>

                {/* Card 1: 2 Paragraphs */}
                {card.paragraphs && (
                  <div className="flex flex-col gap-2.5 sm:gap-3 text-xs sm:text-sm md:text-[0.95rem] leading-relaxed font-light" style={{ color: card.descColor }}>
                    {card.paragraphs.map((p, pIdx) => (
                      <p key={pIdx}>{p}</p>
                    ))}
                  </div>
                )}

                {/* Card 2: Vision & Mission Quotes */}
                {card.vision && card.mission && (
                  <div className="flex flex-col gap-3 sm:gap-4 text-xs sm:text-sm leading-relaxed" style={{ color: card.descColor }}>
                    <div className="border-l-2 pl-3 py-0.5" style={{ borderColor: card.textColor }}>
                      <span className="font-bold block text-[10px] sm:text-[11px] uppercase tracking-wider mb-0.5" style={{ color: card.textColor }}>
                        Our Vision:
                      </span>
                      <p className="italic font-light">{card.vision}</p>
                    </div>

                    <div className="border-l-2 pl-3 py-0.5" style={{ borderColor: card.textColor }}>
                      <span className="font-bold block text-[10px] sm:text-[11px] uppercase tracking-wider mb-0.5" style={{ color: card.textColor }}>
                        Our Mission:
                      </span>
                      <p className="italic font-light">{card.mission}</p>
                    </div>
                  </div>
                )}

                {/* Card 3: Core Values Grid / List */}
                {card.values && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 text-xs sm:text-[13px] pt-1 pb-1">
                    {card.values.map((val, vIdx) => (
                      <div key={vIdx} className="flex flex-col gap-0.5">
                        <span className="font-bold flex items-center gap-1.5" style={{ color: card.textColor }}>
                          <FiCheck className="text-emerald-500 shrink-0" />
                          <span>{vIdx + 1}. {val.name}</span>
                        </span>
                        <span className="font-light text-[11px] sm:text-[12px] leading-snug pl-4" style={{ color: card.descColor }}>
                          {val.desc}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Card 4: Why Choose Medhawk (3 points) */}
                {card.reasons && (
                  <div className="flex flex-col gap-2 sm:gap-2.5 text-xs sm:text-[13px] pt-1 pb-1">
                    {card.reasons.map((rs, rIdx) => (
                      <div key={rIdx} className="flex flex-col gap-0.5">
                        <span className="font-bold flex items-center gap-1.5" style={{ color: card.textColor }}>
                          <span className="w-1.5 h-1.5 rounded-full bg-[#f06126]"></span>
                          <span>{rs.name}</span>
                        </span>
                        <span className="font-light text-[11px] sm:text-[12px] leading-snug pl-3" style={{ color: card.descColor }}>
                          {rs.desc}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Action CTA Button */}
                <div className="pt-2">
                  {card.ctaLink.startsWith("#") ? (
                    <a
                      href={card.ctaLink}
                      className="inline-flex items-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 hover:gap-3 shadow-md cursor-pointer"
                      style={{
                        backgroundColor: card.textColor === "#ffffff" ? "#ffffff" : "#1a1a1a",
                        color: card.textColor === "#ffffff" ? "#1a1a1a" : "#ffffff",
                      }}
                    >
                      <span>{card.ctaText}</span>
                      <FiArrowRight />
                    </a>
                  ) : (
                    <Link
                      href={card.ctaLink}
                      className="inline-flex items-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 hover:gap-3 shadow-md cursor-pointer"
                      style={{
                        backgroundColor: card.textColor === "#ffffff" ? "#f06126" : "#1a1a1a",
                        color: "#ffffff",
                      }}
                    >
                      <span>{card.ctaText}</span>
                      <FiArrowRight />
                    </Link>
                  )}
                </div>

              </div>

              {/* Right — Image Showcase Frame */}
              <div className="flex-1 relative h-[200px] sm:h-[260px] lg:h-auto min-h-0 bg-black/20">
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  className="object-cover lg:rounded-l-[2rem]"
                />
                <div className="absolute inset-0 bg-black/10 pointer-events-none"></div>
              </div>

            </div>
          </div>
        ))}
      </div>

    </section>
  );
}
