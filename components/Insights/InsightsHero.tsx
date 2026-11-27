"use client";
import React from "react";

export default function InsightsHero() {
  return (
    <section className="w-full pt-44 pb-24 px-6 flex flex-col items-center text-center relative z-10 bg-transparent overflow-hidden">
       <div className="relative z-10 flex flex-col items-center">
         <h1 className="text-4xl md:text-5xl font-light text-white mb-6 tracking-wide">Insights & News</h1>
         <p className="text-gray-300 max-w-2xl text-[14px] leading-relaxed">
           Explore our latest stories, news from human-centered solutions, product development, innovative technology, medical devices, and CLEIO's unique culture.
         </p>
       </div>
    </section>
  );
}
