"use client";

import React, { useRef, useState, useEffect } from 'react';
import { FaLinkedinIn, FaFacebookF, FaInstagram } from 'react-icons/fa';
import { FiX, FiArrowRight, FiPhoneCall, FiMapPin, FiShield } from 'react-icons/fi';
import Link from 'next/link';
import gsap from 'gsap';
import { COMPANY_DETAILS, EQUIPMENT_CATEGORIES } from '@/data/equipment';

interface MenuDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MenuDrawer({ isOpen, onClose }: MenuDrawerProps) {
  const drawerRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  // Scroll functionality for stories/featured items
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const categoriesShowcase = [
    { image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?w=150&q=80", title: "Vision\nAssistance" },
    { image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=150&q=80", title: "Daily\nLiving" },
    { image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=150&q=80", title: "Health\nMonitoring" },
    { image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=150&q=80", title: "Seating &\nMobility" }
  ];

  useEffect(() => {
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    const header = document.getElementById('main-header');

    if (isOpen) {
      gsap.to(overlayRef.current, { opacity: 1, pointerEvents: 'auto', duration: 0.35, ease: 'power2.out' });
      gsap.to(drawerRef.current, { x: 0, duration: 0.45, ease: 'power3.out' });
      
      if (drawerRef.current) {
        const items = drawerRef.current.querySelectorAll('.drawer-item');
        const btns = drawerRef.current.querySelectorAll('.drawer-btn');
        if (items.length > 0) {
          gsap.fromTo(items, 
            { opacity: 0, x: 25 }, 
            { opacity: 1, x: 0, duration: 0.4, stagger: 0.05, ease: 'power2.out', delay: 0.15 }
          );
        }
        if (btns.length > 0) {
          gsap.fromTo(btns, 
            { opacity: 0, y: 15 }, 
            { opacity: 1, y: 0, duration: 0.35, stagger: 0.08, ease: 'power2.out', delay: 0.3 }
          );
        }
      }

      document.body.style.overflow = 'hidden';
      document.body.style.paddingRight = `${scrollbarWidth}px`;
      if (header) header.style.paddingRight = `${scrollbarWidth}px`;
    } else {
      gsap.to(overlayRef.current, { opacity: 0, pointerEvents: 'none', duration: 0.3, ease: 'power2.in' });
      gsap.to(drawerRef.current, { x: '100%', duration: 0.35, ease: 'power3.in' });
      
      document.body.style.overflow = '';
      document.body.style.paddingRight = '';
      if (header) header.style.paddingRight = '';
    }

    return () => {
      document.body.style.overflow = '';
      document.body.style.paddingRight = '';
      if (header) header.style.paddingRight = '';
    };
  }, [isOpen]);

  // Drag logic
  const onMouseDown = (e: React.MouseEvent) => {
    if (!scrollRef.current) return;
    setIsDragging(true);
    setStartX(e.pageX - scrollRef.current.offsetLeft);
    setScrollLeft(scrollRef.current.scrollLeft);
  };
  const onMouseLeave = () => setIsDragging(false);
  const onMouseUp = () => setIsDragging(false);
  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !scrollRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX) * 1.5;
    scrollRef.current.scrollLeft = scrollLeft - walk;
  };

  return (
    <>
      {/* Overlay Backdrop */}
      <div 
        ref={overlayRef}
        className="fixed inset-0 bg-black/60 z-[90] opacity-0 pointer-events-none"
        onClick={onClose}
      />

      {/* Drawer with Exact Original Color Palette */}
      <div 
        ref={drawerRef}
        className="fixed top-0 right-0 h-[100dvh] w-[86%] sm:w-[75%] lg:w-full lg:max-w-[420px] bg-[#E3E1D9] lg:bg-white z-[95] translate-x-full shadow-2xl flex flex-col overflow-y-auto"
      >
        {/* MOBILE VIEW (Exact Match for Original Mobile Drawer) */}
        <div className="lg:hidden flex flex-col h-full justify-between p-8 pt-10 font-sans">
          <div className="flex flex-col">
            {/* Top Bar with Brand Logo & Close Button (X) */}
            <div className="flex items-center justify-between mb-8">
              <Link href="/" onClick={onClose} className="flex items-center">
                <img 
                  src="/logo.svg" 
                  alt="Medhawk Innovatives" 
                  className="h-7 w-auto object-contain"
                />
              </Link>
              <button 
                onClick={onClose}
                className="text-[#1A1A1A] hover:opacity-80 transition-opacity cursor-pointer p-1"
                aria-label="Close menu"
              >
                <FiX className="text-3xl stroke-[1.5]" />
              </button>
            </div>

            {/* Nav Links */}
            <nav className="flex flex-col gap-5">
              <Link 
                href="/equipment" 
                onClick={onClose}
                className="drawer-item text-[1.6rem] font-normal text-[#1A1A1A] hover:opacity-70 transition-opacity flex items-center justify-between w-full"
              >
                <span>Equipment Catalog</span>
                <span className="text-sm font-semibold bg-[#fbbf24] text-black px-2.5 py-0.5 rounded-full">35 Items</span>
              </Link>
              
              <Link 
                href="/about" 
                onClick={onClose}
                className="drawer-item text-[1.6rem] font-normal text-[#1A1A1A] hover:opacity-70 transition-opacity flex items-center gap-2 w-fit"
              >
                <span>About Us</span>
                <span className="text-[1.3rem] font-light leading-none">+</span>
              </Link>

              <Link 
                href="/about#compliance" 
                onClick={onClose}
                className="drawer-item text-[1.1rem] font-normal text-[#444444] hover:opacity-70 transition-opacity pl-2 w-fit"
              >
                MCA Regulatory Data
              </Link>

              <Link 
                href="/contact" 
                onClick={onClose}
                className="drawer-item text-[1.6rem] font-normal text-[#1A1A1A] hover:opacity-70 transition-opacity flex items-center gap-2 w-fit"
              >
                <span>Procurement</span>
                <span className="text-[1.3rem] font-light leading-none">+</span>
              </Link>
            </nav>

            {/* Exact Original Action Buttons Styling */}
            <div className="mt-10 flex flex-col gap-3.5">
              <Link 
                href="/contact" 
                onClick={onClose}
                className="drawer-btn bg-[#F06432] text-white font-bold text-[15px] px-6 py-3.5 rounded-[10px] flex items-center justify-between w-fit min-w-[155px] gap-3 hover:bg-[#e05828] transition-all shadow-sm"
              >
                <span>Contact Us</span>
                <FiArrowRight className="text-lg" />
              </Link>
              <Link 
                href="/equipment" 
                onClick={onClose}
                className="drawer-btn bg-white text-black font-bold text-[15px] px-6 py-3.5 rounded-[10px] flex items-center justify-between w-fit min-w-[195px] gap-3 hover:bg-gray-50 transition-all shadow-sm"
              >
                <span>Browse Catalog</span>
                <FiArrowRight className="text-lg" />
              </Link>
            </div>
          </div>

          {/* Quick Institutional Credential */}
          <div className="drawer-btn pt-8 text-[#1A1A1A] text-xs font-mono opacity-70">
            CIN: {COMPANY_DETAILS.cin} • RoC - Cuttack
          </div>
        </div>

        {/* DESKTOP VIEW (Exact Original Desktop Drawer Layout & Palette) */}
        <div className="hidden lg:flex flex-col px-10 py-6 pt-[85px]">
          <div className="text-[1.2rem] font-normal text-[#1a1a1a] mb-8 cursor-pointer hover:opacity-70 transition-opacity tracking-wide flex items-center justify-between">
            <span className="font-semibold text-[var(--dark-color)]">Bhubaneswar, Odisha</span>
            <span className="text-xs bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full">Active Desk</span>
          </div>
          
          <hr className="border-gray-200" />
          
          {/* Featured Categories Carousel */}
          <div className="py-8">
            <h3 className="text-[2.2rem] font-light text-[#0d1628] mb-8 tracking-tight">Equipment Lines</h3>
            
            <div 
              className="relative w-full"
              style={{
                maskImage: 'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
                WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)'
              }}
            >
              <div 
                ref={scrollRef}
                className={`flex gap-5 overflow-x-auto no-scrollbar pb-2 pr-12 select-none ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
                onMouseDown={onMouseDown}
                onMouseLeave={onMouseLeave}
                onMouseUp={onMouseUp}
                onMouseMove={onMouseMove}
              >
                {categoriesShowcase.map((cat, i) => (
                  <div key={i} className="flex flex-col items-center gap-3 flex-shrink-0 w-[86px]">
                    <div className="w-[86px] h-[86px] rounded-full p-[3px] bg-gradient-to-tr from-[#0B84D8] via-[#f06126] to-[#063B66]">
                      <div className="w-full h-full rounded-full border-[3px] border-white overflow-hidden bg-white">
                        <img src={cat.image} alt={cat.title} className="w-full h-full object-cover pointer-events-none" draggable="false" />
                      </div>
                    </div>
                    <span className="text-[0.75rem] text-center text-[#1a1a1a] font-medium leading-snug whitespace-pre-line">
                      {cat.title}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <hr className="border-gray-200" />

          {/* Institutional Procurement Desk */}
          <div className="py-10 flex flex-col gap-4">
            <h3 className="text-[2.2rem] font-light text-[#0d1628] tracking-tight">Direct Procurement</h3>
            <p className="text-[#1a1a1a] text-[1.05rem] leading-relaxed pr-4 font-normal">
              Connect with our medical equipment desk in Bhubaneswar for official tender specifications, warranties, and competitive pricing schedules.
            </p>
            <a 
              href={`tel:${COMPANY_DETAILS.phone.replace(/[^0-9+]/g, '')}`}
              className="bg-[#f06126] text-white font-bold py-3 px-6 rounded-md w-fit mt-3 hover:bg-[#e05015] transition-colors tracking-wide shadow-sm text-[1rem] flex items-center gap-2"
            >
              <FiPhoneCall />
              {COMPANY_DETAILS.phone}
            </a>
          </div>

          <hr className="border-gray-200" />

          {/* Follow Us / Social Links */}
          <div className="py-10 flex flex-col gap-8">
            <h3 className="text-[2.2rem] font-light text-[#1a1a1a] tracking-tight">Connect</h3>
            <div className="flex items-center gap-5">
              <a href="#" className="w-[56px] h-[56px] rounded-full bg-[#EAE8E3] text-black flex items-center justify-center hover:bg-[#dcdad5] transition-colors">
                <FaLinkedinIn size={22} />
              </a>
              <a href="#" className="w-[56px] h-[56px] rounded-full bg-[#EAE8E3] text-black flex items-center justify-center hover:bg-[#dcdad5] transition-colors">
                <FaFacebookF size={22} />
              </a>
              <a href="#" className="w-[56px] h-[56px] rounded-full bg-[#EAE8E3] text-black flex items-center justify-center hover:bg-[#dcdad5] transition-colors">
                <FaInstagram size={22} />
              </a>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}
