'use client'

import Link from 'next/link'
import { ArrowRight, Droplets, TrendingUp, Coins, Rocket, Shield, Zap } from 'lucide-react'

export default function Home() {
  return (
    <div className="space-y-20">
      {/* Hero Section */}
      <section className="text-center py-20">
        <div className="inline-block mb-6">
          <div className="w-24 h-24 bg-gradient-to-br from-orange-500 to-orange-800 rounded-full flex items-center justify-center mx-auto shadow-2xl shadow-orange-500/50">
            <span className="text-6xl">🍰</span>
          </div>
        </div>
        <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-orange-400 via-red-400 to-orange-600 bg-clip-text text-transparent">
          LavaCakeSwap
        </h1>
        <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
          A Testnet-only DEX for learning DeFi. Swap tokens, provide liquidity, and farm rewards — all on testnets.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            href="/swap"
            className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold py-4 px-8 rounded-lg transition-all transform hover:scale-105 shadow-lg shadow-orange-500/50 flex items-center gap-2"
          >
            Start Trading <ArrowRight className="w-5 h-5" />
          </Link>
          <Link
            href="/docs"
            className="bg-gray-700 hover:bg-gray-600 text-white font-bold py-4 px-8 rounded-lg transition-all transform hover:scale-105"
          >
            Learn More
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <FeatureCard
          icon={<Droplets className="w-12 h-12 text-orange-400" />}
          title="Liquidity Pools"
          description="Provide liquidity to earn trading fees. Learn how AMMs work in a safe testnet environment."
        />
        <FeatureCard
          icon={<TrendingUp className="w-12 h-12 text-orange-400" />}
          title="Token Swaps"
          description="Swap tokens instantly with low slippage. Experience decentralized trading without risk."
        />
        <FeatureCard
          icon={<Coins className="w-12 h-12 text-orange-400" />}
          title="Yield Farming"
          description="Stake LP tokens to earn LAVA rewards. Explore DeFi yield strategies on testnets."
        />
        <FeatureCard
          icon={<Rocket className="w-12 h-12 text-orange-400" />}
          title="Launchpad"
          description="Participate in token launches and IFOs. Test new projects in a controlled environment."
        />
        <FeatureCard
          icon={<Shield className="w-12 h-12 text-orange-400" />}
          title="Secure & Audited"
          description="Built with security best practices. Full test coverage and comprehensive documentation."
        />
        <FeatureCard
          icon={<Zap className="w-12 h-12 text-orange-400" />}
          title="Fast & Efficient"
          description="Optimized smart contracts for gas efficiency. Lightning-fast transactions on testnets."
        />
      </section>

      {/* Stats Section */}
      <section className="bg-gradient-to-r from-gray-800/50 to-gray-700/50 rounded-2xl p-8 backdrop-blur-md border border-gray-700">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
          <StatCard label="Total Value Locked" value="$0.00" subtext="Testnet Only" />
          <StatCard label="24h Volume" value="$0.00" subtext="Testnet Only" />
          <StatCard label="Total Transactions" value="0" subtext="Demo Data" />
          <StatCard label="Active Users" value="0" subtext="Demo Data" />
        </div>
      </section>

      {/* CTA Section */}
      <section className="text-center py-20 bg-gradient-to-r from-orange-900/20 to-red-900/20 rounded-2xl border border-orange-700/50">
        <h2 className="text-4xl font-bold mb-4">Ready to Get Started?</h2>
        <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
          Connect your wallet to a testnet and start exploring DeFi without any risk. Remember: this is for testing only!
        </p>
        <w3m-button />
      </section>
    </div>
  )
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="bg-gradient-to-br from-gray-800/50 to-gray-700/50 p-6 rounded-xl border border-gray-700 hover:border-orange-500/50 transition-all transform hover:scale-105 hover:shadow-xl hover:shadow-orange-500/20">
      <div className="mb-4">{icon}</div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-gray-400 text-sm">{description}</p>
    </div>
  )
}

function StatCard({ label, value, subtext }: { label: string; value: string; subtext: string }) {
  return (
    <div>
      <p className="text-gray-400 text-sm mb-2">{label}</p>
      <p className="text-3xl font-bold text-orange-400 mb-1">{value}</p>
      <p className="text-gray-500 text-xs">{subtext}</p>
    </div>
  )
}
