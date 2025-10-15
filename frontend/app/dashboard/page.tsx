'use client'

import { Wallet, TrendingUp, Droplets, Coins } from 'lucide-react'

export default function DashboardPage() {
  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Dashboard</h1>
        <p className="text-gray-400">Your portfolio overview and transaction history</p>
      </div>

      {/* Portfolio Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <StatCard
          icon={<Wallet className="w-6 h-6" />}
          label="Total Balance"
          value="$0.00"
        />
        <StatCard
          icon={<Droplets className="w-6 h-6" />}
          label="Liquidity Provided"
          value="$0.00"
        />
        <StatCard
          icon={<Coins className="w-6 h-6" />}
          label="Staked in Farms"
          value="$0.00"
        />
        <StatCard
          icon={<TrendingUp className="w-6 h-6" />}
          label="Total Earned"
          value="$0.00"
        />
      </div>

      {/* Token Balances */}
      <div className="bg-gradient-to-br from-gray-800/80 to-gray-700/80 rounded-xl p-6 border border-gray-700 mb-8">
        <h2 className="text-2xl font-bold mb-4">Token Balances</h2>
        <div className="text-center py-12 text-gray-400">
          <Wallet className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p>Connect your wallet to view your balances</p>
        </div>
      </div>

      {/* Transaction History */}
      <div className="bg-gradient-to-br from-gray-800/80 to-gray-700/80 rounded-xl p-6 border border-gray-700">
        <h2 className="text-2xl font-bold mb-4">Transaction History</h2>
        <div className="text-center py-12 text-gray-400">
          <TrendingUp className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p>No transactions yet</p>
        </div>
      </div>
    </div>
  )
}

function StatCard({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="bg-gradient-to-br from-gray-800/80 to-gray-700/80 rounded-xl p-6 border border-gray-700">
      <div className="flex items-center justify-between mb-2">
        <span className="text-gray-400 text-sm">{label}</span>
        <div className="text-orange-400">{icon}</div>
      </div>
      <p className="text-2xl font-bold">{value}</p>
    </div>
  )
}

