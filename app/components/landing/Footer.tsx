import Link from "next/link";

const NAV_LINKS = [
  { label: "Inspector", href: "/dashboard/inspector" },
  { label: "Warehouse", href: "/dashboard/warehouse" },
  { label: "Lender", href: "/dashboard/lender" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.05]">
      {/* Row 1 */}
      <div className="max-w-[1200px] mx-auto px-6 py-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          {/* Logo + tagline */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2.5">
              <svg viewBox="0 0 48 48" fill="none" className="w-7 h-7">
                <rect x="1" y="1" width="46" height="46" rx="12" stroke="#00E5A0" strokeWidth="2"/>
                <path d="M10 33L24 10L38 33" stroke="#00E5A0" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                <line x1="14" y1="25" x2="34" y2="25" stroke="#00E5A0" strokeWidth="1.5" opacity="0.3"/>
                <line x1="15.5" y1="29" x2="32.5" y2="29" stroke="#00E5A0" strokeWidth="1.5" opacity="0.3"/>
                <circle cx="24" cy="17" r="2" fill="#00E5A0"/>
              </svg>
              <span className="font-display font-bold text-cream tracking-tighter text-[1.05rem]">
                Verid<span className="text-teal">Layer</span>
              </span>
            </div>
            <p className="font-mono text-[0.6rem] text-white/25 leading-relaxed max-w-[220px]">
              Verify. Mint. Lend. Repeat.<br/>
              Trust infrastructure for real-world collateral.
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[0.8rem] text-white/35 hover:text-white/70 no-underline transition-colors duration-200"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="border-t border-white/[0.04]" />
      </div>

      {/* Row 2 */}
      <div className="max-w-[1200px] mx-auto px-6 py-5">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <div className="flex flex-col gap-1">
            <p className="font-mono text-[0.58rem] text-white/20">
              © {new Date().getFullYear()} VeridLayer. All rights reserved.
            </p>
            <p className="font-mono text-[0.58rem] text-white/20">
              VeridLayer is a product of Motiv Systems Ltd · RC: 9437656
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-mono text-[0.58rem] text-white/20">Colosseum Frontier Hackathon 2026</span>
            <span className="text-white/10">·</span>
            <span className="font-mono text-[0.58rem] text-white/20">Built on Solana</span>
            <span className="text-white/10">·</span>
            <a
              href="mailto:admin@veridlayer.com"
              className="font-mono text-[0.58rem] text-teal/50 hover:text-teal transition-colors duration-200 no-underline"
            >
              admin@veridlayer.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
