import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Web3Provider } from "@/components/Web3Provider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { TestnetBanner } from "@/components/TestnetBanner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "LavaCakeSwap - Testnet DEX",
  description: "A Testnet-only decentralized exchange for swapping, liquidity provision, and farming. DO NOT USE REAL FUNDS.",
  keywords: ["DEX", "Testnet", "Swap", "Liquidity", "DeFi", "LavaCakeSwap"],
  robots: "noindex, nofollow", // Testnet only - do not index
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white min-h-screen`}
      >
        <Web3Provider>
          <TestnetBanner />
          <Navbar />
          <main className="container mx-auto px-4 py-8">
            {children}
          </main>
          <Footer />
        </Web3Provider>
      </body>
    </html>
  );
}

