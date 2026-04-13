"use client";

import Image from "next/image";
import { useRef, useState, useEffect } from "react";

const TEAM = [
  {
    image: "/team1.jpg",
    initials: "EO",
    name: "Elijah Ominyi",
    role: "Founder & CEO",
    bio: "Product strategist with deep expertise in RWA infrastructure, DeFi protocol design, and emerging-market fintech. Leads vision, investor relations, and go-to-market.",
    gradient: "from-teal to-[#00B8D4]",
    glow: "#00E5A0",
  },
  {
    image: "/team2.jpg",
    initials: "CA",
    name: "Chidera Anyanwu",
    role: "Lead Protocol Engineer",
    bio: "Solana core developer. Built on-chain programs for DeFi lending and SPL token standards. Architects the receipt minting, lien registry, and attestation smart contracts.",
    gradient: "from-amber to-[#FBBF24]",
    glow: "#F5A623",
  },
  {
    image: "/team3.jpg",
    initials: "FO",
    name: "Funmilayo Ogunsanwo",
    role: "Head of Compliance & Legal",
    bio: "Former compliance lead at a Lagos-based trade finance firm. Specializes in UNCITRAL frameworks, Nigerian SEC digital asset regulations, and KYC/AML architecture.",
    gradient: "from-[#818CF8] to-[#A78BFA]",
    glow: "#818CF8",
  },
  {
    image: "/team4.jpg",
    initials: "OA",
    name: "Obinna Akudinobi",
    role: "Oracle & Backend Engineer",
    bio: "Systems engineer focused on physical-to-digital verification pipelines. Builds the inspector oracle network, IoT sensor integrations, and off-chain attestation infrastructure.",
    gradient: "from-[#F472B6] to-[#FB7185]",
    glow: "#F472B6",
  },
  {
    image: "/team5.jpg",
    initials: "AE",
    name: "Aisha Edoka",
    role: "Product Designer & Frontend",
    bio: "Designed fintech interfaces for millions of users across West Africa. Owns the VeridLayer product experience — from warehouse operator dashboards to institutional lender portals.",
    gradient: "from-[#22D3EE] to-teal",
    glow: "#22D3EE",
  },
];

function MemberCard({ member }: { member: typeof TEAM[0] }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      className="group relative bg-navy-light border border-white/[0.07] rounded-2xl overflow-hidden flex flex-col transition-all duration-500 hover:-translate-y-2 hover:border-white/[0.16]"
      style={{ boxShadow: "0 0 0 0 transparent", transition: "transform 0.4s cubic-bezier(0.16,1,0.3,1), border-color 0.3s, box-shadow 0.4s" }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.boxShadow = `0 20px 60px ${member.glow}18`;
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.boxShadow = "0 0 0 0 transparent";
      }}
    >
      {/* Top accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"
        style={{ background: `linear-gradient(90deg, transparent, ${member.glow}80, transparent)` }}
      />

      {/* Photo container */}
      <div className="relative w-full aspect-[3/4] overflow-hidden bg-navy-mid">
        {!imgError ? (
          <Image
            src={member.image}
            alt={member.name}
            fill
            sizes="(max-width: 640px) 85vw, (max-width: 1024px) 45vw, 22vw"
            className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
            onError={() => setImgError(true)}
          />
        ) : (
          /* Fallback initials */
          <div
            className={`absolute inset-0 flex items-center justify-center bg-gradient-to-br ${member.gradient}`}
          >
            <span className="font-display font-bold text-navy text-5xl">{member.initials}</span>
          </div>
        )}

        {/* Gradient fade at bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-navy-light via-navy-light/60 to-transparent" />
      </div>

      {/* Text body */}
      <div className="px-5 pt-4 pb-5 flex flex-col gap-1.5">
        <h3 className="font-display font-bold text-cream text-[1rem] leading-tight">
          {member.name}
        </h3>
        <p
          className="font-mono text-[0.6rem] uppercase tracking-wider font-semibold"
          style={{ color: member.glow }}
        >
          {member.role}
        </p>
        {/* <p className="text-[0.78rem] text-white/40 leading-[1.65]">{member.bio}</p> */}
      </div>
    </div>
  );
}

export default function Team() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  /* Track active slide on scroll */
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const onScroll = () => {
      const cardWidth = track.scrollWidth / TEAM.length;
      const idx = Math.round(track.scrollLeft / cardWidth);
      setActiveIndex(Math.max(0, Math.min(idx, TEAM.length - 1)));
    };

    track.addEventListener("scroll", onScroll, { passive: true });
    return () => track.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const cardWidth = track.scrollWidth / TEAM.length;
    track.scrollTo({ left: cardWidth * index, behavior: "smooth" });
  };

  return (
    <section id="team" className="py-[120px] relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute w-[700px] h-[700px] rounded-full bg-teal opacity-[0.04] blur-[180px] top-0 left-1/2 -translate-x-1/2" />
      </div>

      <div className="max-w-[1200px] mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="section-label">The Team</p>
          <h2 className="section-title mx-auto max-w-[560px]">
            Built by People Who{" "}
            <span className="bg-gradient-to-br from-teal to-[#00B8D4] bg-clip-text text-transparent">
              Know the Problem
            </span>
          </h2>
          <p className="text-[0.95rem] text-white/45 max-w-[540px] mx-auto leading-[1.75] mt-4">
            A multidisciplinary team combining on-chain engineering, trade finance compliance,
            and West African commodity market expertise.
          </p>
        </div>

        {/* ── Desktop grid (md+) ── */}
        <div className="hidden md:grid grid-cols-3 lg:grid-cols-5 gap-5">
          {TEAM.map((member) => (
            <MemberCard key={member.name} member={member} />
          ))}
        </div>

        {/* ── Mobile carousel (< md) ── */}
        <div className="md:hidden">
          {/* Scrollable track */}
          <div
            ref={trackRef}
            className="flex gap-4 overflow-x-scroll pb-4"
            style={{
              scrollSnapType: "x mandatory",
              scrollbarWidth: "none",
              msOverflowStyle: "none",
              WebkitOverflowScrolling: "touch",
            }}
          >
            {/* Left peek spacer handled by padding-inline */}
            {TEAM.map((member, i) => (
              <div
                key={member.name}
                className="flex-shrink-0"
                style={{
                  scrollSnapAlign: "center",
                  width: "82vw",
                  maxWidth: "340px",
                  /* First card nudged in from left edge */
                  marginLeft: i === 0 ? "calc(9vw - 8px)" : undefined,
                  marginRight: i === TEAM.length - 1 ? "calc(9vw - 8px)" : undefined,
                }}
              >
                <MemberCard member={member} />
              </div>
            ))}
          </div>

          {/* Dot indicators */}
          <div className="flex items-center justify-center gap-2 mt-5">
            {TEAM.map((_, i) => (
              <button
                key={i}
                onClick={() => scrollTo(i)}
                aria-label={`Go to slide ${i + 1}`}
                className="transition-all duration-300 rounded-full"
                style={{
                  width: i === activeIndex ? "20px" : "6px",
                  height: "6px",
                  background: i === activeIndex ? "#00E5A0" : "rgba(250,250,250,0.15)",
                }}
              />
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-4 text-center">
          <p className="text-[0.88rem] text-white/35">
            Building the future of commodity finance in Africa.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 font-mono text-[0.72rem] uppercase tracking-wider text-teal hover:text-cream transition-colors duration-200"
          >
            Get in touch
            <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
