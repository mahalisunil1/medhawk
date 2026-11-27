"use client";

import React, { useState } from 'react';
import { FiArrowRight, FiPhoneCall, FiMapPin, FiShield } from 'react-icons/fi';
import { COMPANY_DETAILS, EQUIPMENT_CATEGORIES } from '@/data/equipment';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const inputClasses = "w-full bg-[#050505] border border-white/10 rounded-md p-4 text-white placeholder-white/40 focus:outline-none focus:border-white/30 transition-colors mt-2 text-[1rem]";
  const labelClasses = "text-white/90 text-[0.95rem]";
  const star = <span className="text-[#f06126]">*</span>;

  return (
    <main className="bg-medhawk-dark text-white min-h-screen px-[5%] pt-12 md:pt-16 pb-20 md:pb-24 flex flex-col gap-16 lg:gap-20 relative overflow-hidden">
      {/* Top Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 relative z-10 max-w-[1400px] mx-auto w-full">
        
        {/* Left Column (Exact Original Style with Warm Cream Card & Avatars) */}
        <div className="flex flex-col gap-12">
          <div className="flex flex-col gap-6">
            <h1 className="text-[3.5rem] md:text-[5rem] lg:text-[5.5rem] font-normal leading-[1.05] tracking-tight text-white">
              Let&apos;s talk about<br />your procurement
            </h1>
            <p className="text-[1.1rem] md:text-[1.2rem] text-white/90 leading-relaxed max-w-[500px]">
              We&apos;d love to connect with your hospital or clinical procurement team. Whether you have a specific tender or need modular healthcare equipment packages, our Bhubaneswar desk is here and ready to assist.
            </p>
          </div>

          <div className="bg-[#EAE8E3] text-[#1a1a1a] rounded-[2rem] p-10 lg:p-12 max-w-[600px] flex flex-col gap-8 shadow-2xl relative overflow-hidden">
            {/* Avatars */}
            <div className="flex -space-x-4">
              <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80" alt="Specialist 1" className="w-14 h-14 rounded-full border-2 border-[#EAE8E3] object-cover" />
              <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80" alt="Specialist 2" className="w-14 h-14 rounded-full border-2 border-[#EAE8E3] object-cover" />
              <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80" alt="Specialist 3" className="w-14 h-14 rounded-full border-2 border-[#EAE8E3] object-cover" />
              <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&q=80" alt="Specialist 4" className="w-14 h-14 rounded-full border-2 border-[#EAE8E3] object-cover" />
            </div>
            
            <h3 className="text-[1.8rem] md:text-[2.1rem] leading-[1.2] font-normal tracking-tight text-[#0d1628]">
              Get an institutional consultation with our healthcare equipment team.
            </h3>
            
            <p className="text-[#333333] text-[1.05rem] leading-relaxed max-w-[90%]">
              Our specialists will review your clinical specifications, supply schedules, OEM warranties, and provide competitive institutional quotation.
            </p>
            
            <a 
              href={`tel:${COMPANY_DETAILS.phone.replace(/[^0-9+]/g, '')}`}
              className="bg-[#f06126] text-white font-semibold py-4 px-8 rounded-lg w-fit flex items-center gap-3 hover:bg-[#e05015] transition-transform hover:-translate-y-0.5 mt-2 shadow-md"
            >
              Call Bhubaneswar Desk <FiArrowRight className="text-lg" />
            </a>
          </div>

          <div className="flex items-baseline gap-4 mt-4">
            <h4 className="text-[2.2rem] font-light tracking-tight">Call Us</h4>
            <a href={`tel:${COMPANY_DETAILS.phone.replace(/[^0-9+]/g, '')}`} className="text-[2.2rem] font-semibold tracking-tight hover:underline">
              {COMPANY_DETAILS.phone}
            </a>
          </div>

          <div className="text-sm text-white/70 space-y-1">
            <p className="flex items-center gap-2">
              <FiMapPin className="text-[#f06126]" /> {COMPANY_DETAILS.address}
            </p>
            <p className="flex items-center gap-2">
              <FiShield className="text-[#f06126]" /> CIN: {COMPANY_DETAILS.cin} (RoC - Cuttack)
            </p>
          </div>
        </div>

        {/* Right Column: Exact Original Form Layout */}
        <div className="flex flex-col gap-6 w-full max-w-[650px] lg:ml-auto">
          {submitted ? (
            <div className="bg-white/10 rounded-2xl p-10 text-center flex flex-col items-center gap-4 border border-white/20">
              <h3 className="text-2xl font-bold text-white">Inquiry Received</h3>
              <p className="text-white/80">Thank you for reaching out. Our institutional procurement team in Bhubaneswar will respond promptly.</p>
              <button 
                onClick={() => setSubmitted(false)}
                className="mt-4 bg-[#f06126] text-white px-6 py-2.5 rounded-md font-semibold"
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="flex flex-col gap-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className={labelClasses}>First Name {star}</label>
                  <input type="text" required placeholder="Your First Name" className={inputClasses} />
                </div>
                <div>
                  <label className={labelClasses}>Last Name {star}</label>
                  <input type="text" required placeholder="Your Last Name" className={inputClasses} />
                </div>
              </div>

              <div>
                <label className={labelClasses}>Hospital, Institution or Clinic {star}</label>
                <input type="text" required placeholder="Institution Name" className={inputClasses} />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className={labelClasses}>Email Address {star}</label>
                  <input type="email" required placeholder="name@hospital.org" className={inputClasses} />
                </div>
                <div>
                  <label className={labelClasses}>Phone Number {star}</label>
                  <input type="tel" required placeholder="+91 98765 43210" className={inputClasses} />
                </div>
              </div>

              <div>
                <label className={labelClasses}>Equipment Category of Interest</label>
                <select className={`${inputClasses} cursor-pointer`}>
                  <option value="all" className="bg-[#050505]">All Categories (General Procurement)</option>
                  {EQUIPMENT_CATEGORIES.map(c => (
                    <option key={c.id} value={c.slug} className="bg-[#050505]">{c.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className={labelClasses}>Equipment Specifications / Quantities / Message {star}</label>
                <textarea rows={5} required placeholder="Tell us about the equipment models, quantities or tender requirements..." className={inputClasses}></textarea>
              </div>

              <button 
                type="submit"
                className="bg-[#f06126] hover:bg-[#e05015] text-white font-semibold py-4 px-8 rounded-lg w-full md:w-fit flex items-center justify-center gap-3 transition-transform hover:-translate-y-0.5 mt-2 shadow-md cursor-pointer text-[1rem]"
              >
                Send Procurement Inquiry <FiArrowRight className="text-lg" />
              </button>
            </form>
          )}
        </div>

      </div>
    </main>
  );
}
