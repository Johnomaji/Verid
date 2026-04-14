import type { Metadata } from "next";
import "./globals.css";
import { DynamicProviders, DynamicNav } from "./client-layout";

export const metadata: Metadata = {
  metadataBase: new URL("https://veridlayer.com"),
  title: "VeridLayer — Trust Infrastructure for Real-World Collateral",
  description:
    "Turn stranded commodity inventory into on-chain collateral. Physical verification → compliant receipts → institutional liquidity on Solana.",
  openGraph: {
    title: "VeridLayer — Trust Infrastructure for Real-World Collateral",
    description: "Verify. Mint. Lend. Repeat. Physical verification → compliant receipts → institutional liquidity on Solana.",
    siteName: "VeridLayer",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "VeridLayer — Trust Infrastructure for Real-World Collateral",
    description: "Turn stranded commodity inventory into institutional-grade on-chain collateral on Solana.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        <DynamicProviders>
          <DynamicNav />
          <main>{children}</main>
        </DynamicProviders>
      </body>
    </html>
  );
}
