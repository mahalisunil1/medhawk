import React from "react";
import type { Metadata } from "next";
import AboutHero from "../../components/AboutHero/AboutHero";
import AboutStackingCards from "../../components/AboutStackingCards/AboutStackingCards";
import AboutTeam from "../../components/AboutTeam/AboutTeam";
import AboutCompliance from "../../components/AboutCompliance/AboutCompliance";
import AboutCTA from "../../components/AboutCTA/AboutCTA";

export const metadata: Metadata = {
  title: "About Us | Medhawk Innovatives Private Limited",
  description:
    "Medhawk Innovatives Private Limited is an Indian medical machinery and healthcare supply distributor headquartered in Bhubaneswar, Odisha. We bridge advanced global and domestic medical innovations with regional healthcare institutions—supplying certified surgical machinery, critical care diagnostics, and scientific laboratory instruments to hospitals, clinics, and research laboratories.",
  keywords: [
    "Medhawk Innovatives Private Limited",
    "Medical Equipment Distributor India",
    "Surgical Machinery Bhubaneswar",
    "Hospital Procurement Odisha",
    "ICU Diagnostics",
    "Pathology Laboratory Equipment"
  ],
  openGraph: {
    title: "About Us | Medhawk Innovatives Private Limited",
    description:
      "Strengthening Healthcare Infrastructure Through Dependable Medical & Surgical Technologies. Headquartered in Bhubaneswar, Odisha.",
    type: "website",
    locale: "en_IN",
  },
};

export default function AboutPage() {
  return (
    <div className="bg-medhawk-dark min-h-screen text-white overflow-x-clip">
      {/* 1. Page Header & Hero Banner */}
      <AboutHero />

      {/* 2. Our Origin & Story, 3. Strategic Pillars (Vision & Mission, Core Values), 6. Why Healthcare Institutions Choose Medhawk (Sticky Card Stacking Animation) */}
      <AboutStackingCards />

      {/* 4. Leadership & Governance */}
      <AboutTeam />

      {/* 5. Corporate Master Data & Regulatory Compliance Block */}
      <AboutCompliance />

      {/* 7. Closing Call-to-Action (CTA) */}
      <AboutCTA />
    </div>
  );
}
