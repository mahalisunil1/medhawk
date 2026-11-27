import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

export default function AboutContent() {
  return (
    <div className="w-full flex flex-col font-sans">
      
      {/* 1. Full Image Parallax / Hero Feature Section */}
      <section className="relative w-full h-[85vh] min-h-[600px] flex items-center justify-center">
        <Image src="/about_green_office.jpg" alt="Clinical Collaboration" fill className="object-cover" />
        <div className="absolute inset-0 bg-black/45"></div>
        <h2 className="relative z-10 text-white text-3xl md:text-[3.4rem] font-light text-center max-w-5xl leading-[1.2] px-6">
          Driven by precision, grounded in<br/>
          care, and dedicated to elevating<br/>
          healthcare infrastructure.
        </h2>
      </section>

      {/* 2. Light Cream Section (Our Origin & Story) - Overlaps image */}
      <section className="relative w-full bg-[#F9F8F4] -mt-16 rounded-t-[3rem] z-20 px-6 md:px-16 lg:px-24 pt-28 pb-40">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center max-w-[75rem] mx-auto w-full">
          {/* Left Text */}
          <div className="flex flex-col gap-7 text-[#1A1A1A] font-medium text-[15px] leading-[1.7] pr-8">
            <div className="bg-black text-white self-start px-5 py-2 rounded-full text-[10px] font-extrabold tracking-widest uppercase shadow-sm">
              OUR ORIGIN & STORY
            </div>

            <h3 className="text-3xl md:text-4xl font-light text-[#1A1A1A] leading-[1.15] tracking-tight">
              Driven by Precision, Grounded in Care
            </h3>

            <p>
              Modern healthcare requires speed, unwavering diagnostic accuracy, and uncompromising reliability. 
              <strong> Medhawk Innovatives Private Limited</strong> was incorporated in <strong>April 2026</strong> under the 
              Registrar of Companies (<strong>RoC - Cuttack</strong>) to address the growing demand for modern clinical infrastructure across eastern India and beyond.
            </p>
            <p>
              Located in <strong>Bhubaneswar, Odisha</strong>, the company operates in the wholesale distribution of scientific, medical, and surgical machinery and equipment. From operating theaters and ICU monitoring bays to pathology testing laboratories, we equip healthcare practitioners with dependable technologies that safeguard patient outcomes and streamline institutional procurement.
            </p>
            
            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 mt-4">
              <Link
                href="/contact"
                className="bg-black text-white px-7 py-3 rounded-md text-[13px] font-bold flex items-center gap-3 hover:bg-gray-800 transition-colors"
              >
                Connect With Our Team <FiArrowRight className="text-lg" />
              </Link>
              <a
                href="#corporate-master-data"
                className="bg-[#F06432] text-black px-7 py-3 rounded-md text-[13px] font-bold flex items-center gap-3 hover:bg-[#d8582b] transition-colors"
              >
                View Regulatory Record <FiArrowRight className="text-lg" />
              </a>
            </div>
          </div>
          
          {/* Right Image */}
          <div className="relative w-full aspect-square max-w-[500px] mx-auto lg:ml-auto rounded-[1.5rem] overflow-hidden shadow-xl">
            <Image src="/about_founder.jpg" alt="Medhawk Medical Operations" fill className="object-cover" />
          </div>
        </div>
      </section>

      {/* 3. Darker Cream Section (Mission) - Overlaps history section */}
      <section className="relative w-full bg-[#EAE8E3] -mt-16 rounded-t-[3rem] z-30 px-6 md:px-16 lg:px-24 py-28">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-16 max-w-[75rem] mx-auto w-full">
          {/* Left: Mission Pill & Title */}
          <div className="flex flex-col gap-8">
            <div className="bg-white text-black self-start px-5 py-2 rounded-full text-[10px] font-extrabold tracking-widest uppercase shadow-sm">
              OUR MISSION
            </div>
            <h2 className="text-4xl md:text-[3.4rem] font-light text-[#1A1A1A] leading-[1.1] tracking-tight">
              Supplying High-Precision<br/>
              Equipment Through<br/>
              Ethical Sourcing &<br/>
              Committed Support
            </h2>
          </div>
          
          {/* Right: Mission Text */}
          <div className="flex flex-col gap-6 text-[#1A1A1A] text-[15px] font-medium leading-[1.7] pt-2">
            <p className="text-lg font-normal text-black italic border-l-2 border-[#1A1A1A] pl-4 py-1">
              &ldquo;To supply hospitals, research institutions, and healthcare providers with dependable, high-precision equipment through ethical sourcing, rigorous regulatory compliance, and committed client support.&rdquo;
            </p>
            <p>
              At Medhawk Innovatives, we view every piece of clinical machinery as an extension of patient care. By maintaining strict statutory adherence, fair commercial terms, and prompt fulfillment logistics, we ensure hospitals across Odisha and neighboring territories receive certified technologies without intermediary delays.
            </p>
            <p>
              Whether equipping a new multi-specialty operating suite, upgrading ICU patient monitoring telemetry, or establishing specialized pathology lab centrifuges, our team ensures seamless procurement execution.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Full Width Glass Image */}
      <section className="relative w-full h-[75vh] min-h-[500px]">
        <Image src="/about_glass_office.jpg" alt="Medhawk Healthcare Infrastructure" fill className="object-cover" />
      </section>

      {/* 5. Soft Blue Vision Section - Overlaps the glass office image */}
      <section className="relative w-full bg-[#9FB7CE] -mt-16 rounded-t-[3rem] z-20 px-6 md:px-16 lg:px-24 py-28 flex flex-col pb-36">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-16 max-w-[75rem] mx-auto w-full">
          {/* Left: Vision Pill & Title */}
          <div className="flex flex-col gap-8">
            <div className="bg-white text-black self-start px-5 py-2 rounded-full text-[10px] font-extrabold tracking-widest uppercase shadow-sm">
              OUR VISION
            </div>
            <h2 className="text-4xl md:text-[3.4rem] font-light text-[#1A1A1A] leading-[1.1] tracking-tight">
              A Premier, Trusted<br/>
              Catalyst in Indian<br/>
              Healthcare<br/>
              Infrastructure
            </h2>
          </div>
          
          {/* Right: Vision Text */}
          <div className="flex flex-col gap-6 text-[#1A1A1A] text-[15px] font-medium leading-[1.7] pt-2">
            <p className="text-lg font-normal text-black italic border-l-2 border-[#1A1A1A] pl-4 py-1">
              &ldquo;To be a premier, trusted catalyst in healthcare infrastructure across India by delivering state-of-the-art medical, surgical, and scientific technologies that empower clinicians, enhance diagnostic accuracy, and elevate patient care standards.&rdquo;
            </p>
            <p>
              Our vision is anchored in four uncompromising core values:
            </p>
            <ul className="flex flex-col gap-3 pl-2">
              <li className="flex items-start gap-2">
                <span className="font-bold">• Uncompromised Quality:</span>
                <span>Meeting rigorous medical benchmarks and regulatory standards.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-bold">• Clinical Partnership:</span>
                <span>Treating clients as clinical partners dedicated to saving lives.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-bold">• Integrity & Governance:</span>
                <span>Transparent commercial pricing and strict statutory adherence.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-bold">• Reliability in Fulfillment:</span>
                <span>Responsive regional distribution from our Bhubaneswar supply center.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

    </div>
  );
}
