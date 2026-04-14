"use client";

import { useEffect, useRef, useState } from "react";
import AnimateIn from "@/components/AnimateIn";

const STEPS = [
  {
    num: "01",
    title: "On-site Inspection",
    desc: "Third-party inspector verifies warehouse inventory on-site",
    accent: "#00E5A0",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
        <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
      </svg>
    ),
  },
  {
    num: "02",
    title: "On-chain Attestation",
    desc: "Signed attestation anchored on-chain via Solana program",
    accent: "#00E5A0",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
      </svg>
    ),
  },
  {
    num: "03",
    title: "Receipt Minted",
    desc: "Receipt issued as SPL token with embedded metadata",
    accent: "#F5A623",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
      </svg>
    ),
  },
  {
    num: "04",
    title: "Liquidity Unlocked",
    desc: "Institutional lender provides USDC against verified collateral",
    accent: "#818CF8",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
      </svg>
    ),
  },
];

export default function HowItWorks() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(-1);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setActiveStep(0), 250);
          setTimeout(() => setActiveStep(1), 750);
          setTimeout(() => setActiveStep(2), 1250);
          setTimeout(() => setActiveStep(3), 1750);
          obs.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="how-it-works" className="py-[120px] relative border-t border-white/[0.04]" ref={sectionRef}>
      <div className="max-w-[1200px] mx-auto px-6">
        <AnimateIn className="text-center mb-14">
          <p className="section-label justify-center flex">How It Works</p>
          <h2 className="section-title mx-auto max-w-[500px]">From Floor to Liquidity in 4 Steps</h2>
        </AnimateIn>

        <div className="relative">
          {/* Base connector (dim, always visible) */}
          <div className="hidden md:block absolute top-[28px] left-[calc(12.5%+20px)] right-[calc(12.5%+20px)] h-px bg-white/[0.06]" />

          {/* Animated connector fill — draws left to right as steps activate */}
          <div
            className="hidden md:block absolute top-[28px] left-[calc(12.5%+20px)] h-px overflow-hidden transition-[width] duration-700 ease-out"
            style={{
              right: "auto",
              width: activeStep >= 0
                ? `calc(${(activeStep / (STEPS.length - 1)) * 100}% * (100% - calc(25% + 40px)) / 100%)`
                : "0",
              background: "linear-gradient(90deg, #00E5A0, #F5A623, #818CF8)",
            }}
          />

          {/* Simpler version — percentage of the connector span */}
          <div
            className="hidden md:block absolute top-[28px] left-[calc(12.5%+20px)] right-[calc(12.5%+20px)] h-px overflow-hidden"
            style={{ background: "transparent" }}
          >
            <div
              className="h-full transition-[width] duration-700 ease-out"
              style={{
                width: activeStep >= 0
                  ? `${(activeStep / (STEPS.length - 1)) * 100}%`
                  : "0%",
                background: "linear-gradient(90deg, #00E5A0, #F5A623 60%, #818CF8)",
              }}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {STEPS.map((step, i) => {
              const isLit = activeStep >= i;
              return (
                <div key={step.num} className="flex flex-col items-center text-center gap-5">
                  {/* Circle */}
                  <div
                    className="relative w-14 h-14 rounded-full flex items-center justify-center z-10 border"
                    style={{
                      background:   isLit ? `${step.accent}18` : "rgba(255,255,255,0.04)",
                      borderColor:  isLit ? `${step.accent}50` : "rgba(255,255,255,0.1)",
                      color:        isLit ? step.accent         : "rgba(255,255,255,0.25)",
                      boxShadow:    isLit ? `0 0 20px ${step.accent}35` : "none",
                      transition:   "all 0.5s cubic-bezier(0.16,1,0.3,1)",
                    }}
                  >
                    {step.icon}
                    <span
                      className="absolute -top-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center font-mono text-[0.55rem] font-bold border transition-all duration-500"
                      style={{
                        background:  "#0A1628",
                        borderColor: isLit ? `${step.accent}60` : "rgba(255,255,255,0.1)",
                        color:       isLit ? step.accent          : "rgba(255,255,255,0.2)",
                      }}
                    >
                      {i + 1}
                    </span>
                  </div>

                  <div
                    style={{
                      opacity:    isLit ? 1 : 0.35,
                      transition: "opacity 0.5s ease",
                    }}
                  >
                    <h4 className="font-display font-bold text-cream text-[0.95rem] mb-2 leading-snug">
                      {step.title}
                    </h4>
                    <p className="text-[0.82rem] text-white/45 leading-[1.65]">{step.desc}</p>
                  </div>

                  {/* Mobile connector */}
                  {i < STEPS.length - 1 && (
                    <div
                      className="md:hidden w-px h-8 transition-colors duration-500"
                      style={{ background: isLit ? `${step.accent}40` : "rgba(255,255,255,0.08)" }}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <AnimateIn delay={320} className="mt-14 text-center">
          <p className="text-[0.82rem] text-white/30 font-mono">
            End-to-end time: minutes, not months.
          </p>
        </AnimateIn>
      </div>
    </section>
  );
}
