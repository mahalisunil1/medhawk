"use client";

import React, { useRef, useState, useEffect } from 'react';

const testimonials = [
  {
    text: "Working with MedHawk has been an outstanding experience. Their seamless integration with our internal resources has greatly enhanced our approach to product design, always prioritizing the patient and their unique needs.",
    name: "Jenna B.",
    title: "Director of Engineering",
    avatar: "/images/avatar-jenna.jpg",
  },
  {
    text: "With the support of MedHawk, we are more confident than ever in the decisions made. All members of the MedHawk team are great experts and professionals, covering a broad spectrum of aspects that a medical device project needs.",
    name: "Dumitru L.",
    title: "Technical Director",
    avatar: "/images/avatar-dumitru.jpg",
  },
  {
    text: "To undertake ambitious and innovative projects, choosing the right partners is essential. MedHawk, with its expertise and ingenuity, serves as a true extension of our resources. Their contribution has been invaluable.",
    name: "Thierry P.",
    title: "Chief Operating Officer",
    avatar: "/images/avatar-thierry.jpg",
  },
  {
    text: "MedHawk's rigorous approach to quality and risk management gave us complete peace of mind during our regulatory submission. Their team feels like a natural extension of our own, bringing deep domain knowledge.",
    name: "Sarah M.",
    title: "VP of Product",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80",
  }
];

export default function Testimonials() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const onMouseDown = (e: React.MouseEvent) => {
    if (!scrollRef.current) return;
    setIsDragging(true);
    setStartX(e.pageX - scrollRef.current.offsetLeft);
    setScrollLeft(scrollRef.current.scrollLeft);
  };

  const onMouseLeave = () => {
    setIsDragging(false);
  };

  const onMouseUp = () => {
    setIsDragging(false);
  };

  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !scrollRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    // Lowered multiplier for smoother, less aggressive dragging
    const walk = (x - startX) * 1.5; 
    scrollRef.current.scrollLeft = scrollLeft - walk;
  };

  return (
    <section className="bg-[#050505] text-white py-24 pl-[5%] flex flex-col lg:flex-row overflow-hidden relative selection:bg-white/20">
      {/* Left Panel */}
      <div className="w-full lg:w-[35%] pr-8 lg:pr-12 flex flex-col justify-center flex-shrink-0 z-10 mb-16 lg:mb-0">
        
        {/* Badge */}
        <div className="bg-white text-black text-[0.75rem] font-bold px-4 py-1.5 rounded-full uppercase tracking-wider w-fit mb-8">
          Testimonials
        </div>

        {/* Heading */}
        <h2 className="text-[2.8rem] lg:text-[3.5rem] font-normal leading-[1.1] tracking-tight mb-8 text-white">
          What Our 300+<br />
          Partners Say<br />
          About Us
        </h2>

        {/* Ratings Section */}
        <div className="flex flex-col gap-3 mb-10">
          <div className="flex text-white text-xl gap-1.5">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4V6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z"/></svg>
          </div>
          <p className="text-[0.95rem] text-white/90">
            4.6 / 5 Stars Customer Satisfaction Rating
          </p>
        </div>

        {/* Fake Badges mimicking the screenshot */}
        <div className="flex items-center gap-8 opacity-80">
          <div className="flex items-center gap-3">
            <div className="w-16 h-16 border-2 border-white/30 rounded-lg flex items-center justify-center rotate-45 relative overflow-hidden">
              <div className="-rotate-45 font-bold text-[0.8rem] text-center leading-tight">Clutch<br/><span className="text-[0.5rem] font-normal">TOP<br/>RATED</span></div>
            </div>
          </div>
          <div className="flex items-center gap-3">
             <div className="flex flex-col">
               <span className="font-bold text-lg leading-none">greenlight guru</span>
               <span className="text-[0.6rem] uppercase tracking-wide mt-1 text-white/70">Top 5 Medical Device<br/>Product Design Companies</span>
             </div>
          </div>
        </div>

      </div>

      {/* Right Panel - Draggable Container */}
      <div 
        className="w-full lg:w-[65%] relative"
        // The mask-image creates a smooth fade-out effect on the left and right edges 
        // so cards "smoothly disappear" rather than a hard cut.
        style={{
          maskImage: 'linear-gradient(to right, transparent, black 8%, black 95%, transparent)',
          WebkitMaskImage: 'linear-gradient(to right, transparent, black 8%, black 95%, transparent)'
        }}
      >
        <div 
          ref={scrollRef}
          // Removed 'snap-x snap-mandatory' to fix the laggy/snappy feel.
          // Now it's a completely smooth free-scroll.
          className={`flex gap-6 overflow-x-auto no-scrollbar pb-8 pt-4 px-4 select-none ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
          onMouseDown={onMouseDown}
          onMouseLeave={onMouseLeave}
          onMouseUp={onMouseUp}
          onMouseMove={onMouseMove}
          style={{ scrollBehavior: isDragging ? 'auto' : 'smooth' }}
        >
          {testimonials.map((item, index) => (
            <div 
              key={index} 
              // Width set to exactly 'calc(50% - 12px)' so exactly 2 cards fit in the visible container.
              // Min-height reduced from 400px to 300px to make them smaller/shorter as requested.
              className="flex-shrink-0 w-[85vw] lg:w-[calc(50%-12px)] bg-[#EAE8E3] text-[#1a1a1a] p-8 md:p-10 rounded-[1.5rem] flex flex-col justify-between min-h-[300px]"
              style={{
                pointerEvents: isDragging ? 'none' : 'auto', 
              }}
            >
              <p className="text-[0.95rem] leading-relaxed mb-8">
                {item.text}
              </p>
              
              <div className="flex items-center gap-4 mt-auto">
                <img 
                  src={item.avatar} 
                  alt={item.name} 
                  className="w-12 h-12 rounded-full object-cover shadow-sm pointer-events-none"
                  draggable="false"
                />
                <div className="flex flex-col">
                  <h4 className="font-semibold text-[1.05rem] leading-tight">
                    {item.name}
                  </h4>
                  <span className="text-[0.85rem] text-[#666666] mt-0.5">
                    {item.title}
                  </span>
                </div>
              </div>
            </div>
          ))}
          {/* Spacer for the right edge so the last card has padding when fully scrolled */}
          <div className="flex-shrink-0 w-8"></div>
        </div>
        
        {/* Custom scrollbar hiding CSS for this section */}
        <style dangerouslySetInnerHTML={{__html: `
          .no-scrollbar::-webkit-scrollbar {
            display: none;
          }
          .no-scrollbar {
            -ms-overflow-style: none;
            scrollbar-width: none;
          }
        `}} />
      </div>
    </section>
  );
}
