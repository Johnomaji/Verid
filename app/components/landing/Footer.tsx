import Link from "next/link";

const LINKS = [
  { label: "Inspector", href: "/dashboard/inspector" },
  { label: "Warehouse", href: "/dashboard/warehouse" },
  { label: "Lender", href: "/dashboard/lender" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.05] py-12">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo + tagline */}
          <div className="flex flex-col items-center md:items-start gap-2.5">
            <div className="flex items-center gap-2.5">
              <svg viewBox="0 0 48 48" fill="none" className="w-6 h-6">
                <rect x="1" y="1" width="46" height="46" rx="12" stroke="#00E5A0" strokeWidth="2"/>
                <path d="M10 33L24 10L38 33" stroke="#00E5A0" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                <line x1="14" y1="25" x2="34" y2="25" stroke="#00E5A0" strokeWidth="1.5" opacity="0.3"/>
                <line x1="15.5" y1="29" x2="32.5" y2="29" stroke="#00E5A0" strokeWidth="1.5" opacity="0.3"/>
                <circle cx="24" cy="17" r="2" fill="#00E5A0"/>
              </svg>
              <span className="font-display font-bold text-cream tracking-tighter">
                Verid<span className="text-teal">Layer</span>
              </span>
            </div>
            <p className="font-mono text-[0.6rem] text-white/25">
              Verify. Mint. Lend. Repeat.
            </p>
          </div>

          {/* Center note */}
          <p className="font-mono text-[0.62rem] text-white/25 text-center">
            Colosseum Frontier Hackathon 2026&nbsp;&nbsp;·&nbsp;&nbsp;Built on Solana
          </p>

          {/* Links */}
          <div className="flex items-center gap-6">
            {LINKS.map((link) => (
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
    </footer>
  );
}
