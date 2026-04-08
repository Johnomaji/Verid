"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const TABS = [
  {
    label: "Inspector",
    href: "/dashboard/inspector",
    accent: "#00E5A0",
    accentDim: "rgba(0,229,160,0.08)",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
      </svg>
    ),
  },
  {
    label: "Warehouse",
    href: "/dashboard/warehouse",
    accent: "#F5A623",
    accentDim: "rgba(245,166,35,0.08)",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/>
      </svg>
    ),
  },
  {
    label: "Lender",
    href: "/dashboard/lender",
    accent: "#818CF8",
    accentDim: "rgba(129,140,248,0.08)",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
      </svg>
    ),
  },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen pt-[64px] bg-navy">
      {/* Role switcher bar */}
      <div className="sticky top-[64px] z-50 border-b border-white/[0.05] bg-[#0A1628E8] backdrop-blur-xl">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex items-center gap-1 py-1">
            {TABS.map((tab) => {
              const active = pathname === tab.href;
              return (
                <Link
                  key={tab.href}
                  href={tab.href}
                  className="relative flex items-center gap-2 px-4 py-2.5 text-[0.84rem] font-medium no-underline rounded-lg transition-all duration-200"
                  style={
                    active
                      ? {
                          color: tab.accent,
                          background: tab.accentDim,
                        }
                      : undefined
                  }
                >
                  {!active && (
                    <span className="text-white/40 hover:text-white/70 flex items-center gap-2 transition-colors">
                      <span style={{ color: "rgba(255,255,255,0.3)" }}>{tab.icon}</span>
                      {tab.label}
                    </span>
                  )}
                  {active && (
                    <>
                      <span style={{ color: tab.accent }}>{tab.icon}</span>
                      {tab.label}
                    </>
                  )}
                </Link>
              );
            })}

            <div className="ml-auto">
              <Link
                href="/"
                className="flex items-center gap-1.5 text-[0.78rem] text-white/30 hover:text-white/60 no-underline transition-colors duration-200 py-2 px-3 rounded-lg hover:bg-white/[0.03]"
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M19 12H5M12 19l-7-7 7-7"/>
                </svg>
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Page content */}
      <div className="max-w-[1200px] mx-auto px-6 py-10">
        {children}
      </div>
    </div>
  );
}
