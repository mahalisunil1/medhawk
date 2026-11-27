"use client";

import React, { useState } from 'react';
import { FiArrowDown, FiArrowRight, FiMenu, FiX } from 'react-icons/fi';
import Link from 'next/link';
import MenuDrawer from './MenuDrawer';
import { COMPANY_DETAILS, EQUIPMENT_CATEGORIES } from '@/data/equipment';

const navItems = [
  { 
    label: 'Equipment Catalog', 
    href: '/equipment',
    dropdown: [
      { label: 'All 35 Equipment Items', href: '/equipment', badge: '35 PRODUCTS' },
      { label: '01 Vision Assistance & Navigation', href: '/equipment?category=vision-assistance' },
      { label: '02 Daily Living & Personal Independence', href: '/equipment?category=daily-living' },
      { label: '03 Accessible Health Monitoring', href: '/equipment?category=health-monitoring' },
      { label: '04 Seating & Mobility', href: '/equipment?category=seating-mobility' },
      { label: '05 Hearing & Communication', href: '/equipment?category=hearing-communication' },
    ]
  },
  {
    label: 'About Us',
    href: '/about',
    dropdown: [
      { label: 'Company Overview & Story', href: '/about#overview' },
      { label: 'Strategic Pillars (Vision & Mission)', href: '/about#vision' },
      { label: 'Board of Directors', href: '/about#team' },
      { label: 'Regulatory Compliance & MCA Record', href: '/about#compliance', badge: 'RoC Cuttack' },
    ]
  },
  {
    label: 'Institutional Procurement',
    href: '/contact'
  }
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <header id="main-header" className="bg-black lg:bg-[var(--dark-color)] text-white px-6 md:px-10 py-5 flex justify-between items-center fixed top-0 left-0 right-0 z-[100] transition-[padding] border-b border-white/5">
        {/* Official Medhawk Logo */}
        <Link href="/" className="flex items-center hover:opacity-90 transition-opacity">
          <img 
            src="/logo-white.svg" 
            alt="Medhawk Innovatives" 
            className="h-8 sm:h-9 md:h-10 w-auto object-contain"
          />
        </Link>
        
        {/* Nav with group for the blunt effect */}
        <nav className="hidden lg:flex gap-8 items-center group/nav h-full">
          {navItems.map((item, idx) => (
            <div key={idx} className="group/item relative h-full flex items-center py-2">
              <Link 
                href={item.href} 
                className="text-[1.05rem] font-normal flex items-center gap-1.5 cursor-pointer transition-opacity duration-300 text-white group-hover/nav:opacity-40 hover:!opacity-100"
              >
                {item.label}
                {item.dropdown && (
                  <FiArrowDown className="text-xs transition-transform duration-300 group-hover/item:-rotate-180" />
                )}
              </Link>

              {/* Exact Original Warm Cream Dropdown Menu */}
              {item.dropdown && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 pt-6 opacity-0 translate-y-2 invisible group-hover/item:opacity-100 group-hover/item:translate-y-0 group-hover/item:visible transition-all duration-300 z-50">
                  <div className="bg-[#EAE8E3] rounded-[1.5rem] p-7 flex flex-col gap-4 min-w-[340px] shadow-2xl border border-black/5">
                    {item.dropdown.map((subItem, subIdx) => (
                      <Link 
                        key={subIdx} 
                        href={subItem.href}
                        className="text-[0.95rem] font-normal !text-black hover:!opacity-70 transition-opacity flex items-center justify-between gap-3 leading-snug"
                      >
                        <span>{subItem.label}</span>
                        {subItem.badge && (
                          <span className="bg-[#fbbf24] !text-black text-[0.65rem] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full flex-shrink-0">
                            {subItem.badge}
                          </span>
                        )}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-6">
          <Link 
            href="/contact" 
            className="bg-[var(--primary-color)] hover:bg-[#0070c0] text-white px-6 py-2.5 rounded-md text-sm font-semibold flex items-center gap-2 transition-all duration-300 ease-out hover:scale-105 hover:shadow-lg active:scale-95"
          >
            Contact Us <FiArrowRight />
          </Link>
          
          <div 
            className="text-3xl cursor-pointer hover:opacity-80 transition-opacity"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <FiX /> : <FiMenu />}
          </div>
        </div>

        {/* Mobile Menu Button (Exact Original) */}
        <div className="lg:hidden flex items-center">
          <button 
            onClick={() => setIsMenuOpen(true)}
            className="flex items-center gap-2.5 text-white hover:opacity-80 transition-opacity cursor-pointer font-medium"
            aria-label="Open mobile menu"
          >
            <span className="text-[1.1rem] font-semibold tracking-tight">Menu</span>
            <div className="flex flex-col gap-[5px] w-6 justify-center items-end py-1">
              <span className="w-6 h-[2px] bg-white rounded-full"></span>
              <span className="w-4 h-[2px] bg-white rounded-full"></span>
            </div>
          </button>
        </div>
      </header>

      {/* Slide-out Menu Drawer */}
      <MenuDrawer isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </>
  );
}
