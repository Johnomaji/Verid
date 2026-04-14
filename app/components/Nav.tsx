"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { WalletMultiButton } from "@solana/wallet-adapter-react-ui";
import { useState, useEffect } from "react";

const NAV_LINKS = [
  { label: "How It Works", href: "/#how-it-works" },
  { label: "Team", href: "/#team" },
  { label: "Inspector", href: "/dashboard/inspector" },
  { label: "Warehouse", href: "/dashboard/warehouse" },
  { label: "Lend", href: "/dashboard/lender" },
  { label: "Contact", href: "/contact" },
];

// Hash links live on the home page — don't highlight them individually.
// Only highlight real page routes (no # in the href).
function isActive(href: string, pathname: string) {
  if (href.includes("#")) return false;
  return pathname === href;
}

export default function Nav() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-500 ${
        scrolled
          ? "py-3 bg-[#0A1628F0] backdrop-blur-2xl border-b border-white/[0.06] shadow-[0_4px_30px_rgba(0,0,0,0.4)]"
          : "py-5 bg-transparent"
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 no-underline group">
          <div className="relative">
            <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8">
              <rect x="1" y="1" width="46" height="46" rx="12" stroke="#00E5A0" strokeWidth="2"/>
              <path d="M10 33L24 10L38 33" stroke="#00E5A0" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              <line x1="14" y1="25" x2="34" y2="25" stroke="#00E5A0" strokeWidth="1.5" opacity="0.3"/>
              <line x1="15.5" y1="29" x2="32.5" y2="29" stroke="#00E5A0" strokeWidth="1.5" opacity="0.3"/>
              <circle cx="24" cy="17" r="2" fill="#00E5A0"/>
            </svg>
          </div>
          <span className="font-display font-bold text-[1.1rem] text-cream tracking-tighter">
            Verid<span className="text-teal">Layer</span>
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-1 list-none">
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href, pathname);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`relative px-3.5 py-2 text-[0.84rem] font-medium no-underline rounded-lg transition-all duration-200 ${
                    active
                      ? "text-cream bg-white/[0.07]"
                      : "text-white/50 hover:text-cream hover:bg-white/[0.04]"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Wallet button */}
        <div className="hidden md:block">
          <WalletMultiButton
            style={{
              background: "rgba(0,229,160,0.12)",
              color: "#00E5A0",
              border: "1px solid rgba(0,229,160,0.25)",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 700,
              fontSize: "0.84rem",
              borderRadius: "10px",
              padding: "8px 18px",
              height: "auto",
              lineHeight: "1.5",
              transition: "all 0.2s",
            }}
          />
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden flex flex-col justify-center gap-[5px] bg-transparent border-none cursor-pointer p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <span className={`block w-5 h-[1.5px] bg-cream/80 transition-all duration-300 origin-center ${mobileOpen ? "rotate-45 translate-y-[6.5px]" : ""}`} />
          <span className={`block w-5 h-[1.5px] bg-cream/80 transition-all duration-300 ${mobileOpen ? "opacity-0 scale-x-0" : ""}`} />
          <span className={`block w-5 h-[1.5px] bg-cream/80 transition-all duration-300 origin-center ${mobileOpen ? "-rotate-45 -translate-y-[6.5px]" : ""}`} />
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden overflow-hidden transition-all duration-300 ${mobileOpen ? "max-h-[400px] opacity-100" : "max-h-0 opacity-0"}`}>
        <div className="bg-navy-light/95 backdrop-blur-xl border-t border-white/[0.06] px-6 py-5 flex flex-col gap-1">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="px-4 py-2.5 text-[0.9rem] text-white/60 hover:text-cream hover:bg-white/[0.04] rounded-xl no-underline transition-all duration-200"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <div className="mt-3 pt-3 border-t border-white/[0.06]">
            <WalletMultiButton
              style={{
                background: "rgba(0,229,160,0.12)",
                color: "#00E5A0",
                border: "1px solid rgba(0,229,160,0.25)",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 700,
                fontSize: "0.84rem",
                borderRadius: "10px",
                width: "100%",
                justifyContent: "center",
              }}
            />
          </div>
        </div>
      </div>
    </nav>
  );
}
